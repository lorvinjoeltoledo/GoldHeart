"use client";

import { useEffect, useRef, useState } from "react";
import "maplibre-gl/dist/maplibre-gl.css";
import { PBC_RING } from "@/lib/pbc-boundary";

const HOME = "West Palm Beach";

const TOWNS: { name: string; lng: number; lat: number; side: "left" | "right" }[] = [
  { name: "Jupiter", lng: -80.0942, lat: 26.9342, side: "right" },
  { name: "Palm Beach Gardens", lng: -80.1387, lat: 26.8234, side: "right" },
  { name: "West Palm Beach", lng: -80.0534, lat: 26.7153, side: "right" },
  { name: "Wellington", lng: -80.2684, lat: 26.6618, side: "left" },
  { name: "Lake Worth Beach", lng: -80.0557, lat: 26.6168, side: "right" },
  { name: "Boynton Beach", lng: -80.0662, lat: 26.5254, side: "right" },
  { name: "Delray Beach", lng: -80.0728, lat: 26.4615, side: "right" },
  { name: "Boca Raton", lng: -80.1289, lat: 26.3683, side: "right" },
];

// Recolor OpenFreeMap's dark style to the site palette.
const PAINT: [string, string, string][] = [
  ["background", "background-color", "#16120e"],
  ["water", "fill-color", "#1d2b2c"],
  ["waterway", "line-color", "#1d2b2c"],
  ["landuse_residential", "fill-color", "#1c1712"],
  ["landcover_wood", "fill-color", "#1b1c15"],
  ["landuse_park", "fill-color", "#1b1c15"],
  ["building", "fill-color", "#1f1913"],
  ["highway_minor", "line-color", "#2a231c"],
  ["highway_major_casing", "line-color", "#3a3027"],
  ["highway_major_subtle", "line-color", "#3a3027"],
  ["highway_motorway_casing", "line-color", "#4a3d30"],
  ["highway_motorway_subtle", "line-color", "#4a3d30"],
];

const OUTSIDE_COUNTY: [number, number][][] = [
  [
    [-83, 24.5],
    [-77, 24.5],
    [-77, 29],
    [-83, 29],
    [-83, 24.5],
  ],
  [...PBC_RING].reverse(),
];

function townMarker(name: string, side: "left" | "right", withLabel: boolean) {
  const el = document.createElement("div");
  const home = name === HOME;
  el.className = `pbc-town pbc-town-${side}${home ? " pbc-town-home" : ""}`;
  el.innerHTML = withLabel
    ? `<span class="pbc-dot"></span><span class="pbc-name">${name}${
        home ? '<span class="pbc-sub">Home base</span>' : ""
      }</span>`
    : `<span class="pbc-dot"></span>`;
  return el;
}

function CountyMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"idle" | "ready" | "failed">("idle");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let map: import("maplibre-gl").Map | undefined;
    let cancelled = false;

    const load = async () => {
      const { Map, Marker, NavigationControl, setWorkerUrl } = await import("maplibre-gl");
      if (cancelled) return;
      // Bundlers don't emit MapLibre's worker; postinstall copies it into public/.
      setWorkerUrl("/maplibre-gl-worker.mjs");

      const lngs = PBC_RING.map((p) => p[0]);
      const lats = PBC_RING.map((p) => p[1]);
      const wide = container.clientWidth >= 640;

      map = new Map({
        container,
        style: "https://tiles.openfreemap.org/styles/dark",
        bounds: [
          [Math.min(...lngs), Math.min(...lats)],
          [Math.max(...lngs), Math.max(...lats)],
        ],
        fitBoundsOptions: {
          padding: wide
            ? { top: 32, bottom: 32, left: 32, right: 190 }
            : { top: 20, bottom: 20, left: 16, right: 16 },
        },
        cooperativeGestures: true,
        dragRotate: false,
        pitchWithRotate: false,
        attributionControl: { compact: true },
      });
      map.touchZoomRotate.disableRotation();
      map.addControl(new NavigationControl({ showCompass: false }), "top-left");

      map.on("error", () => setStatus((s) => (s === "ready" ? s : "failed")));
      map.on("load", () => {
        if (!map) return;
        for (const [layer, prop, color] of PAINT) {
          if (map.getLayer(layer)) map.setPaintProperty(layer, prop as never, color as never);
        }
        for (const layer of map.getStyle().layers) {
          if (layer.id.startsWith("place_")) map.setLayoutProperty(layer.id, "visibility", "none");
        }

        map.addSource("outside", {
          type: "geojson",
          data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: OUTSIDE_COUNTY } },
        });
        map.addSource("county", {
          type: "geojson",
          data: { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [PBC_RING] } },
        });
        map.addLayer({ id: "outside-dim", type: "fill", source: "outside", paint: { "fill-color": "#16120e", "fill-opacity": 0.6 } });
        map.addLayer({ id: "county-line", type: "line", source: "county", paint: { "line-color": "#d4a672", "line-width": 2 } });

        for (const town of TOWNS) {
          new Marker({
            element: townMarker(town.name, town.side, wide),
            anchor: town.side === "right" ? "left" : "right",
            offset: town.side === "right" ? [-6, 0] : [6, 0],
          })
            .setLngLat([town.lng, town.lat])
            .addTo(map);
        }
        setStatus("ready");
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          load().catch(() => setStatus("failed"));
        }
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      map?.remove();
    };
  }, []);

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="aspect-[4/5] w-full bg-ink-raised sm:aspect-[4/3]"
        role="region"
        aria-label="Map of Palm Beach County showing the towns we serve"
      />
      {status === "failed" && (
        <p className="absolute inset-0 flex items-center justify-center p-6 text-center text-sand">
          The map couldn&apos;t load. We serve Jupiter to Boca Raton and west to Wellington.
        </p>
      )}
      <style>{`
        .pbc-town { display: flex; align-items: center; gap: 8px; pointer-events: none; font-family: var(--font-archivo), system-ui, sans-serif; }
        .pbc-town-left { flex-direction: row-reverse; text-align: right; }
        .pbc-dot { width: 12px; height: 12px; border-radius: 9999px; background: var(--copper); box-shadow: 0 0 0 3px var(--ink); flex: none; }
        .pbc-town-home .pbc-dot { width: 14px; height: 14px; box-shadow: 0 0 0 3px var(--ink), 0 0 0 5px var(--copper); }
        .pbc-name { color: var(--plaster); font-size: 14px; line-height: 1.15; white-space: nowrap; text-shadow: 0 0 4px var(--ink), 0 0 2px var(--ink); }
        .pbc-town-home .pbc-name { color: var(--copper); font-weight: 600; }
        .pbc-sub { display: block; color: var(--sand); font-weight: 400; font-size: 12px; }
        .maplibregl-ctrl-group { background: var(--ink-raised); border: 1px solid var(--rule); box-shadow: none !important; border-radius: 0; }
        .maplibregl-ctrl-group button + button { border-top-color: var(--rule); }
        .maplibregl-ctrl-group .maplibregl-ctrl-icon { filter: invert(0.85); }
        .maplibregl-ctrl-attrib.maplibregl-compact { background: rgb(22 18 14 / 0.85); color: var(--sand); }
        .maplibregl-ctrl-attrib a { color: var(--sand); }
        .maplibregl-ctrl-attrib-button { filter: invert(0.85); }
      `}</style>
    </div>
  );
}

export default function ServiceAreas() {
  return (
    <section id="area" className="scroll-mt-20 border-t border-rule py-24 md:py-36">
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 className="type-h2 text-plaster">Serving Palm Beach County</h2>
          <p className="measure mt-6 text-lg text-sand">
            We&apos;re based in West Palm Beach and work up the coast to
            Jupiter, down to Boca Raton, and west out to Wellington.
          </p>
          <p className="measure mt-4 text-sand">
            That includes Palm Beach, North Palm Beach, Riviera Beach, Royal
            Palm Beach, and the towns in between.{" "}
            <a href="#contact" className="link-quiet">
              Ask us
            </a>{" "}
            if you&apos;re not sure we cover your street.
          </p>
        </div>

        <div className="lg:col-span-8">
          <CountyMap />
          <ul className="mt-6 grid grid-cols-2 gap-x-6 border-t border-rule sm:hidden">
            {TOWNS.map((t) => (
              <li key={t.name} className="border-b border-rule py-3 text-[0.95rem]">
                <span className={t.name === HOME ? "font-semibold text-copper" : "text-plaster"}>
                  {t.name}
                </span>
                {t.name === HOME && <span className="block text-sm text-sand">Home base</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
