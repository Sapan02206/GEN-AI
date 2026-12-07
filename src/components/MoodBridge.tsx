import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, HeartHandshake } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getMoodBridgeFlows, type MoodId } from "../data/addonsLove";
import type { Phase } from "../logic/time";
import { playSound } from "../sound";
import type { Route } from "../types";

interface Props {
  cycle: number;
  phase: Phase;
  onNavigate: (route: Route) => void;
}

/**
 * Interactive 5-mood emotional comfort bridge ("Feeling alone", "After a fight / hurt",
 * "Missing you", "Overthinking", "Can't sleep") that updates every 45-minute cycle.
 */
export function MoodBridge({ cycle, phase, onNavigate }: Props) {
  const flows = useMemo(() => getMoodBridgeFlows(cycle, phase), [cycle, phase]);
  const [selectedId, setSelectedId] = useState<MoodId | null>(null);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    setStepIdx(0);
  }, [cycle, phase]);

  const active = flows.find((f) => f.id === selectedId) ?? null;

  const chooseMood = (id: MoodId) => {
    setSelectedId((prev) => (prev === id ? null : id));
    setStepIdx(0);
    playSound("soft");
  };

  const nextStep = () => {
    if (!active) return;
    if (stepIdx < active.steps.length - 1) {
      setStepIdx((s) => s + 1);
      playSound("reveal");
    }
  };

  return (
    <section
      className={`surface p-5 sm:p-6 ${phase === "midnight" ? "tint-midnight" : "tint-blush"}`}
      aria-label="How is your heart right now?"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="chip">
          <HeartHandshake size={13} aria-hidden="true" /> How is your heart right now?
        </p>
        {active && (
          <button
            type="button"
            className="text-xs font-medium text-accent underline-offset-2 hover:underline"
            onClick={() => setSelectedId(null)}
          >
            Close
          </button>
        )}
      </div>

      <p className="text-sm text-muted">
        Tap whatever you’re feeling this second — fresh comfort from my heart every 45 minutes:
      </p>

      <div className="mt-3 flex flex-wrap gap-2">
        {flows.map((f) => {
          const isOn = selectedId === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => chooseMood(f.id)}
              aria-pressed={isOn}
              className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium transition-transform hover:-translate-y-0.5 sm:text-sm"
              style={{
                background: isOn ? "var(--btn-bg)" : "var(--accent-soft)",
                color: isOn ? "var(--btn-fg)" : "var(--fg)",
                border: "1px solid var(--surface-border)",
              }}
            >
              <span aria-hidden="true">{f.emoji}</span>
              <span>{f.label}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {active && (
          <motion.div
            key={`${active.id}-${cycle}-${phase}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className="mt-4 rounded-2xl p-4 sm:p-5"
            style={{
              background: "var(--accent-soft)",
              border: "1px solid var(--surface-border)",
            }}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              {active.emoji} {active.headline}
            </p>

            <div className="mt-3 space-y-2.5">
              {active.steps.slice(0, stepIdx + 1).map((st, idx) => (
                <motion.div
                  key={st.tag}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-xl bg-white/5 p-3"
                  style={{ border: "1px solid var(--surface-border)" }}
                >
                  <p className="mb-1 flex items-center gap-1.5 text-[0.7rem] font-semibold uppercase tracking-wider text-muted">
                    <CheckCircle2 size={12} aria-hidden="true" /> {st.tag}
                    {idx === stepIdx && idx < active.steps.length - 1 ? " · tap next below" : ""}
                  </p>
                  <p className="heading text-[1.18rem] leading-snug">{st.text}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {stepIdx < active.steps.length - 1 ? (
                <button type="button" className="btn !min-h-[42px] !text-sm" onClick={nextStep}>
                  Next comforting step <ArrowRight size={15} aria-hidden="true" />
                </button>
              ) : (
                <button type="button" className="btn !min-h-[42px] !text-sm" onClick={() => onNavigate(active.actionRoute)}>
                  {active.actionLabel} <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
