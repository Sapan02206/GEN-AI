import { AnimatePresence, motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { personalization } from "../config/personalization";
import { composeOverflowMarriageLetter } from "../data/loveEngine";
import { personalize } from "../logic/personalize";
import type { Phase } from "../logic/time";
import { playSound } from "../sound";

interface SymbolStep {
  id: string;
  symbol: string;
  label: string;
  reaction: string;
}

const SYMBOL_STEPS: SymbolStep[] = [
  { id: "love", symbol: "❤️", label: "Pure Love", reaction: "Pouring pure, unconditional love straight into my heart ❤️…" },
  { id: "care", symbol: "💗", label: "Sweet Care", reaction: "Filling up with your gentle, caring warmth 💗…" },
  { id: "trust", symbol: "🥹", label: "Understanding", reaction: "Remembering how deeply you understand me even through pain 🥹…" },
  { id: "loyalty", symbol: "👸", label: "Your Loyalty", reaction: "Rising higher with your rare loyalty, My Queen 👸…" },
  { id: "hugs", symbol: "🫂", label: "Tight Hugs", reaction: "Wrapping around all those warm, never-let-go hugs 🫂…" },
  { id: "kisses", symbol: "💋", label: "Kisses", reaction: "Overflowing slowly with sweet forehead & cheek kisses 💋…" },
  { id: "dreams", symbol: "✨", label: "Our Dreams", reaction: "Glowing bright with every dream waiting ahead for us ✨…" },
  { id: "forever", symbol: "💍", label: "Marrying You", reaction: "FULL TO OVERFLOWING!! My whole heart wants only YOU forever 💍❤️❤️!" },
];

const OVERFLOW_BURST = [
  { x: -110, y: -70, s: "❤️", d: 0 },
  { x: 112, y: -65, s: "💋", d: 0.08 },
  { x: -95, y: -125, s: "💍", d: 0.14 },
  { x: 96, y: -122, s: "💗", d: 0.18 },
  { x: -45, y: -145, s: "✨", d: 0.1 },
  { x: 48, y: -148, s: "❤️", d: 0.22 },
  { x: -130, y: -10, s: "🥹", d: 0.25 },
  { x: 130, y: -8, s: "👸", d: 0.16 },
  { x: 0, y: -158, s: "❤️‍🔥", d: 0.05 },
  { x: -72, y: 35, s: "💋", d: 0.28 },
  { x: 74, y: 32, s: "💗", d: 0.24 },
];

interface Props {
  cycle: number;
  phase: Phase;
}

/**
 * Interactive step-by-step filling heart: she taps loving symbols one by one,
 * watching the big heart fill with animated waves until it overflows and opens
 * a full love & future-marriage letter.
 */
export function HeartFillLetter({ cycle, phase }: Props) {
  const [filledIds, setFilledIds] = useState<string[]>([]);
  const isMidnight = phase === "midnight";

  // Reset cleanly only when phase or cycle shifts if desired, or keep unlocked letter synced
  useEffect(() => {
    setFilledIds([]);
  }, [cycle, phase]);

  const count = filledIds.length;
  const total = SYMBOL_STEPS.length;
  const pct = Math.round((count / total) * 100);
  const overflowed = count >= total;

  const letter = useMemo(() => composeOverflowMarriageLetter(cycle, phase), [cycle, phase]);
  const lastStep = count > 0 ? SYMBOL_STEPS.find((s) => s.id === filledIds[count - 1]) : null;

  const addSymbol = (id: string) => {
    if (filledIds.includes(id) || overflowed) return;
    const next = [...filledIds, id];
    setFilledIds(next);
    playSound(next.length >= total ? "bloom" : "soft");
  };

  const addNextFromHeart = () => {
    const nextStep = SYMBOL_STEPS.find((s) => !filledIds.includes(s.id));
    if (nextStep) addSymbol(nextStep.id);
  };

  // Liquid Y position inside heart SVG (heart spans y=28 to y=200)
  const liquidTopY = 202 - (count / total) * 180;

  return (
    <section
      className="surface relative overflow-hidden p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(120% 90% at 50% 0%, rgba(255, 85, 145, 0.24), transparent 65%), rgba(32, 8, 30, 0.9)"
          : "radial-gradient(120% 90% at 50% 0%, rgba(255, 165, 195, 0.38), transparent 65%), rgba(255, 243, 247, 0.95)",
        borderColor: isMidnight ? "rgba(255, 130, 175, 0.4)" : "rgba(230, 92, 135, 0.3)",
        color: isMidnight ? "#fff2f6" : "#3d152a",
      }}
      aria-labelledby="fill-heart-title"
    >
      <div className="text-center">
        <p className="chip mb-2" style={{ color: isMidnight ? "#ff9ec0" : "#b83260", background: isMidnight ? "rgba(255,107,152,0.18)" : "rgba(230,92,135,0.12)" }}>
          <Sparkles size={13} aria-hidden="true" /> Fill My Heart Step by Step
        </p>
        <h2 id="fill-heart-title" className="heading text-[1.75rem] sm:text-3xl">
          Pour Your Love Until My Heart Overflows
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm opacity-80">
          Tap each symbol below (or tap the big heart) one by one. When my heart fills 100% and overflows, a special letter opens just for you ❤️.
        </p>
      </div>

      {/* Big Animated Filling Heart */}
      <div className="relative my-6 flex flex-col items-center justify-center">
        {/* Overflow Burst Particles */}
        <AnimatePresence>
          {overflowed &&
            OVERFLOW_BURST.map((b, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 text-2xl sm:text-3xl"
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.3 }}
                animate={{
                  opacity: [0, 1, 1, 0],
                  x: b.x,
                  y: b.y,
                  scale: [0.4, 1.25, 1],
                }}
                transition={{
                  duration: 2.6,
                  delay: b.d,
                  repeat: Infinity,
                  repeatDelay: 0.9,
                  ease: "easeOut",
                }}
              >
                {b.s}
              </motion.span>
            ))}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={addNextFromHeart}
          disabled={overflowed}
          aria-label={overflowed ? "Heart is full and overflowing" : `Fill heart (${pct}% full). Tap to add next feeling.`}
          animate={overflowed ? { scale: [1, 1.08, 1.03, 1.09, 1] } : { scale: 1 }}
          transition={{ duration: 1.8, repeat: overflowed ? Infinity : 0, ease: "easeInOut" }}
          className="relative cursor-pointer focus-visible:outline-none disabled:cursor-default"
        >
          <svg
            viewBox="0 0 240 220"
            className="h-52 w-56 sm:h-60 sm:w-64"
            style={{
              filter: overflowed
                ? "drop-shadow(0 0 24px rgba(255, 70, 130, 0.85))"
                : "drop-shadow(0 12px 24px rgba(220, 60, 115, 0.32))",
            }}
          >
            <defs>
              <clipPath id="bigHeartClip">
                <path d="M120 200 C55 155 18 114 18 72 C18 39 44 16 74 16 C95 16 111 27 120 42 C129 27 145 16 166 16 C196 16 222 39 222 72 C222 114 185 155 120 200 Z" />
              </clipPath>
              <linearGradient id="heartLiquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#ff7aa8" />
                <stop offset="50%" stopColor="#f03875" />
                <stop offset="100%" stopColor="#b8144d" />
              </linearGradient>
            </defs>

            {/* Empty Glass Heart Interior */}
            <path
              d="M120 200 C55 155 18 114 18 72 C18 39 44 16 74 16 C95 16 111 27 120 42 C129 27 145 16 166 16 C196 16 222 39 222 72 C222 114 185 155 120 200 Z"
              fill={isMidnight ? "rgba(255, 110, 160, 0.1)" : "rgba(235, 95, 140, 0.1)"}
            />

            {/* Rising Liquid Wave clipped inside Heart */}
            <g clipPath="url(#bigHeartClip)">
              <motion.g initial={false} animate={{ y: liquidTopY }} transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}>
                <motion.path
                  d="M -40 10 Q -10 -4 20 10 T 80 10 T 140 10 T 200 10 T 260 10 T 320 10 L 320 240 L -40 240 Z"
                  fill="url(#heartLiquidGrad)"
                  animate={{ x: [0, -60, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.path
                  d="M -40 14 Q -5 2 30 14 T 100 14 T 170 14 T 240 14 T 310 14 L 310 240 L -40 240 Z"
                  fill="rgba(255, 175, 205, 0.35)"
                  animate={{ x: [-40, 0, -40] }}
                  transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.g>
            </g>

            {/* Crisp Heart Border */}
            <path
              d="M120 200 C55 155 18 114 18 72 C18 39 44 16 74 16 C95 16 111 27 120 42 C129 27 145 16 166 16 C196 16 222 39 222 72 C222 114 185 155 120 200 Z"
              fill="none"
              stroke={overflowed ? "#ff9ec2" : isMidnight ? "rgba(255,140,185,0.75)" : "rgba(220,60,115,0.65)"}
              strokeWidth={overflowed ? 4 : 2.8}
            />

            {/* Percentage + Collected Symbols Indicator */}
            <text
              x="120"
              y="108"
              textAnchor="middle"
              fill={count >= 4 ? "#ffffff" : isMidnight ? "#ffeef4" : "#611738"}
              fontSize="24"
              fontWeight="700"
              style={{ fontFamily: "Inter, sans-serif", textShadow: count >= 4 ? "0 2px 8px rgba(80,0,30,0.45)" : undefined }}
            >
              {overflowed ? "OVERFLOW! ❤️" : `${pct}%`}
            </text>
            <text
              x="120"
              y="132"
              textAnchor="middle"
              fill={count >= 4 ? "#fff4f8" : isMidnight ? "#f8c8da" : "#7d294d"}
              fontSize="12"
            >
              {count} of {total} feelings poured
            </text>
          </svg>
        </motion.button>

        {/* Live reaction line for the symbol just added */}
        <p className="mt-2 min-h-[1.5rem] text-center text-sm font-medium" aria-live="polite">
          {lastStep ? lastStep.reaction : "Tap your first symbol below to start filling my heart ❤️"}
        </p>

        {/* Collected symbols trail */}
        {count > 0 && (
          <div className="mt-2 flex flex-wrap justify-center gap-1.5 text-lg" aria-hidden="true">
            {filledIds.map((id) => {
              const s = SYMBOL_STEPS.find((x) => x.id === id);
              return (
                <motion.span key={id} initial={{ scale: 0, y: 8 }} animate={{ scale: 1, y: 0 }}>
                  {s?.symbol}
                </motion.span>
              );
            })}
          </div>
        )}
      </div>

      {/* Step-by-step Symbol Buttons (her inputs) */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {SYMBOL_STEPS.map((s) => {
          const used = filledIds.includes(s.id);
          return (
            <button
              key={s.id}
              type="button"
              disabled={used}
              onClick={() => addSymbol(s.id)}
              className="flex items-center justify-center gap-1.5 rounded-2xl px-3 py-2.5 text-xs font-medium transition-all hover:-translate-y-0.5 disabled:cursor-default disabled:opacity-55"
              style={{
                background: used
                  ? isMidnight
                    ? "rgba(255, 107, 152, 0.32)"
                    : "rgba(230, 92, 135, 0.22)"
                  : isMidnight
                    ? "rgba(255, 255, 255, 0.08)"
                    : "rgba(255, 255, 255, 0.85)",
                border: isMidnight ? "1px solid rgba(255, 140, 185, 0.32)" : "1px solid rgba(230, 92, 135, 0.25)",
                color: isMidnight ? "#fff2f6" : "#42162d",
              }}
            >
              <span className="text-base" aria-hidden="true">
                {s.symbol}
              </span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Overflow Reward: Big Love + Future Marriage Letter */}
      <AnimatePresence>
        {overflowed && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 rounded-3xl p-6 sm:p-8"
            style={{
              background: isMidnight
                ? "linear-gradient(160deg, rgba(64, 14, 52, 0.96), rgba(38, 9, 34, 0.96))"
                : "#fff7fa",
              border: isMidnight ? "1px solid rgba(255, 150, 195, 0.5)" : "1px solid rgba(230, 92, 135, 0.4)",
              color: isMidnight ? "#fff2f6" : "#3a1226",
              boxShadow: isMidnight
                ? "0 20px 60px -15px rgba(255, 80, 145, 0.45)"
                : "0 20px 50px -15px rgba(220, 70, 120, 0.28)",
            }}
          >
            <p className="mb-1 text-xs font-semibold uppercase tracking-widest opacity-75">
              My Heart Overflowed For You 💍❤️
            </p>
            <h3 className="heading mb-4 text-[1.8rem] leading-tight sm:text-3xl">
              {personalize(letter.title, personalization)}
            </h3>
            <div className="prose-letter heading text-[1.28rem] leading-[1.68]" style={{ fontWeight: 400 }}>
              {personalize(letter.body, personalization)
                .split(/\n{2,}/)
                .map((para, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 + i * 0.14, duration: 0.5 }}
                  >
                    {para}
                  </motion.p>
                ))}
            </div>
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                className="btn btn-ghost !min-h-[40px] !text-sm"
                style={{
                  borderColor: isMidnight ? "rgba(255, 165, 200, 0.35)" : "rgba(210, 80, 120, 0.3)",
                  color: isMidnight ? "#fff2f6" : "#4a1730",
                }}
                onClick={() => setFilledIds([])}
              >
                <RotateCcw size={15} aria-hidden="true" /> Pour into my heart again
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
