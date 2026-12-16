# geo-tracker-mpa
Indicator_Tracker_Testing

## Impact reporting

The dashboard highlights the five supplied UNEP impact indicators. Their
reporting values, statuses, and methodology fields are read from
`assets/js/indicators-data.js`; treat entries as unverified until supported by
reporting evidence. The other framework measures and mapped locations are
illustrative demo content, not verified UNEP results or programme records.

## Methodology editor

Open **Methodology Editor** in the shared site navigation to select and update
any indicator's definition, unit, method, frequency, owner, direction, and
reporting values. The save action writes the changes to
`assets/js/indicators-data.js`; other open pages update automatically after a save,
and newly opened pages read the saved values on load. Open pages on the same
browser origin receive updates through `BroadcastChannel`.
The editor uses a localhost-only API in `server.py`, validates editable fields,
and checks a data revision before writing so stale browser sessions cannot
silently overwrite newer edits. Keep the server bound to localhost. A deployed
site requires its own authenticated write API before browser edits can be
enabled.

## Maps

The map uses Leaflet with the public OpenStreetMap tile service and does not
require an API key. Keep the visible OpenStreetMap attribution on every map.
The tile service requires a valid HTTP `Referer`, so do not open the HTML files
directly with a `file://` URL. To run the site locally, start the included server:

```sh
python3 server.py
```

Then open <http://127.0.0.1:8000/>. This localhost-only server also enables the
Methodology Editor to save validated changes directly to
`assets/js/indicators-data.js`. It is not a production hosting server; a
deployed site needs an authenticated, authorized write API to enable editing.

When hosting the site, do not set a
referrer policy that strips the `Referer` header. The standard tile service is
best-effort and intended for normal interactive map use; follow the
[tile usage policy](https://operations.osmfoundation.org/policies/tiles/) and
use a hosted tile provider for high-volume or production-critical traffic.
