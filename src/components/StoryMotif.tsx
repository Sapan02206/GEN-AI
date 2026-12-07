import { motion } from "framer-motion";
import { ConstellationHeart } from "./ConstellationHeart";

export type StoryTheme =
  | "stars"
  | "petals"
  | "sunset"
  | "lanterns"
  | "heartbeat"
  | "raindrops"
  | "moonlight"
  | "aurora"
  | "midnight-rose";

interface Props {
  theme: StoryTheme;
  total: number;
  lit: number;
  size?: number;
}

/**
 * Renders the visual centerpiece for the current story edition so each 45-minute
 * story (and each 12:00 midnight story) feels completely distinct — not the same star.
 */
export function StoryMotif({ theme, total, lit, size = 160 }: Props) {
  const ratio = Math.min(1, Math.max(0, lit / Math.max(1, total)));
  const complete = lit >= total;

  if (theme === "stars") {
    return <ConstellationHeart total={total} lit={lit} size={size} />;
  }

  if (theme === "petals" || theme === "midnight-rose") {
    const petalCount = 8;
    const litPetals = complete ? petalCount : Math.max(1, Math.round(ratio * petalCount));
    const color = theme === "midnight-rose" ? "#f48fb1" : "#f9b4c9";
    const glow = theme === "midnight-rose" ? "rgba(244,143,177,.85)" : "rgba(255,214,228,.85)";
    return (
      <svg viewBox="0 0 200 180" width={size} height={size * 0.9} role="img" aria-label={`${lit} of ${total} petals bloomed`}>
        {Array.from({ length: petalCount }, (_, i) => {
          const angle = (i / petalCount) * 360;
          const on = i < litPetals;
          return (
            <motion.ellipse
              key={i}
              cx="100"
              cy="52"
              rx="16"
              ry="34"
              fill={on ? color : "rgba(255,255,255,0.14)"}
              transform={`rotate(${angle} 100 90)`}
              initial={false}
              animate={{ opacity: on ? 0.9 : 0.25, scale: on ? 1 : 0.85 }}
              transition={{ duration: 0.7 }}
              style={{ transformOrigin: "100px 90px", filter: on ? `drop-shadow(0 0 8px ${glow})` : undefined }}
            />
          );
        })}
        <motion.circle
          cx="100"
          cy="90"
          r={complete ? 18 : 13}
          fill="#fff1d0"
          animate={{ r: complete ? 18 : 13 }}
          style={{ filter: "drop-shadow(0 0 10px rgba(255,235,190,.95))" }}
        />
      </svg>
    );
  }

  if (theme === "sunset") {
    const sunY = 122 - ratio * 44;
    return (
      <svg viewBox="0 0 200 180" width={size} height={size * 0.9} role="img" aria-label={`Sunset glow ${Math.round(ratio * 100)}%`}>
        <defs>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff4cf" />
            <stop offset="65%" stopColor="#ffae8f" />
            <stop offset="100%" stopColor="#ff7b9c" stopOpacity="0" />
          </radialGradient>
        </defs>
        <motion.circle cx="100" cy={sunY} r={42 + ratio * 22} fill="url(#sunGlow)" animate={{ cy: sunY }} transition={{ duration: 0.9 }} />
        <motion.circle
          cx="100"
          cy={sunY}
          r="26"
          fill="#ffe5b4"
          animate={{ cy: sunY }}
          transition={{ duration: 0.9 }}
          style={{ filter: "drop-shadow(0 0 12px rgba(255,214,150,.9))" }}
        />
        <line x1="25" y1="132" x2="175" y2="132" stroke="rgba(255,236,214,0.55)" strokeWidth="1.5" strokeLinecap="round" />
        <path
          d="M52 146 Q100 138 148 146"
          fill="none"
          stroke="rgba(255,220,190,0.45)"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (theme === "lanterns") {
    const lanterns = [
      { x: 54, y: 112 },
      { x: 100, y: 74 },
      { x: 146, y: 106 },
      { x: 76, y: 48 },
      { x: 128, y: 46 },
    ];
    const litCount = complete ? lanterns.length : Math.max(1, Math.round(ratio * lanterns.length));
    return (
      <svg viewBox="0 0 200 180" width={size} height={size * 0.9} role="img" aria-label={`${litCount} of ${lanterns.length} lanterns glowing`}>
        {lanterns.map((l, i) => {
          const on = i < litCount;
          const dy = on ? -10 : 0;
          return (
            <motion.g key={i} animate={{ y: dy, opacity: on ? 1 : 0.28 }} transition={{ duration: 0.9 }}>
              <rect
                x={l.x - 11}
                y={l.y - 14}
                width="22"
                height="28"
                rx="6"
                fill={on ? "#ffd79a" : "rgba(255,255,255,0.22)"}
                style={{ filter: on ? "drop-shadow(0 0 10px rgba(255,205,120,.95))" : undefined }}
              />
              <circle cx={l.x} cy={l.y + 8} r="3" fill={on ? "#fff7df" : "transparent"} />
            </motion.g>
          );
        })}
      </svg>
    );
  }

  if (theme === "heartbeat") {
    return (
      <svg viewBox="0 0 200 180" width={size} height={size * 0.9} role="img" aria-label={`Heart pulse ${Math.round(ratio * 100)}%`}>
        {[28, 46, 64].map((r, i) => (
          <motion.circle
            key={r}
            cx="100"
            cy="90"
            r={r}
            fill="none"
            stroke="rgba(255,190,210,0.45)"
            strokeWidth="1.4"
            animate={{ scale: complete ? [1, 1.07, 1] : 1, opacity: ratio > i * 0.25 ? 0.75 : 0.15 }}
            transition={{ duration: 2.2, repeat: complete ? Infinity : 0, delay: i * 0.2 }}
            style={{ transformOrigin: "100px 90px" }}
          />
        ))}
        <motion.path
          d="M100 120 C72 102 64 82 75 69 C84 59 96 64 100 73 C104 64 116 59 125 69 C136 82 128 102 100 120 Z"
          fill="#ff9eb8"
          animate={{ scale: complete ? [1, 1.08, 1] : 0.85 + ratio * 0.15 }}
          transition={{ duration: 1.6, repeat: complete ? Infinity : 0 }}
          style={{ transformOrigin: "100px 90px", filter: "drop-shadow(0 0 12px rgba(255,158,184,.9))" }}
        />
      </svg>
    );
  }

  if (theme === "raindrops") {
    const arcs = [
      { r: 66, c: "rgba(255,180,200,0.7)" },
      { r: 54, c: "rgba(255,222,175,0.7)" },
      { r: 42, c: "rgba(186,230,253,0.75)" },
    ];
    return (
      <svg viewBox="0 0 200 180" width={size} height={size * 0.9} role="img" aria-label={`Calm sky ${Math.round(ratio * 100)}%`}>
        {arcs.map((a, i) => {
          const len = Math.PI * a.r;
          const pct = Math.min(1, Math.max(0.15, ratio * (1.2 - i * 0.15)));
          return (
            <motion.path
              key={a.r}
              d={`M ${100 - a.r} 116 A ${a.r} ${a.r} 0 0 1 ${100 + a.r} 116`}
              fill="none"
              stroke={a.c}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray={len}
              initial={false}
              animate={{ strokeDashoffset: len * (1 - pct) }}
              transition={{ duration: 0.9 }}
            />
          );
        })}
        {[72, 100, 128].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={132 + (i % 2) * 8}
            r="3.5"
            fill="#d9ecff"
            animate={{ opacity: [0.3, 1, 0.3], y: [0, 6, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.4 }}
          />
        ))}
      </svg>
    );
  }

  if (theme === "aurora") {
    return (
      <svg viewBox="0 0 200 180" width={size} height={size * 0.9} role="img" aria-label="12:00 Midnight Aurora">
        <defs>
          <linearGradient id="auroraRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#7ee8fa" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#c9a0ff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#f5aebe" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <motion.path
          d="M22 108 Q64 46 104 88 T180 68"
          fill="none"
          stroke="url(#auroraRibbon)"
          strokeWidth="18"
          strokeLinecap="round"
          animate={{ opacity: 0.45 + ratio * 0.5 }}
          style={{ filter: "blur(3px)" }}
        />
        <motion.path
          d="M32 126 Q78 68 118 104 T174 88"
          fill="none"
          stroke="rgba(180,220,255,0.65)"
          strokeWidth="8"
          strokeLinecap="round"
          animate={{ opacity: 0.35 + ratio * 0.6 }}
        />
        <circle cx="145" cy="48" r="3" fill="#fff7dc" />
        <circle cx="56" cy="52" r="2.2" fill="#fff7dc" />
      </svg>
    );
  }

  // "moonlight" (default 12:00 midnight motif)
  return (
    <svg viewBox="0 0 200 180" width={size} height={size * 0.9} role="img" aria-label="12:00 Midnight Moon">
      <defs>
        <mask id="crescentMask">
          <rect width="200" height="180" fill="white" />
          <circle cx="116" cy="78" r="34" fill="black" />
        </mask>
      </defs>
      <motion.circle
        cx="100"
        cy="90"
        r={46 + ratio * 16}
        fill="rgba(220,200,255,0.14)"
        animate={{ scale: [1, 1.06, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "100px 90px" }}
      />
      <circle
        cx="96"
        cy="88"
        r="38"
        fill="#fff1cc"
        mask="url(#crescentMask)"
        style={{ filter: "drop-shadow(0 0 14px rgba(255,241,204,.85))" }}
      />
      {[
        { x: 142, y: 56 },
        { x: 52, y: 64 },
        { x: 146, y: 120 },
      ].map((s, i) => (
        <motion.circle
          key={i}
          cx={s.x}
          cy={s.y}
          r={ratio > i * 0.25 ? 3 : 1.5}
          fill="#fff3d6"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: i * 0.5 }}
        />
      ))}
    </svg>
  );
}
