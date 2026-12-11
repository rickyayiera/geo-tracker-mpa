# geo-tracker-mpa
Indicator_Tracker_Testing

## Maps

The map uses Leaflet with the public OpenStreetMap tile service and does not
require an API key. Keep the visible OpenStreetMap attribution on every map.
The tile service requires a valid HTTP `Referer`, so do not open the HTML files
directly with a `file://` URL. To run locally, serve the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8000/>. When hosting the site, do not set a
referrer policy that strips the `Referer` header. The standard tile service is
best-effort and intended for normal interactive map use; follow the
[tile usage policy](https://operations.osmfoundation.org/policies/tiles/) and
use a hosted tile provider for high-volume or production-critical traffic.
