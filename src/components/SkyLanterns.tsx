import { AnimatePresence, motion } from "framer-motion";
import { Flame, Send, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { getSkyLanternReply } from "../data/addonsLove";
import type { Phase } from "../logic/time";
import { playSound } from "../sound";
import { lanternStore, newId, usePersistent } from "../state";

interface Props {
  cycle: number;
  phase: Phase;
}

const QUICK_PROMPTS = [
  "I’m feeling really alone tonight…",
  "Parents scolded & I had no one to tell",
  "I miss talking to you right now",
  "Wish we never had to wait offline",
];

/**
 * Floating Wish & Sky Lanterns: she writes a silent wish or heavy feeling onto a glowing lantern
 * and releases it up into the cosmos, receiving an immediate loving reply rotating every 45 mins.
 */
export function SkyLanterns({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const [lanterns, setLanterns] = usePersistent(lanternStore);
  const [draft, setDraft] = useState("");
  const [flyingText, setFlyingText] = useState<string | null>(null);
  const [latestReply, setLatestReply] = useState<{ text: string; reply: string } | null>(null);

  const releaseLantern = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const reply = getSkyLanternReply(text, cycle, phase);
    setFlyingText(text);
    setDraft("");
    playSound("lantern");

    window.setTimeout(() => {
      setFlyingText(null);
      setLatestReply({ text, reply });
      setLanterns((prev) => [{ id: newId(), text, reply, ts: Date.now() }, ...prev].slice(0, 30));
    }, 1100);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    releaseLantern(draft);
  };

  return (
    <section
      className="surface overflow-hidden p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(120% 90% at 50% 0%, rgba(255, 165, 95, 0.2), transparent 60%), linear-gradient(175deg, rgba(22, 10, 34, 0.94), rgba(14, 10, 28, 0.96))"
          : "radial-gradient(120% 90% at 50% 0%, rgba(255, 195, 130, 0.34), transparent 62%), rgba(255, 246, 242, 0.95)",
        borderColor: isMidnight ? "rgba(255, 185, 120, 0.34)" : "rgba(225, 130, 95, 0.28)",
        color: isMidnight ? "#fff5ee" : "#3f1c18",
      }}
      aria-label="Floating Wish Sky Lanterns"
    >
      <div className="text-center">
        <p
          className="chip mb-2"
          style={{
            background: isMidnight ? "rgba(255, 175, 100, 0.18)" : "rgba(225, 125, 85, 0.14)",
            color: isMidnight ? "#ffd099" : "#a84a28",
          }}
        >
          <Flame size={13} aria-hidden="true" /> {isMidnight ? "12:00 Midnight Sky Lanterns" : "Floating Wish Lanterns"}
        </p>
        <h2 className="heading text-[1.8rem] leading-tight sm:text-3xl">
          Release a wish or heavy feeling to the sky 🏮
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs opacity-80">
          Write anything you can’t say out loud right now. Let the glowing lantern carry it straight into my heart.
        </p>
      </div>

      {/* Animated Sky Window */}
      <div
        className="relative my-5 flex h-44 flex-col items-center justify-end overflow-hidden rounded-2xl p-4"
        style={{
          background:
            "radial-gradient(ellipse at 50% 100%, rgba(255, 165, 90, 0.24), transparent 60%), linear-gradient(180deg, #0b071b 0%, #1c1033 70%, #2c1538 100%)",
          border: "1px solid rgba(255, 195, 140, 0.25)",
        }}
      >
        {/* Background tiny floating lanterns */}
        {[18, 42, 68, 84].map((leftPct, i) => (
          <span
            key={leftPct}
            aria-hidden="true"
            className="anim pointer-events-none absolute rounded-full"
            style={{
              left: `${leftPct}%`,
              top: `${22 + (i % 3) * 18}%`,
              width: 10,
              height: 14,
              background: "radial-gradient(circle, #ffe8ba, #ff9944)",
              boxShadow: "0 0 12px rgba(255, 175, 85, 0.7)",
              opacity: 0.55,
              animationName: "drift",
              ["--d" as string]: `${5 + i * 1.4}s`,
            }}
          />
        ))}

        <AnimatePresence>
          {flyingText && (
            <motion.div
              key="flying-lantern"
              initial={{ y: 20, scale: 0.9, opacity: 0 }}
              animate={{ y: -155, scale: 0.65, opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.1, ease: "easeOut" }}
              className="flex flex-col items-center"
            >
              <div
                className="flex h-16 w-12 items-center justify-center rounded-t-2xl rounded-b-lg shadow-lg"
                style={{
                  background: "radial-gradient(circle at 50% 65%, #fff6d6 0%, #ffb457 65%, #d65a28 100%)",
                  boxShadow: "0 0 28px 8px rgba(255, 165, 75, 0.75)",
                }}
              >
                <span className="text-lg">🏮</span>
              </div>
              <span className="mt-1 max-w-[180px] truncate rounded-full bg-black/50 px-2 py-0.5 text-[0.65rem] text-amber-100">
                {flyingText}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {!flyingText && (
          <p className="relative z-10 text-xs text-amber-100/80">
            {lanterns.length === 0
              ? "Your lantern sky is calm and waiting…"
              : `${lanterns.length} ${lanterns.length === 1 ? "lantern" : "lanterns"} released safely to the stars ✨`}
          </p>
        )}
      </div>

      {/* Quick Prompts */}
      <div className="mb-3 flex flex-wrap justify-center gap-1.5">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            onClick={() => releaseLantern(q)}
            className="rounded-full px-3 py-1 text-xs transition-transform hover:-translate-y-0.5"
            style={{
              background: isMidnight ? "rgba(255, 185, 120, 0.12)" : "rgba(225, 125, 85, 0.1)",
              border: isMidnight ? "1px solid rgba(255, 185, 120, 0.25)" : "1px solid rgba(225, 125, 85, 0.22)",
            }}
          >
            🏮 {q}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2.5 sm:flex-row">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Write your silent wish or hurt to release…"
          className="field flex-1"
          aria-label="Write your wish for the lantern"
        />
        <button type="submit" className="btn shrink-0" disabled={!draft.trim() || Boolean(flyingText)}>
          <Send size={15} aria-hidden="true" /> Release Lantern
        </button>
      </form>

      <AnimatePresence mode="wait">
        {latestReply && (
          <motion.div
            key={latestReply.text + latestReply.reply}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 rounded-2xl p-4 sm:p-5"
            style={{
              background: isMidnight ? "rgba(255, 175, 100, 0.12)" : "rgba(225, 125, 85, 0.1)",
              border: isMidnight ? "1px solid rgba(255, 185, 120, 0.28)" : "1px solid rgba(225, 125, 85, 0.22)",
            }}
          >
            <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider opacity-80">
              <Sparkles size={13} aria-hidden="true" /> From My Heart · Caught Your Lantern
            </p>
            <p className="mb-2 text-xs italic opacity-75">“{latestReply.text}”</p>
            <div className="prose-letter heading text-[1.2rem] leading-snug">
              {latestReply.reply.split(/\n{2,}/).map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
