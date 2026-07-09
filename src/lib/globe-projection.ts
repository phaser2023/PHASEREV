const DEG = Math.PI / 180;

export interface GlobeRotation {
  lat: number;
  lng: number;
}

export interface ProjectedPoint {
  x: number;
  y: number;
  visible: boolean;
}

/** Orthographic projection relative to a view center on the sphere. */
export function projectPoint(
  lat: number,
  lng: number,
  center: GlobeRotation,
  radius: number,
  cx: number,
  cy: number,
): ProjectedPoint {
  const phi1 = lat * DEG;
  const lambda1 = lng * DEG;
  const phi0 = center.lat * DEG;
  const lambda0 = center.lng * DEG;

  const cosPhi1 = Math.cos(phi1);
  const sinPhi1 = Math.sin(phi1);
  const cosPhi0 = Math.cos(phi0);
  const sinPhi0 = Math.sin(phi0);
  const deltaLambda = lambda1 - lambda0;

  const cosDelta = Math.cos(deltaLambda);
  const sinDelta = Math.sin(deltaLambda);

  const x = cosPhi1 * sinDelta;
  const y = cosPhi0 * sinPhi1 - sinPhi0 * cosPhi1 * cosDelta;
  const z = sinPhi0 * sinPhi1 + cosPhi0 * cosPhi1 * cosDelta;

  return {
    x: cx + x * radius,
    y: cy - y * radius,
    visible: z > 0.02,
  };
}

/** Latitude line as SVG path (orthographic ellipse arc). */
export function latitudeLinePath(
  lat: number,
  center: GlobeRotation,
  radius: number,
  cx: number,
  cy: number,
  steps = 72,
): string | null {
  const points: string[] = [];
  let hasVisible = false;

  for (let i = 0; i <= steps; i++) {
    const lng = -180 + (360 * i) / steps;
    const p = projectPoint(lat, lng, center, radius, cx, cy);
    if (!p.visible) continue;
    hasVisible = true;
    points.push(`${points.length === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`);
  }

  return hasVisible ? points.join(" ") : null;
}

/** Longitude line as SVG path. */
export function longitudeLinePath(
  lng: number,
  center: GlobeRotation,
  radius: number,
  cx: number,
  cy: number,
  steps = 36,
): string | null {
  const points: string[] = [];
  let hasVisible = false;

  for (let i = 0; i <= steps; i++) {
    const lat = -90 + (180 * i) / steps;
    const p = projectPoint(lat, lng, center, radius, cx, cy);
    if (!p.visible) continue;
    hasVisible = true;
    points.push(`${points.length === 0 ? "M" : "L"}${p.x.toFixed(2)},${p.y.toFixed(2)}`);
  }

  return hasVisible ? points.join(" ") : null;
}
