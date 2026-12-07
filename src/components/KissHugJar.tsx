import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { getKissJarMilestone, getKissJarReaction } from "../data/addonsLove";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";
import { kissJarStore, usePersistent } from "../state";

interface Props {
  cycle: number;
  phase: Phase;
}

/**
 * Glass "Kiss & Hug Jar": tracks every kiss & tight hug she drops inside cleanly in localStorage,
 * fills a translucent keepsake jar visually, and shows 45-min rotating love reactions + milestones.
 */
export function KissHugJar({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const [jar, setJar] = usePersistent(kissJarStore);
  const [reaction, setReaction] = useState<string | null>(null);
  const [floating, setFloating] = useState<{ id: number; icon: string } | null>(null);

  const total = jar.kisses + jar.hugs;
  const milestone = useMemo(() => getKissJarMilestone(total), [total]);

  const fillItems = useMemo(() => {
    const shown = Math.min(28, total);
    return Array.from({ length: shown }, (_, i) => (i % 2 === 0 ? "💋" : "🫂"));
  }, [total]);

  const dropItem = (kind: "kiss" | "hug") => {
    const nextTotal = total + 1;
    setJar((prev) => ({
      kisses: prev.kisses + (kind === "kiss" ? 1 : 0),
      hugs: prev.hugs + (kind === "hug" ? 1 : 0),
      midnightVisits: prev.midnightVisits + (isMidnight ? 1 : 0),
    }));
    setFloating({ id: Date.now(), icon: kind === "kiss" ? "💋" : "🫂" });
    setReaction(getKissJarReaction(kind, nextTotal, cycle, phase));
    playSound("kiss");
    pulseHaptic([55, 65, 85]);
  };

  return (
    <section
      className={`surface p-6 text-center sm:p-8 ${isMidnight ? "tint-midnight" : "tint-blush"}`}
      aria-label="Our Kiss and Hug Jar"
    >
      <p className="chip mb-2">
        <Heart size={13} fill="currentColor" aria-hidden="true" /> Kiss & Hug Keepsake Jar
      </p>
      <h2 className="heading text-[1.8rem] leading-tight">Fill our forever jar with kisses & hugs 💋🫂</h2>
      <p className="mx-auto mt-1 max-w-md text-xs text-muted">
        Every kiss or tight hug you drop here stays saved inside your jar with a fresh loving reply every 45 minutes.
      </p>

      {/* Glass Jar Visual */}
      <div className="my-5 flex justify-center">
        <div className="relative flex flex-col items-center">
          <div
            className="h-3.5 w-24 rounded-t-lg border"
            style={{
              background: "linear-gradient(90deg, rgba(255,215,230,0.45), rgba(255,255,255,0.65), rgba(255,215,230,0.45))",
              borderColor: "var(--surface-border)",
            }}
            aria-hidden="true"
          />
          <div
            className="relative flex min-h-[150px] w-44 flex-wrap-reverse content-start items-end justify-center gap-1 overflow-hidden rounded-b-[2.2rem] rounded-t-xl border p-3"
            style={{
              background: isMidnight ? "rgba(255, 165, 205, 0.08)" : "rgba(255, 255, 255, 0.42)",
              borderColor: "var(--surface-border)",
              boxShadow: "inset 0 0 24px rgba(255, 160, 200, 0.22)",
            }}
          >
            <AnimatePresence>
              {floating && (
                <motion.span
                  key={floating.id}
                  initial={{ y: -60, opacity: 1, scale: 1.4 }}
                  animate={{ y: 12, opacity: 0.9, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="pointer-events-none absolute top-3 text-xl"
                >
                  {floating.icon}
                </motion.span>
              )}
            </AnimatePresence>

            {fillItems.length === 0 ? (
              <p className="my-auto text-xs text-muted">Tap below to drop our first kiss or hug…</p>
            ) : (
              fillItems.map((icon, idx) => (
                <span key={idx} className="text-base leading-none" aria-hidden="true">
                  {icon}
                </span>
              ))
            )}
          </div>
        </div>
      </div>

      <p className="text-xs font-medium text-muted">
        {jar.kisses} kisses 💋 · {jar.hugs} tight hugs 🫂 saved in your jar
      </p>

      {milestone && (
        <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accentsoft px-3 py-1 text-xs font-medium text-accent">
          <Sparkles size={13} aria-hidden="true" /> {milestone}
        </p>
      )}

      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn" onClick={() => dropItem("kiss")}>
          Send a kiss 💋
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => dropItem("hug")}>
          Take a tight hug 🫂
        </button>
      </div>

      <AnimatePresence mode="wait">
        {reaction && (
          <motion.div
            key={reaction}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mx-auto mt-4 max-w-lg rounded-2xl p-4"
            style={{
              background: "var(--accent-soft)",
              border: "1px solid var(--surface-border)",
            }}
          >
            <p className="heading text-[1.2rem] leading-snug">{reaction}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
