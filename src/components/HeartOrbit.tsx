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
  onSunTap?: () => void;
  sunTapHint?: string | null;
}

const RINGS = [
  { diameterPct: 26, durationSec: 22, startDeg: 18 },
  { diameterPct: 39, durationSec: 32, startDeg: 86 },
  { diameterPct: 52, durationSec: 44, startDeg: 146 },
  { diameterPct: 65, durationSec: 58, startDeg: 40 },
  { diameterPct: 78, durationSec: 74, startDeg: 112 },
  { diameterPct: 91, durationSec: 92, startDeg: 205 },
];

const PLANET_TEXTURES: Record<
  FeelingUniverseId,
  { glow: string; band: string; moon?: { dur: string; dist: string; tint: string }; scale: number }
> = {
  courage: {
    glow: "rgba(255, 110, 155, 0.58)",
    band: "repeating-linear-gradient(-18deg, rgba(255,255,255,0.18) 0 3px, transparent 3px 7px)",
    scale: 0.94,
  },
  devotion: {
    glow: "rgba(255, 80, 125, 0.68)",
    band: "radial-gradient(circle at 65% 60%, rgba(255,210,225,0.42), transparent 48%)",
    moon: { dur: "5.2s", dist: "clamp(22px, 3.8vw, 37px)", tint: "#ffd6e6" },
    scale: 1.08,
  },
  presence: {
    glow: "rgba(255, 150, 110, 0.58)",
    band: "radial-gradient(circle at 38% 42%, rgba(255,235,210,0.38), transparent 50%)",
    scale: 0.96,
  },
  loyalty: {
    glow: "rgba(185, 140, 255, 0.62)",
    band: "repeating-linear-gradient(-12deg, rgba(255,245,255,0.24) 0 2px, transparent 2px 6px)",
    scale: 1.06,
  },
  peace: {
    glow: "rgba(120, 195, 255, 0.6)",
    band: "radial-gradient(circle at 42% 35%, rgba(255,255,255,0.48), transparent 45%), radial-gradient(circle at 68% 66%, rgba(160,230,200,0.34), transparent 40%)",
    moon: { dur: "6.4s", dist: "clamp(21px, 3.6vw, 35px)", tint: "#d8f0ff" },
    scale: 1.02,
  },
  trust: {
    glow: "rgba(255, 210, 145, 0.58)",
    band: "repeating-linear-gradient(-15deg, rgba(255,250,230,0.22) 0 3px, transparent 3px 8px)",
    scale: 0.95,
  },
  smile: {
    glow: "rgba(255, 175, 115, 0.6)",
    band: "radial-gradient(circle at 60% 35%, rgba(255,248,215,0.42), transparent 52%)",
    scale: 0.96,
  },
  future: {
    glow: "rgba(135, 130, 255, 0.65)",
    band: "repeating-linear-gradient(-14deg, rgba(215,220,255,0.26) 0 2px, transparent 2px 7px)",
    moon: { dur: "7.8s", dist: "clamp(24px, 4.1vw, 40px)", tint: "#e3dcff" },
    scale: 1.12,
  },
  understanding: {
    glow: "rgba(110, 225, 185, 0.58)",
    band: "radial-gradient(circle at 35% 60%, rgba(210,255,240,0.38), transparent 48%)",
    scale: 0.96,
  },
  queen: {
    glow: "rgba(255, 210, 110, 0.68)",
    band: "repeating-linear-gradient(-20deg, rgba(255,250,220,0.28) 0 3px, transparent 3px 7px)",
    moon: { dur: "6.8s", dist: "clamp(23px, 4vw, 38px)", tint: "#fff1c2" },
    scale: 1.1,
  },
  loneliness: {
    glow: "rgba(115, 225, 245, 0.68)",
    band: "radial-gradient(circle at 40% 35%, rgba(255,255,255,0.5), transparent 46%), radial-gradient(circle at 65% 68%, rgba(165,195,255,0.4), transparent 44%)",
    moon: { dur: "5.8s", dist: "clamp(22px, 3.8vw, 37px)", tint: "#d6f8ff" },
    scale: 1.08,
  },
  birthday: {
    glow: "rgba(255, 200, 115, 0.78)",
    band: "repeating-linear-gradient(-16deg, rgba(255,245,205,0.34) 0 3px, transparent 3px 7px)",
    moon: { dur: "5.4s", dist: "clamp(24px, 4.1vw, 39px)", tint: "#ffe6a3" },
    scale: 1.14,
  },
  confession: {
    glow: "rgba(255, 130, 170, 0.74)",
    band: "radial-gradient(circle at 38% 36%, rgba(255,220,235,0.5), transparent 46%), repeating-linear-gradient(-14deg, rgba(255,195,215,0.22) 0 3px, transparent 3px 7px)",
    moon: { dur: "6.1s", dist: "clamp(23px, 3.9vw, 38px)", tint: "#ffd6e6" },
    scale: 1.1,
  },
  baby: {
    glow: "rgba(255, 175, 195, 0.72)",
    band: "radial-gradient(circle at 36% 32%, rgba(255,244,230,0.55), transparent 45%), radial-gradient(circle at 66% 68%, rgba(255,180,210,0.38), transparent 45%)",
    moon: { dur: "5.6s", dist: "clamp(22px, 3.8vw, 36px)", tint: "#ffe6ee" },
    scale: 1.04,
  },
  care: {
    glow: "rgba(255, 150, 195, 0.7)",
    band: "repeating-linear-gradient(-15deg, rgba(255,240,248,0.28) 0 3px, transparent 3px 7px)",
    scale: 1.02,
  },
  mirror: {
    glow: "rgba(255, 120, 185, 0.78)",
    band: "radial-gradient(circle at 34% 34%, rgba(255,245,250,0.58), transparent 46%), radial-gradient(circle at 68% 66%, rgba(255,140,200,0.4), transparent 44%)",
    moon: { dur: "6.6s", dist: "clamp(23px, 4vw, 38px)", tint: "#ffd9ec" },
    scale: 1.08,
  },
  prayers: {
    glow: "rgba(255, 220, 130, 0.82)",
    band: "repeating-linear-gradient(-17deg, rgba(255,252,225,0.34) 0 3px, transparent 3px 7px)",
    moon: { dur: "7.2s", dist: "clamp(25px, 4.2vw, 41px)", tint: "#fff3c4" },
    scale: 1.13,
  },
  spark: {
    glow: "rgba(255, 95, 95, 0.78)",
    band: "radial-gradient(circle at 42% 35%, rgba(255,220,200,0.48), transparent 46%), repeating-linear-gradient(-20deg, rgba(255,150,125,0.26) 0 3px, transparent 3px 7px)",
    moon: { dur: "4.9s", dist: "clamp(22px, 3.8vw, 36px)", tint: "#ffd2c2" },
    scale: 1.06,
  },
};

const RING_PLANET_COUNTS = [2, 2, 3, 3, 4, 4] as const;

export function HeartOrbit({ universes, isMidnight, onSelect, onSunTap, sunTapHint }: Props) {
  const spaceStars = useMemo(
    () =>
      Array.from({ length: 125 }, (_, i) => {
        const angle = ((i * 137.508) % 360) * (Math.PI / 180);
        const radius = 10 + Math.sqrt((i + 1) / 126) * 38;
        const x = 50 + radius * Math.cos(angle);
        const y = 50 + radius * Math.sin(angle);
        const size = i % 11 === 0 ? 3 : i % 4 === 0 ? 1.9 : 1.1;
        const tint = i % 7 === 0 ? "#cfe6ff" : i % 5 === 0 ? "#ffe5ba" : i % 9 === 0 ? "#ffd4e8" : "#ffffff";
        return {
          x,
          y,
          size,
          tint,
          delay: ((i * 17) % 60) / 10,
          dur: 2.2 + ((i * 11) % 38) / 10,
        };
      }),
    [],
  );

  const asteroidBelt = useMemo(
    () =>
      Array.from({ length: 44 }, (_, i) => {
        const deg = (i * 360) / 44 + ((i * 13) % 7) - 3;
        const rad = (deg * Math.PI) / 180;
        const jitterR = 49 + ((i * 17) % 5) * 0.45;
        return {
          leftPct: 50 + jitterR * Math.cos(rad),
          topPct: 50 + jitterR * Math.sin(rad),
          size: i % 5 === 0 ? 2.6 : 1.5,
          opacity: 0.35 + ((i * 19) % 45) / 100,
        };
      }),
    [],
  );

  const ringColor = isMidnight ? "rgba(255, 170, 210, 0.25)" : "rgba(255, 210, 230, 0.28)";

  return (
    <div className="space-y-5">
      {/* Unboxed Fluid Cosmic Stage — expands wider than content column and blends seamlessly into space */}
      <div className="orbit-stage relative left-1/2 aspect-square w-[min(98vw,940px)] -translate-x-1/2 select-none">
        {/* Softly Feathered Deep-Space Backdrop (no rectangular edges or fixed box frame) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-4 rounded-full sm:-inset-6"
          style={{
            background: isMidnight
              ? "radial-gradient(circle at 36% 32%, rgba(205, 55, 130, 0.34), transparent 52%), radial-gradient(circle at 70% 72%, rgba(90, 82, 210, 0.34), transparent 54%), radial-gradient(circle at 50% 50%, #1c0722 0%, #0d051a 56%, rgba(8, 3, 18, 0.72) 76%, transparent 98%)"
              : "radial-gradient(circle at 34% 30%, rgba(235, 80, 145, 0.32), transparent 52%), radial-gradient(circle at 72% 72%, rgba(125, 85, 215, 0.32), transparent 54%), radial-gradient(circle at 50% 50%, #2b0b2f 0%, #130724 58%, rgba(14, 6, 26, 0.65) 76%, transparent 98%)",
            WebkitMaskImage:
              "radial-gradient(closest-side, black 74%, rgba(0,0,0,0.82) 87%, rgba(0,0,0,0.28) 95%, transparent 100%)",
            maskImage:
              "radial-gradient(closest-side, black 74%, rgba(0,0,0,0.82) 87%, rgba(0,0,0,0.28) 95%, transparent 100%)",
          }}
        >
          {/* Drifting Nebula Swirl */}
          <div
            className="orbit-nebula absolute inset-6 rounded-full"
            style={{
              background:
                "conic-gradient(from 40deg at 50% 50%, rgba(255,115,175,0.14), rgba(130,110,245,0.12), rgba(255,175,210,0.08), rgba(95,75,190,0.14), rgba(255,115,175,0.14))",
              filter: "blur(28px)",
            }}
          />

          {/* Diagonal Milky Way Dust Ribbon */}
          <div
            className="absolute inset-8 rotate-[-26deg]"
            style={{
              background:
                "linear-gradient(180deg, transparent 24%, rgba(255, 190, 225, 0.08) 46%, rgba(190, 185, 255, 0.1) 54%, transparent 76%)",
              filter: "blur(18px)",
            }}
          />

          {/* Multi-Depth Cosmic Starfield */}
          <div className="absolute inset-0">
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
                  boxShadow: st.size > 2 ? `0 0 8px ${st.tint}` : undefined,
                  animationName: "twinkle",
                  animationDelay: `${st.delay}s`,
                  ["--d" as string]: `${st.dur}s`,
                }}
              />
            ))}
          </div>

          {/* Occasional Shooting Stars */}
          <span
            className="anim absolute"
            style={{
              right: "22%",
              top: "18%",
              width: 96,
              height: 1.5,
              background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,245,228,0.95))",
              animationName: "shoot",
              animationTimingFunction: "ease-out",
              ["--d" as string]: "12s",
            }}
          />
          <span
            className="anim absolute"
            style={{
              left: "34%",
              bottom: "24%",
              width: 72,
              height: 1.25,
              background: "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,210,235,0.85))",
              animationName: "shoot",
              animationDelay: "5.5s",
              animationTimingFunction: "ease-out",
              ["--d" as string]: "15s",
            }}
          />
        </div>

        {/* Slowly Rotating Stardust / Asteroid Belt (between orbits 2 & 3) */}
        <div
          aria-hidden="true"
          className="orbit-ring pointer-events-none absolute inset-[17%] rounded-full"
          style={{ ["--orbit-d" as string]: "110s", zIndex: 8 }}
        >
          {asteroidBelt.map((grain, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-rose-100"
              style={{
                left: `${grain.leftPct}%`,
                top: `${grain.topPct}%`,
                width: grain.size,
                height: grain.size,
                opacity: grain.opacity,
              }}
            />
          ))}
        </div>

        {/* Solar Corona + Central Beating Heart Star */}
        <div
          aria-hidden="true"
          className="orbit-corona pointer-events-none absolute left-1/2 top-1/2 z-20 rounded-full"
          style={{
            width: "clamp(108px, 18vw, 168px)",
            height: "clamp(108px, 18vw, 168px)",
            background:
              "radial-gradient(circle, rgba(255,155,195,0.48) 0%, rgba(255,90,145,0.22) 45%, transparent 74%)",
          }}
        />
        <button
          type="button"
          onClick={onSunTap}
          title="Open MY HEART — Our 22 Nov Universe"
          aria-label="Open MY HEART — Our 22 Nov Universe"
          className="pointer-events-auto absolute left-1/2 top-1/2 z-20 flex -translate-x-1/2 -translate-y-1/2 cursor-pointer flex-col items-center justify-center rounded-full transition-transform hover:scale-105 active:scale-95 focus-visible:outline-none"
          style={{
            width: "clamp(58px, 10.5vw, 88px)",
            height: "clamp(58px, 10.5vw, 88px)",
            background:
              "radial-gradient(circle at 34% 30%, #fff2f6 0%, #ff8cb4 36%, #df336e 78%, #850d39 100%)",
            boxShadow:
              "0 0 34px 8px rgba(255, 110, 160, 0.76), 0 0 80px 20px rgba(255, 70, 130, 0.36), inset -5px -5px 12px rgba(90, 0, 35, 0.55)",
          }}
        >
          <span className="anim inline-flex" style={{ animationName: "heartbeat", ["--d" as string]: "2.2s" }} aria-hidden="true">
            <Heart className="h-5 w-5 sm:h-7 sm:w-7" fill="#fff7fa" stroke="#fff7fa" />
          </span>
          <span className="mt-0.5 text-[0.5rem] font-semibold tracking-wider text-white sm:text-[0.68rem]">
            MY HEART
          </span>
        </button>

        {/* 6 Concentric Revolving Orbits (All 18 Revolving Planets across Rings) */}
        {RINGS.map((ring, rIdx) => {
          const startIdx = RING_PLANET_COUNTS.slice(0, rIdx).reduce((sum, n) => sum + n, 0);
          const isLastRing = rIdx === RINGS.length - 1;
          const ringUniverses = isLastRing
            ? universes.slice(startIdx)
            : universes.slice(startIdx, startIdx + RING_PLANET_COUNTS[rIdx]);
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
                boxShadow: `0 0 12px ${isMidnight ? "rgba(255,130,185,0.1)" : "rgba(255,180,210,0.08)"}`,
                ["--orbit-d" as string]: `${ring.durationSec}s`,
                zIndex: 10 + (RINGS.length - rIdx),
              }}
            >
              {ringUniverses.map((planet, pIdx) => {
                const deg = ring.startDeg + (pIdx * 360) / Math.max(1, ringUniverses.length);
                const rad = (deg * Math.PI) / 180;
                const leftPct = 50 + 50 * Math.sin(rad);
                const topPct = 50 - 50 * Math.cos(rad);
                const tex = PLANET_TEXTURES[planet.id];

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
                        {/* Tilted planetary ring */}
                        {planet.hasRing && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -rotate-12 rounded-full border-2"
                            style={{
                              width: "clamp(46px, 7.6vw, 76px)",
                              height: "clamp(14px, 2.2vw, 22px)",
                              borderColor: "rgba(255, 232, 245, 0.5)",
                              boxShadow: "0 0 10px rgba(255, 220, 245, 0.28)",
                            }}
                          />
                        )}

                        <span
                          className="relative flex items-center justify-center overflow-hidden rounded-full"
                          style={{
                            width: `calc(clamp(28px, 4.6vw, 48px) * ${tex.scale})`,
                            height: `calc(clamp(28px, 4.6vw, 48px) * ${tex.scale})`,
                            background: planet.planetGradient,
                            boxShadow: `inset -8px -8px 14px rgba(0,0,0,0.64), inset 3px 3px 8px rgba(255,255,255,0.45), 0 0 18px ${tex.glow}`,
                          }}
                        >
                          {/* Surface cloud bands / texture swirls */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-full"
                            style={{ background: tex.band }}
                          />
                          {/* Atmospheric night-side terminator shadow */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-full"
                            style={{
                              background:
                                "radial-gradient(circle at 28% 26%, transparent 44%, rgba(5, 2, 16, 0.6) 92%)",
                            }}
                          />
                          <span className="relative z-10 text-xs leading-none drop-shadow sm:text-base" aria-hidden="true">
                            {planet.emoji}
                          </span>
                        </span>

                        {/* Live Orbiting Moonlet */}
                        {tex.moon && (
                          <span
                            aria-hidden="true"
                            className="orbit-moon pointer-events-none absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full sm:h-2.5 sm:w-2.5"
                            style={{
                              background: `radial-gradient(circle at 30% 30%, #ffffff, ${tex.moon.tint})`,
                              boxShadow: `0 0 7px ${tex.moon.tint}`,
                              ["--moon-d" as string]: tex.moon.dur,
                              ["--moon-r" as string]: tex.moon.dist,
                            }}
                          />
                        )}
                      </div>

                      {/* Crisp Cosmic Label Pill */}
                      <span
                        className="mt-1 whitespace-nowrap rounded-full px-1.5 py-0.5 text-[0.55rem] font-semibold leading-none sm:px-2.5 sm:py-1 sm:text-[0.68rem]"
                        style={{
                          background: "rgba(12, 6, 22, 0.8)",
                          border: "1px solid rgba(255, 200, 225, 0.36)",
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
        {sunTapHint
          ? sunTapHint
          : "Hover or hold to pause the orbit · tap MY HEART at the center or any revolving planet below to open"}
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
