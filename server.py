#!/usr/bin/env python3
"""Local web server with a restricted API for editing indicator data."""

import argparse
import hashlib
import json
import math
import os
import re
import tempfile
from datetime import datetime, timezone
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent
DATA_PATH = ROOT / "assets" / "js" / "indicators-data.js"
MAX_BODY_SIZE = 64 * 1024
INDICATOR_ID = re.compile(r"^(?:I\d+\.\d+|NS\d+|\d+\.\d+)$")
TEXT_FIELDS = {
    "name": 300,
    "domain": 160,
    "unit": 120,
    "method": 500,
    "methodNote": 2000,
    "frequency": 120,
    "owner": 200,
    "definition": 2000,
    "baseline": 160,
    "target": 160,
    "current": 160,
}
EDITABLE_FIELDS = set(TEXT_FIELDS) | {
    "direction",
    "progress",
    "status",
}
VALID_DIRECTIONS = {"higher", "lower"}
VALID_STATUSES = {"on-track", "at-risk", "behind", "completed", "not-reported"}


def load_data():
    source = DATA_PATH.read_text(encoding="utf-8")
    marker = "window.IndicatorData ="
    if not source.startswith("/**") or marker not in source:
        raise ValueError("Indicator data file has an unsupported format.")
    payload = source.split(marker, 1)[1].strip().removesuffix(";").strip()
    data = json.loads(payload)
    if not isinstance(data, dict) or not isinstance(data.get("indicators"), list):
        raise ValueError("Indicator data file does not contain an indicators list.")
    return source, data


def response_json(handler, status, payload):
    body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    handler.send_response(status)
    handler.send_header("Content-Type", "application/json; charset=utf-8")
    handler.send_header("Content-Length", str(len(body)))
    handler.send_header("Cache-Control", "no-store")
    handler.end_headers()
    handler.wfile.write(body)


class IndicatorServer(ThreadingHTTPServer):
    daemon_threads = True


class RequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def do_GET(self):
        if urlsplit(self.path).path == "/api/indicators":
            try:
                source, data = load_data()
            except (OSError, ValueError, json.JSONDecodeError) as error:
                response_json(self, 500, {"error": str(error)})
                return
            response_json(
                self,
                200,
                {
                    "revision": hashlib.sha256(source.encode("utf-8")).hexdigest(),
                    "meta": data["meta"],
                    "indicators": data["indicators"],
                },
            )
            return
        super().do_GET()

    def do_PUT(self):
        path = unquote(urlsplit(self.path).path)
        match = re.fullmatch(r"/api/indicators/([^/]+)", path)
        if not match or not INDICATOR_ID.fullmatch(match.group(1)):
            response_json(self, 404, {"error": "Indicator endpoint not found."})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            response_json(self, 400, {"error": "Invalid request length."})
            return
        if length <= 0 or length > MAX_BODY_SIZE:
            response_json(self, 413, {"error": "Request must be between 1 byte and 64 KB."})
            return

        try:
            request = json.loads(self.rfile.read(length))
            if not isinstance(request, dict):
                raise ValueError("Request body must be a JSON object.")
            updates = request.get("updates")
            revision = request.get("revision")
            if not isinstance(revision, str) or not isinstance(updates, dict) or not updates:
                raise ValueError("A revision and at least one indicator field are required.")
            unknown_fields = set(updates) - EDITABLE_FIELDS
            if unknown_fields:
                raise ValueError(f"Fields cannot be edited: {', '.join(sorted(unknown_fields))}.")
            validate_updates(updates)

            source, data = load_data()
            current_revision = hashlib.sha256(source.encode("utf-8")).hexdigest()
            if revision != current_revision:
                response_json(
                    self,
                    409,
                    {
                        "error": "Indicator data changed since it was loaded. Reload before saving.",
                        "revision": current_revision,
                    },
                )
                return

            indicator = next(
                (item for item in data["indicators"] if item.get("id") == match.group(1)),
                None,
            )
            if indicator is None:
                response_json(self, 404, {"error": "Indicator was not found."})
                return

            indicator.update(updates)
            data["meta"]["lastRefresh"] = datetime.now(timezone.utc).isoformat(timespec="seconds")
            updated_source = (
                "/**\n"
                " * Indicator names and codes from the supplied UNEP results framework.\n"
                " * Domains, SDG tags, performance figures and methods are editable reporting data.\n"
                " */\n"
                "window.IndicatorData = "
                + json.dumps(data, ensure_ascii=False, indent=2)
                + ";\n"
            )
            atomic_write(updated_source)
            new_revision = hashlib.sha256(updated_source.encode("utf-8")).hexdigest()
            response_json(
                self,
                200,
                {
                    "revision": new_revision,
                    "indicator": indicator,
                    "lastRefresh": data["meta"]["lastRefresh"],
                },
            )
        except (json.JSONDecodeError, UnicodeDecodeError, ValueError) as error:
            response_json(self, 400, {"error": str(error)})
        except OSError as error:
            response_json(self, 500, {"error": f"Could not save indicator data: {error}"})


def validate_updates(updates):
    for field, value in updates.items():
        if field in TEXT_FIELDS:
            if not isinstance(value, str):
                raise ValueError(f"{field} must be text.")
            if len(value) > TEXT_FIELDS[field]:
                raise ValueError(f"{field} must be {TEXT_FIELDS[field]} characters or fewer.")
            if any(character in value for character in "<>\x00"):
                raise ValueError(f"{field} cannot contain HTML markup or null characters.")
            if field in {"name", "domain", "unit", "method", "frequency", "owner", "definition"} and not value.strip():
                raise ValueError(f"{field} cannot be empty.")
        elif field == "direction" and (
            not isinstance(value, str) or value not in VALID_DIRECTIONS
        ):
            raise ValueError("direction must be higher or lower.")
        elif field == "status" and (
            not isinstance(value, str) or value not in VALID_STATUSES
        ):
            raise ValueError("status is not supported.")
        elif field == "progress":
            if value is not None and (
                isinstance(value, bool)
                or not isinstance(value, (int, float))
                or not math.isfinite(value)
                or value < 0
                or value > 1000
            ):
                raise ValueError("progress must be blank or a number from 0 to 1000.")


def atomic_write(source):
    original_mode = DATA_PATH.stat().st_mode
    descriptor, temporary_path = tempfile.mkstemp(
        prefix=".indicators-", suffix=".tmp", dir=str(DATA_PATH.parent)
    )
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8") as temporary_file:
            temporary_file.write(source)
            temporary_file.flush()
            os.fsync(temporary_file.fileno())
        os.chmod(temporary_path, original_mode)
        os.replace(temporary_path, DATA_PATH)
    finally:
        if os.path.exists(temporary_path):
            os.unlink(temporary_path)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8000)
    args = parser.parse_args()
    if args.host not in {"127.0.0.1", "::1", "localhost"}:
        parser.error("The editor server may only bind to localhost.")

    server = IndicatorServer((args.host, args.port), RequestHandler)
    print(f"UNEP impact site and methodology editor: http://{args.host}:{args.port}/")
    print("Saving is restricted to validated indicator fields in assets/js/indicators-data.js.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping local editor server.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
