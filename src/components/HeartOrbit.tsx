import { Heart } from "lucide-react";
import { useMemo } from "react";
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
  { diameterPct: 34, durationSec: 20, startDeg: 18 },
  { diameterPct: 49, durationSec: 29, startDeg: 74 },
  { diameterPct: 65, durationSec: 40, startDeg: 132 },
  { diameterPct: 80, durationSec: 54, startDeg: 38 },
  { diameterPct: 94, durationSec: 68, startDeg: 108 },
];

const PLANET_TEXTURES: Record<
  FeelingUniverseId,
  { glow: string; band: string; moon?: boolean; sizePx?: number }
> = {
  courage: { glow: "rgba(255, 110, 155, 0.55)", band: "repeating-linear-gradient(-18deg, rgba(255,255,255,0.16) 0 3px, transparent 3px 7px)", sizePx: 34 },
  devotion: { glow: "rgba(255, 80, 125, 0.65)", band: "radial-gradient(circle at 65% 60%, rgba(255,210,225,0.38), transparent 48%)", moon: true, sizePx: 38 },
  presence: { glow: "rgba(255, 150, 110, 0.55)", band: "radial-gradient(circle at 38% 42%, rgba(255,235,210,0.35), transparent 50%)", sizePx: 34 },
  loyalty: { glow: "rgba(185, 140, 255, 0.58)", band: "repeating-linear-gradient(-12deg, rgba(255,245,255,0.22) 0 2px, transparent 2px 6px)", sizePx: 38 },
  peace: { glow: "rgba(120, 195, 255, 0.58)", band: "radial-gradient(circle at 42% 35%, rgba(255,255,255,0.45), transparent 45%), radial-gradient(circle at 68% 66%, rgba(160,230,200,0.3), transparent 40%)", moon: true, sizePx: 36 },
  trust: { glow: "rgba(255, 210, 145, 0.55)", band: "repeating-linear-gradient(-15deg, rgba(255,250,230,0.2) 0 3px, transparent 3px 8px)", sizePx: 34 },
  smile: { glow: "rgba(255, 175, 115, 0.58)", band: "radial-gradient(circle at 60% 35%, rgba(255,248,215,0.4), transparent 52%)", sizePx: 34 },
  future: { glow: "rgba(135, 130, 255, 0.62)", band: "repeating-linear-gradient(-14deg, rgba(215,220,255,0.24) 0 2px, transparent 2px 7px)", sizePx: 40 },
  understanding: { glow: "rgba(110, 225, 185, 0.55)", band: "radial-gradient(circle at 35% 60%, rgba(210,255,240,0.35), transparent 48%)", sizePx: 34 },
  queen: { glow: "rgba(255, 210, 110, 0.62)", band: "repeating-linear-gradient(-20deg, rgba(255,250,220,0.25) 0 3px, transparent 3px 7px)", sizePx: 38 },
};

/**
 * Realistic cosmic solar system inside "My Heart": deep-space nebula, twinkling starfield,
 * glowing Heart Sun with solar corona, and 10 textured 3D planets revolving along 5 orbits.
 */
export function HeartOrbit({ universes, isMidnight, onSelect }: Props) {
  const spaceStars = useMemo(
    () =>
      Array.from({ length: 76 }, (_, i) => {
        const s1 = ((i * 73 + 19) % 1000) / 10;
        const s2 = ((i * 137 + 43) % 1000) / 10;
        const size = i % 9 === 0 ? 2.6 : i % 3 === 0 ? 1.7 : 1.1;
        const tint = i % 7 === 0 ? "#cfe6ff" : i % 5 === 0 ? "#ffe5ba" : "#ffffff";
        return {
          x: s1,
          y: s2,
          size,
          tint,
          delay: ((i * 17) % 60) / 10,
          dur: 2.4 + ((i * 11) % 36) / 10,
        };
      }),
    [],
  );

  const ringColor = isMidnight ? "rgba(255, 165, 205, 0.24)" : "rgba(255, 205, 225, 0.24)";

  return (
    <div className="space-y-4">
      {/* Deep-Space Cosmic Solar System Viewport */}
      <div
        className="orbit-stage relative mx-auto aspect-square w-full max-w-[560px] overflow-hidden rounded-[2rem] select-none"
        style={{
          background: isMidnight
            ? "radial-gradient(ellipse at 30% 25%, rgba(185, 50, 120, 0.24), transparent 55%), radial-gradient(ellipse at 72% 76%, rgba(80, 75, 195, 0.26), transparent 58%), radial-gradient(circle at 50% 50%, #1d0821 0%, #090514 70%, #04030b 100%)"
            : "radial-gradient(ellipse at 28% 24%, rgba(235, 85, 145, 0.25), transparent 56%), radial-gradient(ellipse at 74% 75%, rgba(125, 90, 210, 0.26), transparent 58%), radial-gradient(circle at 50% 50%, #270b2b 0%, #10071f 72%, #070412 100%)",
          boxShadow: isMidnight
            ? "inset 0 0 80px rgba(0,0,0,0.85), 0 24px 70px -18px rgba(255, 75, 140, 0.42)"
            : "inset 0 0 70px rgba(0,0,0,0.75), 0 22px 60px -18px rgba(170, 50, 105, 0.45)",
          border: isMidnight ? "1px solid rgba(255, 140, 190, 0.36)" : "1px solid rgba(235, 120, 165, 0.34)",
        }}
      >
        {/* Faint Milky Way Dust Band */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-12 rotate-[-28deg]"
          style={{
            background:
              "linear-gradient(180deg, transparent 25%, rgba(255, 185, 220, 0.06) 46%, rgba(190, 185, 255, 0.08) 54%, transparent 75%)",
            filter: "blur(16px)",
          }}
        />

        {/* Deep-Space Starfield */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {spaceStars.map((st, idx) => (
            <span
              key={idx}
              className="anim absolute rounded-full"
              style={{
                left: `${st.x}%`,
                top: `${st.y}%`,
                width: st.size,
                height: st.size,
                background: st.tint,
                boxShadow: st.size > 2 ? `0 0 6px ${st.tint}` : undefined,
                animationName: "twinkle",
                animationDelay: `${st.delay}s`,
                ["--d" as string]: `${st.dur}s`,
              }}
            />
          ))}
        </div>

        {/* Occasional Shooting Star */}
        <span
          aria-hidden="true"
          className="anim pointer-events-none absolute"
          style={{
            right: "18%",
            top: "14%",
            width: 82,
            height: 1.5,
            background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,240,220,0.95))",
            animationName: "shoot",
            animationTimingFunction: "ease-out",
            ["--d" as string]: "13s",
          }}
        />

        {/* Solar Corona + Central Beating Heart Star */}
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,145,185,0.45) 0%, rgba(255,95,145,0.18) 46%, transparent 74%)",
          }}
        >
          <div
            className="flex h-16 w-16 flex-col items-center justify-center rounded-full sm:h-[72px] sm:w-[72px]"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #fff0f5 0%, #ff8cb4 35%, #df336e 78%, #850d39 100%)",
              boxShadow:
                "0 0 28px 6px rgba(255, 110, 160, 0.72), 0 0 64px 16px rgba(255, 70, 130, 0.35), inset -4px -4px 10px rgba(90, 0, 35, 0.55)",
            }}
          >
            <span className="anim inline-flex" style={{ animationName: "heartbeat", ["--d" as string]: "2.2s" }} aria-hidden="true">
              <Heart size={24} fill="#fff7fa" stroke="#fff7fa" />
            </span>
            <span className="mt-0.5 text-[0.58rem] font-semibold tracking-wider text-white sm:text-[0.64rem]">
              MY HEART
            </span>
          </div>
        </div>

        {/* 5 Concentric Revolving Orbits (2 Textured Planets per Orbit = 10 Universes) */}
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
                border: `1px solid ${ringColor}`,
                boxShadow: `0 0 10px ${isMidnight ? "rgba(255,130,185,0.08)" : "rgba(255,180,210,0.06)"}`,
                ["--orbit-d" as string]: `${ring.durationSec}s`,
                zIndex: 10 + (RINGS.length - rIdx),
              }}
            >
              {pair.map((planet, pIdx) => {
                const deg = ring.startDeg + pIdx * 180;
                const rad = (deg * Math.PI) / 180;
                const leftPct = 50 + 50 * Math.sin(rad);
                const topPct = 50 - 50 * Math.cos(rad);
                const tex = PLANET_TEXTURES[planet.id];
                const px = tex.sizePx ?? 34;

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
                      {/* Realistic 3D Planet Sphere */}
                      <div className="relative flex items-center justify-center">
                        {/* Back planetary ring half */}
                        {planet.hasRing && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute h-4 w-14 -rotate-12 rounded-full border-2 sm:h-[18px] sm:w-16"
                            style={{
                              borderColor: "rgba(255, 232, 245, 0.45)",
                              boxShadow: "0 0 8px rgba(255, 220, 245, 0.25)",
                            }}
                          />
                        )}

                        <span
                          className="relative flex items-center justify-center overflow-hidden rounded-full"
                          style={{
                            width: px,
                            height: px,
                            background: planet.planetGradient,
                            boxShadow: `inset -7px -7px 12px rgba(0,0,0,0.62), inset 3px 3px 7px rgba(255,255,255,0.42), 0 0 14px ${tex.glow}`,
                          }}
                        >
                          {/* Surface texture bands / cloud swirls */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-full"
                            style={{ background: tex.band }}
                          />
                          {/* Subtle night-side terminator shadow */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-full"
                            style={{
                              background:
                                "radial-gradient(circle at 28% 26%, transparent 45%, rgba(5, 2, 16, 0.58) 92%)",
                            }}
                          />
                          <span className="relative z-10 text-xs leading-none drop-shadow sm:text-sm" aria-hidden="true">
                            {planet.emoji}
                          </span>
                        </span>

                        {/* Tiny orbiting moonlet */}
                        {tex.moon && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-2 -top-1 h-2 w-2 rounded-full"
                            style={{
                              background: "radial-gradient(circle at 30% 30%, #ffffff, #b8c2d8)",
                              boxShadow: "0 0 5px rgba(255,255,255,0.8)",
                            }}
                          />
                        )}
                      </div>

                      {/* Crisp Cosmic Label Pill */}
                      <span
                        className="mt-1 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[0.58rem] font-semibold leading-none sm:px-2 sm:text-[0.65rem]"
                        style={{
                          background: "rgba(12, 6, 22, 0.78)",
                          border: "1px solid rgba(255, 200, 225, 0.34)",
                          color: "#fff4f8",
                          backdropFilter: "blur(6px)",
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
        Hover or touch to pause the orbit · tap any revolving planet (or pick below) to explore that universe
      </p>

      {/* Quick Planet Directory */}
      <div className="flex flex-wrap justify-center gap-2">
        {universes.map((u) => (
          <button
            key={u.id}
            type="button"
            onClick={() => onSelect(u.id)}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5"
            style={{
              background: isMidnight ? "rgba(24, 6, 22, 0.86)" : "rgba(255, 245, 248, 0.92)",
              border: isMidnight ? "1px solid rgba(255, 145, 190, 0.35)" : "1px solid rgba(220, 85, 130, 0.28)",
              color: isMidnight ? "#ffeef4" : "#4a1730",
            }}
          >
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{
                background: u.planetGradient,
                boxShadow: "inset -2px -2px 4px rgba(0,0,0,0.45)",
              }}
              aria-hidden="true"
            />
            <span>{u.shortLabel}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
