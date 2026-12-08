import { motion } from "framer-motion";
import { HeartPulse, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getLoveCounterSnapshot } from "../data/magicSurprises";
import type { Phase } from "../logic/time";

interface Props {
  baseNow: Date;
  cycle: number;
  phase: Phase;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Live ticking Days · Hours · Minutes · Seconds & Real-Time Heartbeats Counter:
 * Anchored to 22 Nov 2025, ticking smoothly every second alongside a live ~72 BPM
 * "heartbeats while you're here" ticker + 45-min / midnight rotating dedication.
 */
export function LoveHeartbeatCounter({ baseNow, cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const [secTick, setSecTick] = useState(0);
  const [sessionBeats, setSessionBeats] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => setSecTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const beatId = window.setInterval(() => setSessionBeats((b) => b + 1), 833); // ~72 bpm
    return () => window.clearInterval(beatId);
  }, []);

  const baseMs = baseNow.getTime();
  // Capture wall anchor once per baseMs change so simulated clocks advance smoothly without drift.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const syncWallMs = useMemo(() => Date.now(), [baseMs]);

  const liveNow = useMemo(() => {
    const elapsed = Math.max(0, Date.now() - syncWallMs);
    return new Date(baseMs + elapsed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseMs, syncWallMs, secTick]);

  const snap = getLoveCounterSnapshot(liveNow, cycle, phase);

  return (
    <section
      className="surface overflow-hidden p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(120% 90% at 50% 0%, rgba(255, 95, 155, 0.24), transparent 62%), rgba(28, 8, 30, 0.94)"
          : "radial-gradient(120% 90% at 50% 0%, rgba(255, 165, 200, 0.36), transparent 62%), rgba(255, 243, 247, 0.96)",
        borderColor: isMidnight ? "rgba(255, 135, 180, 0.36)" : "rgba(230, 92, 135, 0.3)",
        color: isMidnight ? "#fff2f6" : "#3d152a",
      }}
      aria-labelledby="love-ticker-title"
    >
      <div className="text-center">
        <p
          className="chip mb-2"
          style={{
            background: isMidnight ? "rgba(255, 110, 160, 0.18)" : "rgba(230, 92, 135, 0.12)",
            color: isMidnight ? "#ffb3d2" : "#b83260",
          }}
        >
          <Sparkles size={13} aria-hidden="true" /> Live Time Loving You · Fresh Note Every 45 Min
        </p>
        <h2 id="love-ticker-title" className="heading text-[1.85rem] sm:text-3xl">
          Every Second & Heartbeat Belonging To You 💓
        </h2>
      </div>

      {/* Live Ticking Days / Hours / Minutes / Seconds */}
      <div className="mt-5 grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Time elapsed since 22 Nov 2025">
        {[
          { label: "Days", val: snap.days },
          { label: "Hours", val: pad2(snap.hours) },
          { label: "Minutes", val: pad2(snap.minutes) },
          { label: "Seconds", val: pad2(snap.seconds) },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-2xl px-2 py-3 text-center"
            style={{
              background: isMidnight ? "rgba(255, 255, 255, 0.08)" : "rgba(255, 255, 255, 0.86)",
              border: isMidnight ? "1px solid rgba(255, 150, 190, 0.28)" : "1px solid rgba(230, 92, 135, 0.24)",
            }}
          >
            <span className="heading block text-2xl font-semibold tracking-tight sm:text-4xl">
              {item.val}
            </span>
            <span className="mt-1 block text-[0.65rem] font-medium uppercase tracking-wider opacity-75 sm:text-xs">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      {/* Live Pulsing Heartbeat Strip */}
      <div
        className="mt-4 flex flex-wrap items-center justify-center gap-3 rounded-2xl px-4 py-3 text-center"
        style={{
          background: isMidnight ? "rgba(255, 110, 160, 0.14)" : "rgba(230, 92, 135, 0.1)",
          border: isMidnight ? "1px solid rgba(255, 145, 190, 0.28)" : "1px solid rgba(230, 92, 135, 0.22)",
        }}
      >
        <motion.span
          animate={{ scale: [1, 1.24, 1] }}
          transition={{ duration: 0.833, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex text-rose-500"
          aria-hidden="true"
        >
          <HeartPulse size={20} />
        </motion.span>
        <span className="text-xs font-medium sm:text-sm">
          While reading this page: <strong>{sessionBeats.toLocaleString()}</strong> heartbeats yours · Total together:{" "}
          <strong>{snap.estimatedTotalHeartbeats.toLocaleString()}</strong> beats
        </span>
      </div>

      <div className="mt-4 text-center">
        <p className="heading text-[1.28rem] leading-snug">{snap.dedication}</p>
        <p className="mt-1.5 text-xs opacity-75">{snap.footer}</p>
      </div>
    </section>
  );
}
