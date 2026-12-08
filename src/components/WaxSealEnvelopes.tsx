import { AnimatePresence, motion } from "framer-motion";
import { Lock, MailOpen, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { getWaxSealEnvelopes } from "../data/magicSurprises";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";

interface Props {
  cycle: number;
  phase: Phase;
}

/**
 * Tactile Peelable Wax-Seal Envelopes:
 * Tapping a sealed envelope cracks its glowing ❤️ wax seal, opens the flap in 3D,
 * bursts sprinkles, and slides out a handwritten comfort letter rotating every 45 mins + midnight.
 */
export function WaxSealEnvelopes({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const envelopes = useMemo(() => getWaxSealEnvelopes(cycle, phase), [cycle, phase]);
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const crackSeal = (id: string) => {
    if (openedIds.includes(id)) return;
    setOpenedIds((prev) => [...prev, id]);
    playSound("bloom");
    pulseHaptic([70, 50, 95]);
  };

  const reseal = (id: string) => {
    setOpenedIds((prev) => prev.filter((x) => x !== id));
    playSound("soft");
  };

  return (
    <section
      className="surface space-y-5 p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(120% 90% at 50% 0%, rgba(190, 120, 255, 0.2), transparent 62%), rgba(30, 9, 34, 0.92)"
          : "radial-gradient(120% 90% at 50% 0%, rgba(255, 175, 200, 0.34), transparent 62%), rgba(255, 244, 248, 0.96)",
        borderColor: isMidnight ? "rgba(255, 145, 195, 0.36)" : "rgba(230, 92, 135, 0.28)",
        color: isMidnight ? "#fff2f6" : "#3d152a",
      }}
      aria-labelledby="wax-seals-heading"
    >
      <div className="text-center">
        <p
          className="chip mb-2"
          style={{
            background: isMidnight ? "rgba(255, 120, 175, 0.18)" : "rgba(230, 92, 135, 0.12)",
            color: isMidnight ? "#ffb3d2" : "#b83260",
          }}
        >
          <Sparkles size={13} aria-hidden="true" /> Peelable Wax-Seal Envelopes · Fresh Every 45 Min
        </p>
        <h2 id="wax-seals-heading" className="heading text-[1.85rem] sm:text-3xl">
          Crack A Wax Seal Whenever Your Heart Needs Me 💌
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs opacity-80">
          Tap the glowing heart wax medallion on any envelope to break the seal open and pull out a brand-new letter.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {envelopes.map((env) => {
          const isOpen = openedIds.includes(env.id);

          return (
            <div
              key={env.id}
              className="relative overflow-hidden rounded-3xl p-5 shadow-md"
              style={{
                background: env.envelopeTint,
                border: "1px solid rgba(255, 175, 205, 0.34)",
                color: "#fff4f8",
              }}
            >
              <AnimatePresence mode="wait">
                {!isOpen ? (
                  <motion.button
                    key="sealed"
                    type="button"
                    onClick={() => crackSeal(env.id)}
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.94, rotateX: 25 }}
                    transition={{ duration: 0.3 }}
                    className="group flex w-full cursor-pointer flex-col items-center py-4 text-center focus-visible:outline-none"
                    aria-label={`${env.sealLabel} — tap to break wax seal`}
                  >
                    {/* Envelope Flap V-Fold Decorative Line */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none mb-3 w-full border-t border-dashed border-pink-200/25 pt-2 text-[0.68rem] uppercase tracking-widest text-pink-200/75"
                    >
                      Sealed For {env.sealEmoji}
                    </div>

                    {/* Glowing Pressable Heart Wax Seal */}
                    <motion.span
                      whileHover={{ scale: 1.09, rotate: -4 }}
                      whileTap={{ scale: 0.92 }}
                      className="relative flex h-16 w-16 items-center justify-center rounded-full shadow-xl"
                      style={{
                        background: env.waxGradient,
                        boxShadow: "0 10px 26px rgba(0, 0, 0, 0.45), inset 0 2px 6px rgba(255, 255, 255, 0.35)",
                      }}
                    >
                      <span className="text-2xl drop-shadow" aria-hidden="true">
                        ❤️
                      </span>
                    </motion.span>

                    <h3 className="heading mt-3 text-[1.45rem] leading-tight text-white">{env.sealLabel}</h3>
                    <p className="mt-1 text-xs text-pink-200/80">{env.promptHint}</p>
                  </motion.button>
                ) : (
                  <motion.div
                    key="opened"
                    initial={{ opacity: 0, y: 20, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-3"
                  >
                    {/* Mini confetti sparkles inside newly unsealed envelope */}
                    <div className="flex items-center justify-between gap-2 border-b border-white/15 pb-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-pink-200">
                        <MailOpen size={14} aria-hidden="true" /> {env.sealLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => reseal(env.id)}
                        className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-[0.7rem] text-pink-100 hover:bg-white/20"
                      >
                        <Lock size={11} aria-hidden="true" /> Seal back
                      </button>
                    </div>

                    {/* Letter Card */}
                    <div
                      className="rounded-2xl p-4"
                      style={{
                        background: "rgba(255, 245, 248, 0.96)",
                        color: "#3d1428",
                      }}
                    >
                      <p className="mb-1 text-[0.68rem] font-semibold uppercase tracking-wider text-rose-700/80">
                        {env.letterHeading}
                      </p>
                      <div className="heading space-y-2.5 text-[1.18rem] leading-[1.58]">
                        {env.paragraphs.map((p, i) => (
                          <p key={i}>{p}</p>
                        ))}
                      </div>
                      <p className="mt-3 border-t border-rose-200 pt-2 text-xs font-medium text-rose-800">
                        {env.closingSign}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
