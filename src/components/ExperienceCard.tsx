import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Feather } from "lucide-react";
import { personalization } from "../config/personalization";
import { categoryLabels } from "../data/experiences";
import { personalize } from "../logic/personalize";
import { clockLabel } from "../logic/time";
import type { Experience, Route } from "../types";

interface Props {
  experience: Experience;
  shownAt: number;
  isNew: boolean;
  onNavigate: (route: Route, param?: string) => void;
}

/** The current note. It stays exactly the same until the cooldown ends. */
export function ExperienceCard({ experience, shownAt, isNew, onNavigate }: Props) {
  const p = (s: string) => personalize(s, personalization);
  const { action } = experience;

  return (
    <AnimatePresence mode="wait">
      <motion.article
        key={experience.id}
        aria-labelledby="exp-title"
        initial={{ opacity: 0, y: 22, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -14, scale: 0.98 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`surface tint-${experience.style} relative overflow-hidden p-6 sm:p-9`}
      >
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <span className="chip">{categoryLabels[experience.category]}</span>
          <span className="text-xs text-muted">
            {isNew ? "Just arrived · " : "Arrived at "}
            {clockLabel(shownAt)}
          </span>
        </div>

        <h2 id="exp-title" className="heading mb-3 text-[1.65rem] sm:text-3xl">
          {p(experience.title)}
        </h2>

        <p className="heading text-[1.4rem] leading-[1.55] sm:text-[1.65rem]" style={{ fontWeight: 400 }}>
          {p(experience.message)}
        </p>

        {action && (
          <div className="mt-6 rounded-2xl border border-edge bg-accentsoft p-4">
            <p className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-accent">
              <Feather size={14} aria-hidden="true" />
              {action.route ? "If you’d like" : action.label}
            </p>
            {action.text && <p className="text-[0.98rem] leading-relaxed">{p(action.text)}</p>}
            {action.route && (
              <button
                type="button"
                className="btn mt-1"
                onClick={() => onNavigate(action.route as Route, action.letterId)}
              >
                {action.label}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </motion.article>
    </AnimatePresence>
  );
}
