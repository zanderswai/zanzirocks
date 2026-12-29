#!/usr/bin/env python3
"""
Builds src/data/east-africa.json, the self-hosted base map for the landing-page map.

The map used to load CARTO raster tiles, which now need an API key. Drawing the
coastline, borders and lakes ourselves removes that dependency and keeps every
request on our own domain.

Sources (fetch them with npm, then pass the paths in):
  countries  world-atlas@2.0.2  countries-10m.json   Natural Earth, public domain
  lakes      @geo-maps/earth-lakes-10km map.geo.json  OpenStreetMap, ODbL
             (credit "© OpenStreetMap contributors" stays on the map)

  npm pack world-atlas@2.0.2 @geo-maps/earth-lakes-10km
  pip install shapely
  python3 scripts/build-map-data.py <countries-10m.json> <lakes map.geo.json>
"""
import json
import sys
from pathlib import Path

from shapely.geometry import box, mapping, shape
from shapely.ops import unary_union

# Wide enough to fill a 1440px-wide map at its lowest zoom (6), where Leaflet
# centres the view on maxBounds and shows about 30° of longitude.
WEST, SOUTH, EAST, NORTH = 17.0, -19.0, 54.0, 5.0
CLIP = box(WEST, SOUTH, EAST, NORTH)
SIMPLIFY = 0.004  # degrees, about 400 m: finer than any zoom the map allows
FOCUS = "Tanzania"
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "east-africa.json"


def decode_topojson(topo, name):
    """Minimal TopoJSON → GeoJSON features (quantized arcs, Polygon/MultiPolygon)."""
    sx, sy = topo["transform"]["scale"]
    tx, ty = topo["transform"]["translate"]
    arcs = []
    for arc in topo["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)

    def ring(indexes):
        pts = []
        for i in indexes:
            a = arcs[i] if i >= 0 else arcs[~i][::-1]
            pts.extend(a if not pts else a[1:])
        return pts

    feats = []
    for g in topo["objects"][name]["geometries"]:
        if g["type"] == "Polygon":
            polys = [g["arcs"]]
        elif g["type"] == "MultiPolygon":
            polys = g["arcs"]
        else:
            continue
        # Drop rings that quantize to fewer than four points (specks of islands).
        coords = []
        for poly in polys:
            rings = [ring(r) for r in poly]
            if len(rings[0]) >= 4:
                coords.append([r for r in rings if len(r) >= 4])
        if not coords:
            continue
        feats.append(
            {
                "properties": g.get("properties", {}),
                "geometry": {"type": "MultiPolygon", "coordinates": coords},
            }
        )
    return feats


def rounded(geom, nd=3):
    def r(c):
        if isinstance(c[0], (int, float)):
            return [round(c[0], nd), round(c[1], nd)]
        return [r(x) for x in c]

    g = mapping(geom)
    return {"type": g["type"], "coordinates": r(g["coordinates"])}


def main(countries_path, lakes_path):
    topo = json.loads(Path(countries_path).read_text())
    out = []

    for f in decode_topojson(topo, "countries"):
        geom = shape(f["geometry"]).buffer(0)
        minx, _, maxx, _ = geom.bounds
        if maxx - minx > 180:  # wraps the antimeridian (Fiji, Russia): never in view here
            continue
        if not geom.intersects(CLIP):
            continue
        clipped = geom.intersection(CLIP).simplify(SIMPLIFY, preserve_topology=True)
        if clipped.is_empty:
            continue
        name = f["properties"].get("name", "")
        out.append(
            {
                "type": "Feature",
                "properties": {"kind": "land", "name": name, "focus": name == FOCUS},
                "geometry": rounded(clipped),
            }
        )

    lakes = json.loads(Path(lakes_path).read_text())
    lake_geoms = []
    # The lakes file is a FeatureCollection or a bare GeometryCollection.
    raw = [f["geometry"] for f in lakes.get("features", [])] or lakes.get("geometries", [])
    for geom in raw:
        g = shape(geom).buffer(0)
        if g.intersects(CLIP):
            lake_geoms.append(g.intersection(CLIP))
    if lake_geoms:
        merged = unary_union(lake_geoms).simplify(SIMPLIFY, preserve_topology=True)
        out.append(
            {
                "type": "Feature",
                "properties": {"kind": "lake"},
                "geometry": rounded(merged),
            }
        )

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({"type": "FeatureCollection", "features": out}, separators=(",", ":")))
    names = sorted(f["properties"]["name"] for f in out if f["properties"]["kind"] == "land")
    print(f"wrote {OUT} ({OUT.stat().st_size // 1024} KB): {len(names)} countries + lakes")
    print("countries:", ", ".join(names))


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
