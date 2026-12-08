import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles, X } from "lucide-react";
import { useEffect, useMemo } from "react";
import { getEmergencyHugDispatch } from "../data/magicSurprises";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";

interface Props {
  open: boolean;
  burstKey: number;
  cycle: number;
  phase: Phase;
  onHugAgain: () => void;
  onClose: () => void;
}

const FIREWORK_BURSTS = [
  { x: -155, y: -125, s: "💋", d: 0.02 },
  { x: 160, y: -118, s: "🫂", d: 0.06 },
  { x: -120, y: -185, s: "❤️", d: 0.1 },
  { x: 125, y: -178, s: "💗", d: 0.14 },
  { x: 0, y: -210, s: "❤️‍🔥", d: 0.04 },
  { x: -185, y: -28, s: "🥹", d: 0.18 },
  { x: 185, y: -24, s: "👸", d: 0.12 },
  { x: -135, y: 125, s: "💋", d: 0.2 },
  { x: 140, y: 122, s: "❤️", d: 0.16 },
  { x: -45, y: 165, s: "✨", d: 0.22 },
  { x: 50, y: 162, s: "🫂", d: 0.24 },
];

/**
 * Fullscreen "Emergency Hug & 1,000 Kisses" overlay:
 * Dims the entire viewport, fires miniature heart fireworks + raining hugs & kisses,
 * pulses haptic vibration like a tight squeeze, and shows a 45-min rotating love dispatch.
 */
export function EmergencyHugOverlay({ open, burstKey, cycle, phase, onHugAgain, onClose }: Props) {
  const dispatch = useMemo(() => getEmergencyHugDispatch(cycle + (burstKey % 5), phase), [cycle, burstKey, phase]);

  const fallingRain = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        leftPct: ((i * 37 + 9) % 94) + 3,
        delay: ((i * 7) % 14) * 0.09,
        dur: 2.3 + (i % 5) * 0.35,
        emoji: ["💋", "❤️", "🫂", "💗", "✨"][i % 5],
        size: 16 + (i % 3) * 6,
      })),
    [],
  );

  useEffect(() => {
    if (!open) return;
    playSound("bloom");
    pulseHaptic([95, 55, 130, 55, 95]);
  }, [open, burstKey]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="emergency-hug-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="hug-overlay-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{
            background: "radial-gradient(circle at 50% 45%, rgba(56, 10, 42, 0.92), rgba(10, 3, 16, 0.96))",
            backdropFilter: "blur(8px)",
          }}
          onClick={onClose}
        >
          {/* Fullscreen Raining Hugs & Kisses */}
          <div key={`rain-${burstKey}`} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {fallingRain.map((r, i) => (
              <motion.span
                key={i}
                initial={{ y: -30, opacity: 0, rotate: -15 }}
                animate={{
                  y: ["0vh", "105vh"],
                  opacity: [0, 1, 0.95, 0],
                  rotate: [0, i % 2 === 0 ? 18 : -18],
                }}
                transition={{ duration: r.dur, delay: r.delay, ease: "easeIn" }}
                className="absolute top-0"
                style={{ left: `${r.leftPct}%`, fontSize: r.size }}
              >
                {r.emoji}
              </motion.span>
            ))}
          </div>

          {/* Center Card + Radial Fireworks */}
          <motion.div
            key={`card-${burstKey}`}
            initial={{ scale: 0.84, opacity: 0, y: 18 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl p-6 text-center shadow-2xl sm:p-8"
            style={{
              background:
                "radial-gradient(120% 90% at 50% 0%, rgba(255, 110, 165, 0.34), transparent 60%), linear-gradient(160deg, rgba(46, 10, 36, 0.98), rgba(70, 14, 48, 0.96))",
              border: "1px solid rgba(255, 165, 200, 0.48)",
              color: "#fff4f8",
              boxShadow: "0 28px 80px -12px rgba(255, 80, 145, 0.65)",
            }}
          >
            {/* Expanding Halo */}
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.6, opacity: 0.9 }}
              animate={{ scale: 2.1, opacity: 0 }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-pink-300/70"
            />

            {/* Heart Fireworks Burst */}
            {FIREWORK_BURSTS.map((f, idx) => (
              <motion.span
                key={idx}
                aria-hidden="true"
                initial={{ x: 0, y: 0, scale: 0.3, opacity: 0 }}
                animate={{ x: f.x, y: f.y, scale: [0.4, 1.35, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.7, delay: f.d, ease: "easeOut" }}
                className="pointer-events-none absolute left-1/2 top-1/2 text-2xl sm:text-3xl"
              >
                {f.s}
              </motion.span>
            ))}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close emergency hug overlay"
              className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-pink-100 hover:bg-white/20"
            >
              <X size={16} aria-hidden="true" />
            </button>

            <p
              className="chip mb-3"
              style={{ background: "rgba(255, 120, 170, 0.22)", color: "#ffc2d9" }}
            >
              <Sparkles size={13} aria-hidden="true" /> {dispatch.badge}
            </p>

            <motion.div
              animate={{ scale: [1, 1.18, 1.04, 1.16, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto my-2 flex h-16 w-16 items-center justify-center rounded-full text-3xl shadow-lg"
              style={{
                background: "radial-gradient(circle at 35% 30%, #ffdce8, #e63e78)",
                boxShadow: "0 0 28px rgba(255, 100, 155, 0.7)",
              }}
              aria-hidden="true"
            >
              🫂
            </motion.div>

            <h2 id="hug-overlay-title" className="heading mt-2 text-[1.85rem] leading-tight sm:text-3xl">
              {dispatch.headline}
            </h2>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-pink-50/95">{dispatch.message}</p>
            <p className="mt-2 text-xs text-pink-200/80">{dispatch.subnote}</p>

            <div className="mt-6 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={onHugAgain}
                className="btn !min-h-[42px] !text-sm"
                style={{ background: "#ff70a6", color: "#2d081c" }}
              >
                <Heart size={15} fill="currentColor" aria-hidden="true" /> Squeeze Tighter (+1,000 Kisses)
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-ghost !min-h-[42px] !text-sm"
                style={{ borderColor: "rgba(255, 180, 210, 0.36)", color: "#fff4f8" }}
              >
                Hold close ❤️
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
