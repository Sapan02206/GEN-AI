import { AnimatePresence, motion } from "framer-motion";
import { Play, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getCatchKissesReward } from "../data/magicSurprises";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";

interface Props {
  cycle: number;
  phase: Phase;
}

interface FlyingKiss {
  id: number;
  leftPct: number;
  topPct: number;
  emoji: string;
}

const TARGET_GOAL = 10;
const ROUND_SECONDS = 12;
const KISS_EMOJIS = ["💋", "❤️", "💗", "💋", "🫂", "✨"];

/**
 * Interactive "Catch My Flying Kisses" 12-second playful mini-game:
 * Spawns floating kisses inside the starry arena; catching 10 unlocks a 45-min rotating reward note.
 */
export function CatchKissesGame({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const [status, setStatus] = useState<"idle" | "playing" | "won" | "ended">("idle");
  const [caught, setCaught] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [targets, setTargets] = useState<FlyingKiss[]>([]);
  const nextIdRef = useRef(1);
  const reward = useMemo(() => getCatchKissesReward(cycle, phase), [cycle, phase]);

  const spawnBatch = (count: number) => {
    const fresh: FlyingKiss[] = Array.from({ length: count }, () => {
      const id = nextIdRef.current++;
      return {
        id,
        leftPct: 10 + ((id * 29) % 78),
        topPct: 14 + ((id * 41) % 68),
        emoji: KISS_EMOJIS[id % KISS_EMOJIS.length],
      };
    });
    return fresh;
  };

  useEffect(() => {
    if (status !== "playing") return;

    const countdownId = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStatus((s) => (s === "playing" ? "ended" : s));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    const driftId = window.setInterval(() => {
      setTargets((prev) => (prev.length < 4 ? [...prev, ...spawnBatch(2)] : prev));
    }, 650);

    return () => {
      window.clearInterval(countdownId);
      window.clearInterval(driftId);
    };
  }, [status]);

  const startRound = () => {
    setCaught(0);
    setTimeLeft(ROUND_SECONDS);
    setTargets(spawnBatch(5));
    setStatus("playing");
    playSound("soft");
  };

  const catchKiss = (id: number) => {
    if (status !== "playing") return;
    playSound("soft");
    setTargets((prev) => [...prev.filter((k) => k.id !== id), ...spawnBatch(1)]);
    setCaught((prev) => {
      const next = prev + 1;
      if (next >= TARGET_GOAL) {
        setStatus("won");
        setTargets([]);
        playSound("bloom");
        pulseHaptic([70, 50, 120]);
      }
      return next;
    });
  };

  return (
    <section
      className="surface overflow-hidden p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(110% 85% at 50% 0%, rgba(255, 115, 175, 0.24), transparent 62%), rgba(36, 9, 32, 0.94)"
          : "radial-gradient(110% 85% at 50% 0%, rgba(255, 165, 200, 0.34), transparent 62%), rgba(255, 244, 248, 0.96)",
        borderColor: isMidnight ? "rgba(255, 145, 195, 0.36)" : "rgba(230, 92, 135, 0.3)",
        color: isMidnight ? "#fff2f6" : "#3d152a",
      }}
      aria-labelledby="catch-kisses-title"
    >
      <div className="text-center">
        <p
          className="chip mb-2"
          style={{
            background: isMidnight ? "rgba(255, 110, 160, 0.18)" : "rgba(230, 92, 135, 0.12)",
            color: isMidnight ? "#ffb3d2" : "#b83260",
          }}
        >
          <Sparkles size={13} aria-hidden="true" /> Quick 12-Second Mini-Game · Rotates Every 45 Min
        </p>
        <h2 id="catch-kisses-title" className="heading text-[1.85rem] sm:text-3xl">
          Catch 10 Flying Kisses From Me 💋✨
        </h2>
        <p className="mx-auto mt-1 text-xs opacity-80">
          Need an instant smile? Tap 10 floating kisses before the timer ends to claim your bonus kiss reward!
        </p>
      </div>

      {/* Starry Arena */}
      <div
        className="relative mt-5 h-60 overflow-hidden rounded-3xl p-4"
        style={{
          background: "radial-gradient(circle at 50% 35%, #32103c, #14061f)",
          border: "1px solid rgba(255, 165, 205, 0.34)",
          color: "#fff4f8",
        }}
      >
        <div className="relative z-10 flex items-center justify-between text-xs font-semibold text-pink-200">
          <span>Caught: {caught} / {TARGET_GOAL} 💋</span>
          <span>{status === "playing" ? `⏱️ ${timeLeft}s left` : `${ROUND_SECONDS}s round`}</span>
        </div>

        <AnimatePresence>
          {status === "idle" && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex h-44 flex-col items-center justify-center text-center"
            >
              <button
                type="button"
                onClick={startRound}
                className="btn !text-sm"
                style={{ background: "#ff70a6", color: "#2b081a" }}
              >
                <Play size={15} fill="currentColor" aria-hidden="true" /> Drop Kisses For Me 💋
              </button>
            </motion.div>
          )}

          {status === "playing" &&
            targets.map((t) => (
              <motion.button
                key={t.id}
                type="button"
                initial={{ scale: 0, opacity: 0 }}
                animate={{
                  scale: [0.95, 1.15, 0.95],
                  opacity: 1,
                  y: [0, -10, 6, 0],
                }}
                exit={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                onClick={() => catchKiss(t.id)}
                aria-label="Catch flying kiss"
                className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-2xl shadow-lg active:scale-125"
                style={{
                  left: `${t.leftPct}%`,
                  top: `${t.topPct}%`,
                  background: "rgba(255, 120, 175, 0.24)",
                  border: "1px solid rgba(255, 195, 220, 0.5)",
                }}
              >
                {t.emoji}
              </motion.button>
            ))}

          {(status === "won" || status === "ended") && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex h-44 flex-col items-center justify-center px-3 text-center"
            >
              {status === "won" ? (
                <>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-200">{reward.title}</p>
                  <p className="heading mt-1.5 text-[1.18rem] leading-snug text-white">{reward.message}</p>
                  <p className="mt-1.5 text-xs text-pink-200">{reward.bonus}</p>
                </>
              ) : (
                <>
                  <p className="heading text-[1.35rem] text-white">You caught {caught} kisses! 💋</p>
                  <p className="mt-1 text-xs text-pink-200">Even the ones you missed still landed softly on your cheek ❤️!</p>
                </>
              )}
              <button
                type="button"
                onClick={startRound}
                className="btn mt-3 !min-h-[38px] !text-xs"
                style={{ background: "rgba(255, 255, 255, 0.16)", color: "#ffffff" }}
              >
                <RotateCcw size={13} aria-hidden="true" /> Play Again
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
