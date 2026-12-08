import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CRYSTAL_PROMPTS, getCrystalHeartAnswer } from "../data/magicSurprises";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";

interface Props {
  cycle: number;
  phase: Phase;
}

/**
 * Interactive "Ask My Crystal Heart" sphere for overthinking moments:
 * She picks a worry or asks her own question -> the velvet sphere swirls with mist ->
 * surfaces an unshakably loving answer rotating every 45 mins + midnight.
 */
export function CrystalHeartOracle({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const [question, setQuestion] = useState("");
  const [swirling, setSwirling] = useState(false);
  const [result, setResult] = useState<{ q: string; answer: string; guidance: string } | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const askCrystal = (idOrText: string, displayQuestion: string) => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setSwirling(true);
    playSound("soft");

    timerRef.current = window.setTimeout(() => {
      const res = getCrystalHeartAnswer(idOrText, cycle, phase);
      setResult({ q: displayQuestion, ...res });
      setSwirling(false);
      playSound("bloom");
      pulseHaptic([60]);
    }, 950);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = question.trim();
    if (!cleaned) return;
    setQuestion("");
    askCrystal(cleaned, cleaned);
  };

  return (
    <section
      className="surface overflow-hidden p-6 sm:p-8"
      style={{
        background:
          "radial-gradient(110% 85% at 50% 0%, rgba(165, 115, 255, 0.3), transparent 60%), linear-gradient(160deg, rgba(22, 10, 44, 0.96), rgba(44, 14, 52, 0.94))",
        borderColor: "rgba(195, 165, 255, 0.42)",
        color: "#f7f2ff",
      }}
      aria-labelledby="crystal-heart-title"
    >
      <div className="text-center">
        <p className="chip mb-2" style={{ background: "rgba(185, 145, 255, 0.2)", color: "#dfc9ff" }}>
          <Sparkles size={13} aria-hidden="true" /> Ask My Crystal Heart · Every 45 Min Fresh
        </p>
        <h2 id="crystal-heart-title" className="heading text-[1.85rem] sm:text-3xl">
          Whenever Your Mind Overthinks, Ask Here 🔮❤️
        </h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs text-purple-100/80">
          {isMidnight
            ? "12:00 Midnight Oracle — ask any quiet midnight doubt and watch the truth glow inside."
            : "Tap a worry below or type any overthinking thought — my heart always tells you the honest truth."}
        </p>
      </div>

      {/* Glowing Crystal Heart Orb */}
      <div className="my-6 flex justify-center">
        <motion.button
          type="button"
          onClick={() => askCrystal("miss", "What does his heart feel right now?")}
          aria-label="Tap the glowing crystal heart sphere"
          animate={
            swirling
              ? { scale: [1, 1.12, 0.96, 1.08, 1], rotate: [0, 8, -8, 4, 0] }
              : { scale: [1, 1.04, 1] }
          }
          transition={{ duration: swirling ? 0.9 : 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex h-44 w-44 cursor-pointer flex-col items-center justify-center rounded-full p-5 text-center focus-visible:outline-none sm:h-48 sm:w-48"
          style={{
            background:
              "radial-gradient(circle at 32% 28%, rgba(255, 235, 255, 0.9) 0%, rgba(200, 140, 255, 0.55) 28%, rgba(92, 32, 148, 0.88) 72%, rgba(28, 8, 52, 0.98) 100%)",
            boxShadow: swirling
              ? "0 0 54px rgba(215, 155, 255, 0.9), inset 0 0 28px rgba(255, 200, 255, 0.6)"
              : "0 0 36px rgba(175, 125, 255, 0.55), inset 0 0 22px rgba(255, 255, 255, 0.25)",
          }}
        >
          <span className="text-3xl sm:text-4xl" aria-hidden="true">
            {swirling ? "✨" : "🔮"}
          </span>
          <span className="mt-2 text-xs font-semibold uppercase tracking-wider text-purple-100">
            {swirling ? "Reading his heart…" : "Tap Crystal"}
          </span>
        </motion.button>
      </div>

      {/* Answer Reveal Box */}
      <AnimatePresence mode="wait">
        {result && (
          <motion.div
            key={result.answer}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-5 rounded-2xl p-4 text-center sm:p-5"
            style={{
              background: "rgba(255, 255, 255, 0.08)",
              border: "1px solid rgba(210, 175, 255, 0.35)",
            }}
            aria-live="polite"
          >
            <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-wider text-purple-200/80">
              “{result.q}”
            </p>
            <p className="heading text-[1.35rem] leading-snug text-white">{result.answer}</p>
            <p className="mt-2 text-xs text-purple-200/80">{result.guidance}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Worry Chips */}
      <div className="flex flex-wrap justify-center gap-2">
        {CRYSTAL_PROMPTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => askCrystal(p.id, p.label)}
            className="rounded-full px-3.5 py-1.5 text-xs font-medium transition-transform hover:-translate-y-0.5"
            style={{
              background: "rgba(195, 155, 255, 0.16)",
              border: "1px solid rgba(205, 175, 255, 0.32)",
              color: "#f2e6ff",
            }}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Custom Worry Question */}
      <form onSubmit={onSubmit} className="mx-auto mt-4 flex max-w-md gap-2">
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Or type your own worry for the crystal…"
          className="field flex-1 !border-purple-300/30 !bg-white/10 !text-white placeholder:text-purple-200/60"
          aria-label="Ask custom question to crystal heart"
        />
        <button
          type="submit"
          className="btn shrink-0 !min-h-[44px]"
          style={{ background: "#d4b3ff", color: "#210a3b" }}
        >
          Ask ✨
        </button>
      </form>
    </section>
  );
}
