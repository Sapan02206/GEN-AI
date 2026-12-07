import { AnimatePresence, motion } from "framer-motion";
import { HandHeart, Heart } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getHoldHandLines } from "../data/addonsLove";
import type { Phase } from "../logic/time";
import { playHeartbeatThump, pulseHaptic } from "../sound";

interface Props {
  cycle: number;
  phase: Phase;
}

/**
 * Interactive touch-sync hand-holding pad: press & hold anywhere on the glowing palm
 * to sync with gentle heartbeat vibration (on mobile), subtle lub-dub chime, and rotating comfort lines.
 */
export function HoldMyHand({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const lines = useMemo(() => getHoldHandLines(cycle, phase), [cycle, phase]);
  const [holding, setHolding] = useState(false);
  const [step, setStep] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!holding) {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      timerRef.current = null;
      return;
    }

    const beatOnce = () => {
      pulseHaptic([70, 90, 120]);
      playHeartbeatThump();
      setPulseKey((k) => k + 1);
      setStep((s) => (s + 1) % lines.length);
    };

    beatOnce();
    timerRef.current = window.setInterval(beatOnce, 2200);
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, [holding, lines.length]);

  useEffect(() => {
    setStep(0);
  }, [cycle, phase]);

  return (
    <section
      className="surface overflow-hidden p-6 text-center sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(110% 80% at 50% 0%, rgba(255, 105, 165, 0.22), transparent 62%), rgba(36, 9, 32, 0.9)"
          : "radial-gradient(110% 80% at 50% 0%, rgba(255, 165, 195, 0.34), transparent 62%), rgba(255, 244, 248, 0.94)",
        borderColor: isMidnight ? "rgba(255, 130, 175, 0.36)" : "rgba(230, 92, 135, 0.28)",
        color: isMidnight ? "#fff2f6" : "#3f162c",
      }}
      aria-label="Touch-sync Hold My Hand"
    >
      <p
        className="chip mb-2"
        style={{
          background: isMidnight ? "rgba(255, 107, 152, 0.2)" : "rgba(230, 92, 135, 0.12)",
          color: isMidnight ? "#ffa6c4" : "#b83260",
        }}
      >
        <HandHeart size={13} aria-hidden="true" /> Hold My Hand Sync
      </p>
      <h2 className="heading text-[1.75rem] leading-tight sm:text-3xl">
        Press & hold here to hold my hand 🫂
      </h2>
      <p className="mx-auto mt-1.5 max-w-md text-xs opacity-80">
        Place your thumb or cursor right on the circle and hold softly — feel every heartbeat ripple beside you.
      </p>

      <div className="my-6 flex justify-center">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <AnimatePresence>
            {holding && (
              <motion.span
                key={pulseKey}
                initial={{ scale: 0.75, opacity: 0.7 }}
                animate={{ scale: 1.65, opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 rounded-full border-2"
                style={{ borderColor: isMidnight ? "#ff8cb8" : "#e65c87" }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>

          <button
            type="button"
            onPointerDown={() => setHolding(true)}
            onPointerUp={() => setHolding(false)}
            onPointerLeave={() => setHolding(false)}
            onPointerCancel={() => setHolding(false)}
            onKeyDown={(e) => {
              if (e.key === " " || e.key === "Enter") setHolding(true);
            }}
            onKeyUp={() => setHolding(false)}
            aria-label="Hold my hand — press and hold"
            className="relative z-10 flex h-32 w-32 select-none flex-col items-center justify-center rounded-full shadow-lg transition-transform active:scale-95"
            style={{
              touchAction: "none",
              background: holding
                ? "radial-gradient(circle at 35% 30%, #fff0f5, #ff6d9f 58%, #ba2156 100%)"
                : isMidnight
                  ? "radial-gradient(circle at 35% 30%, rgba(255,150,190,0.42), rgba(155,35,85,0.78))"
                  : "radial-gradient(circle at 35% 30%, #ffe6ef, #f07ea5 75%, #c93e6d 100%)",
              color: "#fff8fb",
              boxShadow: holding
                ? "0 0 36px 8px rgba(255, 95, 150, 0.55)"
                : "0 10px 28px -8px rgba(205, 65, 115, 0.45)",
            }}
          >
            <Heart
              size={30}
              fill={holding ? "#ffffff" : "rgba(255,255,255,0.85)"}
              stroke="#ffffff"
              className={holding ? "scale-110 transition-transform" : ""}
              aria-hidden="true"
            />
            <span className="mt-1 text-xs font-semibold tracking-wide">
              {holding ? "Holding tight…" : "Hold my hand"}
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${step}-${holding ? "on" : "off"}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mx-auto max-w-lg rounded-2xl p-4"
          style={{
            background: isMidnight ? "rgba(255, 115, 165, 0.14)" : "rgba(230, 92, 135, 0.09)",
            border: isMidnight ? "1px solid rgba(255, 130, 175, 0.28)" : "1px solid rgba(230, 92, 135, 0.2)",
          }}
        >
          <p className="heading text-[1.28rem] leading-snug">{lines[step]}</p>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
