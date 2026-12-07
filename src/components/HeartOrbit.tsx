import { Heart } from "lucide-react";
import type { FeelingUniverseId } from "../data/heartUniverse";

export interface OrbitPlanet {
  id: FeelingUniverseId;
  name: string;
  shortLabel: string;
  subtitle: string;
  emoji: string;
  planetGradient: string;
  hasRing?: boolean;
}

interface Props {
  universes: OrbitPlanet[];
  isMidnight: boolean;
  onSelect: (id: FeelingUniverseId) => void;
}

const RINGS = [
  { diameterPct: 36, durationSec: 22, startDeg: 18 },
  { diameterPct: 52, durationSec: 30, startDeg: 72 },
  { diameterPct: 68, durationSec: 40, startDeg: 128 },
  { diameterPct: 83, durationSec: 52, startDeg: 34 },
  { diameterPct: 96, durationSec: 64, startDeg: 102 },
];

/**
 * Interactive orbital solar system inside "My Heart": a central beating heart sun
 * surrounded by 10 feeling-universe planets revolving along 5 concentric orbits.
 */
export function HeartOrbit({ universes, isMidnight, onSelect }: Props) {
  const ringColor = isMidnight ? "rgba(255, 145, 190, 0.24)" : "rgba(210, 75, 120, 0.22)";
  const labelBg = isMidnight ? "rgba(24, 6, 22, 0.86)" : "rgba(255, 245, 248, 0.92)";
  const labelBorder = isMidnight ? "rgba(255, 145, 190, 0.35)" : "rgba(220, 85, 130, 0.28)";
  const labelColor = isMidnight ? "#ffeef4" : "#4a1730";

  return (
    <div className="space-y-5">
      {/* Solar System Stage */}
      <div
        className="orbit-stage relative mx-auto aspect-square w-full max-w-[540px] overflow-visible select-none"
        style={{
          background: isMidnight
            ? "radial-gradient(circle at 50% 50%, rgba(255, 85, 145, 0.16) 0%, rgba(42, 10, 38, 0.36) 55%, transparent 74%)"
            : "radial-gradient(circle at 50% 50%, rgba(255, 140, 180, 0.22) 0%, rgba(253, 218, 232, 0.35) 55%, transparent 74%)",
          borderRadius: "9999px",
        }}
      >
        {/* Central Beating Heart Sun */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full sm:h-20 sm:w-20"
          style={{
            background: isMidnight
              ? "radial-gradient(circle at 35% 30%, #ff9ec2, #e03e76 68%, #7a1038 100%)"
              : "radial-gradient(circle at 35% 30%, #ffc2d6, #e64980 68%, #911a47 100%)",
            boxShadow: isMidnight
              ? "0 0 36px 8px rgba(255, 90, 150, 0.55), 0 0 80px 18px rgba(255, 70, 130, 0.25)"
              : "0 0 30px 6px rgba(230, 73, 128, 0.42), 0 0 68px 14px rgba(244, 132, 164, 0.28)",
          }}
        >
          <span className="anim inline-flex" style={{ animationName: "heartbeat", ["--d" as string]: "2.2s" }} aria-hidden="true">
            <Heart size={26} fill="#fff5f8" stroke="#fff5f8" />
          </span>
          <span className="mt-0.5 text-[0.6rem] font-semibold tracking-wide text-white sm:text-[0.68rem]">My Heart</span>
        </div>

        {/* 5 Concentric Revolving Orbits (2 Planets per Orbit = 10 Universes) */}
        {RINGS.map((ring, rIdx) => {
          const pair = universes.slice(rIdx * 2, rIdx * 2 + 2);
          const half = ring.diameterPct / 2;
          return (
            <div
              key={ring.diameterPct}
              className="orbit-ring pointer-events-none absolute left-1/2 top-1/2 rounded-full"
              style={{
                width: `${ring.diameterPct}%`,
                height: `${ring.diameterPct}%`,
                marginLeft: `-${half}%`,
                marginTop: `-${half}%`,
                border: `1px dashed ${ringColor}`,
                ["--orbit-d" as string]: `${ring.durationSec}s`,
                zIndex: 10 + (RINGS.length - rIdx),
              }}
            >
              {pair.map((planet, pIdx) => {
                const deg = ring.startDeg + pIdx * 180;
                const rad = (deg * Math.PI) / 180;
                const leftPct = 50 + 50 * Math.sin(rad);
                const topPct = 50 - 50 * Math.cos(rad);
                return (
                  <button
                    key={planet.id}
                    type="button"
                    onClick={() => onSelect(planet.id)}
                    aria-label={`Open ${planet.name}`}
                    title={`${planet.name} — ${planet.subtitle}`}
                    className="pointer-events-auto group absolute flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center p-1 focus-visible:outline-none"
                    style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  >
                    <div
                      className="orbit-planet-upright flex flex-col items-center transition-transform duration-200 group-hover:scale-110 group-focus-visible:scale-110"
                      style={{ ["--orbit-d" as string]: `${ring.durationSec}s` }}
                    >
                      <span className="relative flex h-8 w-8 items-center justify-center rounded-full shadow-md sm:h-10 sm:w-10" style={{ background: planet.planetGradient }}>
                        {planet.hasRing && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute h-3.5 w-12 -rotate-12 rounded-full border sm:h-4 sm:w-14"
                            style={{ borderColor: isMidnight ? "rgba(255, 225, 240, 0.55)" : "rgba(130, 50, 95, 0.35)" }}
                          />
                        )}
                        <span className="relative text-sm leading-none sm:text-base" aria-hidden="true">
                          {planet.emoji}
                        </span>
                      </span>
                      <span
                        className="mt-1 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[0.58rem] font-semibold leading-none shadow-sm sm:px-2 sm:text-[0.65rem]"
                        style={{
                          background: labelBg,
                          border: `1px solid ${labelBorder}`,
                          color: labelColor,
                        }}
                      >
                        {planet.shortLabel}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          );
        })}
      </div>

      <p className="text-center text-xs text-muted">
        Hover or touch to pause the orbit · tap any revolving planet (or pick below) to open that universe
      </p>

      {/* Quick Planet Directory (accessible fallback for fast tapping on any screen) */}
      <div className="flex flex-wrap justify-center gap-2">
        {universes.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => onSelect(u.id)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5"
            style={{
              background: labelBg,
              border: `1px solid ${labelBorder}`,
              color: labelColor,
            }}
          >
            <span className="inline-block h-3 w-3 rounded-full" style={{ background: u.planetGradient }} aria-hidden="true" />
            <span>{u.shortLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
