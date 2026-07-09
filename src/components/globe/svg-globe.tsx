"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { GlobeRotation } from "@/lib/globe-projection";
import { getCountryIdsForRegion, getCountryPaths } from "@/lib/world-map";

export interface SvgGlobeHighlightPoint {
  lat: number;
  lng: number;
}

interface SvgGlobeProps {
  className?: string;
  /** Coverage samples for the active region — matching countries are highlighted. */
  highlightCoverage?: readonly SvgGlobeHighlightPoint[];
  /** View center — animates toward this when set. */
  focusLocation?: { lat: number; lng: number } | null;
  focusStrength?: number;
}

const VIEW_SIZE = 200;
const CX = VIEW_SIZE / 2;
const CY = VIEW_SIZE / 2;
const GLOBE_R = 71;
const OCEAN_COLOR = "#14181c";
const LAND_COLOR = "#3d4650";
const LAND_STROKE = "#5c6773";
const REGION_HIGHLIGHT = "rgba(141,255,77,0.42)";
const REGION_HIGHLIGHT_STROKE = "rgba(141,255,77,0.55)";

function lerpAngle(current: number, target: number, t: number) {
  let delta = ((target - current + 540) % 360) - 180;
  return current + delta * t;
}

export function SvgGlobe({
  className,
  highlightCoverage = [],
  focusLocation = null,
  focusStrength = 0.08,
}: SvgGlobeProps) {
  const [rotation, setRotation] = useState<GlobeRotation>({ lat: 20, lng: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragRef = useRef({ x: 0, y: 0 });
  const focusRef = useRef(focusLocation);
  focusRef.current = focusLocation;

  useEffect(() => {
    if (isDragging) return;

    let frame = 0;
    let running = true;

    const tick = () => {
      if (!running) return;
      const target = focusRef.current;
      if (!target) return;

      setRotation((prev) => {
        const nextLat = prev.lat + (target.lat - prev.lat) * focusStrength;
        const nextLng = lerpAngle(prev.lng, target.lng, focusStrength);
        const latDone = Math.abs(nextLat - target.lat) < 0.05;
        const lngDone = Math.abs(((nextLng - target.lng + 540) % 360) - 180) < 0.05;
        if (latDone && lngDone) {
          running = false;
          return { lat: target.lat, lng: target.lng };
        }
        frame = requestAnimationFrame(tick);
        return { lat: nextLat, lng: nextLng };
      });
    };

    frame = requestAnimationFrame(tick);
    return () => {
      running = false;
      cancelAnimationFrame(frame);
    };
  }, [focusLocation, focusStrength, isDragging]);

  const center = rotation;

  const countryPaths = useMemo(
    () => getCountryPaths(center, GLOBE_R, CX, CY),
    [center],
  );

  const highlightedCountryIds = useMemo(
    () => getCountryIdsForRegion(highlightCoverage),
    [highlightCoverage],
  );

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    setIsDragging(true);
    dragRef.current = { x: e.clientX, y: e.clientY };
    (e.currentTarget as SVGSVGElement).setPointerCapture(e.pointerId);
  }, []);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragRef.current.x;
    const dy = e.clientY - dragRef.current.y;
    dragRef.current = { x: e.clientX, y: e.clientY };

    setRotation((prev) => ({
      lat: Math.max(-70, Math.min(70, prev.lat - dy * 0.35)),
      lng: prev.lng - dx * 0.45,
    }));
  }, [isDragging]);

  const onPointerUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  return (
    <div className={cn("relative mx-auto flex h-full w-full items-center justify-center", className)}>
      <svg
        viewBox={`0 0 ${VIEW_SIZE} ${VIEW_SIZE}`}
        className="block aspect-square h-full max-h-full w-full max-w-full cursor-grab active:cursor-grabbing"
        style={{ touchAction: "none" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        <defs>
          <clipPath id="globe-clip">
            <circle cx={CX} cy={CY} r={GLOBE_R} />
          </clipPath>
        </defs>

        {/* Ocean */}
        <circle cx={CX} cy={CY} r={GLOBE_R} fill={OCEAN_COLOR} />

        {/* Continents */}
        <g clipPath="url(#globe-clip)" pointerEvents="none">
          {countryPaths.map((country) => (
            <path
              key={country.id}
              d={country.d}
              fill={LAND_COLOR}
              stroke={LAND_STROKE}
              strokeWidth={0.45}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {countryPaths
            .filter((country) => highlightedCountryIds.has(country.id))
            .map((country) => (
              <path
                key={`highlight-${country.id}`}
                d={country.d}
                fill={REGION_HIGHLIGHT}
                stroke={REGION_HIGHLIGHT_STROKE}
                strokeWidth={0.45}
                vectorEffect="non-scaling-stroke"
              />
            ))}
        </g>

        {/* Rim */}
        <circle
          cx={CX}
          cy={CY}
          r={GLOBE_R}
          fill="none"
          stroke="rgba(141,255,77,0.1)"
          strokeWidth="1"
          pointerEvents="none"
        />
      </svg>
    </div>
  );
}
