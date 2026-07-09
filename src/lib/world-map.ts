import { geoCentroid, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Feature, FeatureCollection, Geometry } from "geojson";
import type { Topology } from "topojson-specification";
import world from "world-atlas/countries-110m.json";
import type { GlobeRotation } from "@/lib/globe-projection";

const topology = world as unknown as Topology;

const countries = feature(
  topology,
  topology.objects.countries as Parameters<typeof feature>[1],
) as unknown as FeatureCollection<Geometry>;

export interface CountryPath {
  id: string;
  d: string;
}

export interface RegionPoint {
  lat: number;
  lng: number;
}

function geoDistanceDegrees(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const latMid = ((lat1 + lat2) / 2) * (Math.PI / 180);
  const x = (lng2 - lng1) * Math.cos(latMid);
  const y = lat2 - lat1;
  return Math.sqrt(x * x + y * y);
}

/** Match countries whose centroid falls within a region's coverage area. */
export function getCountryIdsForRegion(
  coverage: readonly RegionPoint[],
): Set<string> {
  if (coverage.length === 0) return new Set();

  const margin = 9;
  const maxPointDistance = 17;
  const lats = coverage.map((point) => point.lat);
  const lngs = coverage.map((point) => point.lng);
  const minLat = Math.min(...lats) - margin;
  const maxLat = Math.max(...lats) + margin;
  const minLng = Math.min(...lngs) - margin;
  const maxLng = Math.max(...lngs) + margin;

  const ids = new Set<string>();

  for (const feat of countries.features) {
    const [lng, lat] = geoCentroid(feat as Feature<Geometry>);
    const inBox = lat >= minLat && lat <= maxLat && lng >= minLng && lng <= maxLng;
    const nearPoint = coverage.some(
      (point) => geoDistanceDegrees(lat, lng, point.lat, point.lng) <= maxPointDistance,
    );

    if (inBox || nearPoint) {
      ids.add(String(feat.id ?? ""));
    }
  }

  return ids;
}

export function getCountryPaths(
  center: GlobeRotation,
  radius: number,
  cx: number,
  cy: number,
): CountryPath[] {
  const projection = geoOrthographic()
    .rotate([-center.lng, -center.lat])
    .translate([cx, cy])
    .scale(radius)
    .clipAngle(90);

  const pathGenerator = geoPath(projection);

  return countries.features
    .map((feat, index) => {
      const d = pathGenerator(feat);
      if (!d) return null;
      return {
        id: String(feat.id ?? index),
        d,
      };
    })
    .filter((path): path is CountryPath => path !== null);
}
