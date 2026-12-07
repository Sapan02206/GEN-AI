import { motion } from "framer-motion";
import { Moon, NotebookPen, Wind, Waves } from "lucide-react";
import { personalization } from "../config/personalization";
import { personalize } from "../logic/personalize";
import type { Phase } from "../logic/time";
import type { Route } from "../types";

interface Props {
  phase: Phase;
  cycle?: number;
  onNavigate: (route: Route, param?: string) => void;
}

const MIDNIGHT_COPIES = [
  {
    lead: "It’s past 12:00 night, My lovely Honeyy ❤️❤️. Nothing needs solving in the dark — my heart is right beside your pillow 💗.",
    small: "Close your eyes when ready, My Sweetudi 🥹. Even offline, I’m holding you gently until sunrise.",
  },
  {
    lead: "🌙 Midnight love note for My Queen 👸: thank you for staying through every fight, every pain, and making me feel truly understood ❤️.",
    small: "You’re safe, deeply cherished, and never alone under this midnight sky, My Sweet Heart 💋.",
  },
  {
    lead: "If midnight thoughts feel loud, My sweet sweet Honey 🥹💗, drop them right here and borrow my calm ❤️.",
    small: "Wait for morning light before judging anything — tonight belongs to soft rest and warm love, My Beautiful 😍.",
  },
];

const NIGHT_COPIES = [
  {
    lead: "The evening is winding down, My Sweetudi 💗. Start setting heavy thoughts aside — I’m right here with you ❤️.",
    small: "Whatever kept your mind busy today can wait calmly for morning light, My lovely Honeyy 🥹.",
  },
  {
    lead: "Soft night settling in for My Queen 👸❤️. Let your shoulders drop and breathe easily tonight 💗.",
    small: "Wait till 12:00 night for an extra-special midnight story and midnight love letters just for you 🌙.",
  },
];

const DAY_COPIES = [
  {
    lead: "Keep this corner close for late nights, My lovely Honeyy ❤️ — and come back at 12:00 night for special midnight love content 🌙.",
    small: "Whenever midnight arrives, this space turns into a softer, extra-special haven for My Sweetudi 💗.",
  },
  {
    lead: "Saved for quiet midnight hours, My Sweet Heart 🥹❤️ — with a special 12:00 night story & letters waiting after midnight 🌙.",
    small: "Even on sleepless nights when I’m offline, my love stays wide awake beside you, My Queen 👸💗.",
  },
];

/**
 * "For the nights when your mind won't stop." Lights up with special 12:00 midnight
 * love notes from 00:00–06:00, and rotates loving reminders every cycle.
 */
export function MidnightMode({ phase, cycle = 0, onNavigate }: Props) {
  const pool = phase === "midnight" ? MIDNIGHT_COPIES : phase === "night" ? NIGHT_COPIES : DAY_COPIES;
  const copy = pool[((cycle % pool.length) + pool.length) % pool.length];
  const deep = phase === "midnight";

  return (
    <section
      aria-labelledby="midnight-title"
      className="surface tint-midnight relative overflow-hidden p-6 sm:p-8"
      style={deep ? { boxShadow: "0 0 60px -10px rgba(160,130,230,0.45)" } : undefined}
    >
      <motion.div
        aria-hidden="true"
        className="absolute -right-6 -top-6 opacity-60"
        animate={{ y: [0, -6, 0], rotate: [0, 4, 0] }}
        transition={{ duration: deep ? 14 : 9, repeat: Infinity, ease: "easeInOut" }}
      >
        <Moon size={deep ? 120 : 96} strokeWidth={1.2} color="#cdb6f2" />
      </motion.div>

      <p className="chip mb-4">{deep ? "🌙 12:00 Midnight Special" : "For 12:00 midnight"}</p>
      <h2 id="midnight-title" className="heading mb-3 max-w-[16ch] text-[1.7rem] sm:max-w-none sm:text-3xl">
        {deep ? "Midnight hugs for My lovely Honeyy ❤️" : "For the nights when your mind won’t stop."}
      </h2>
      <p className="heading text-[1.25rem] leading-snug">{personalize(copy.lead, personalization)}</p>
      <p className="mt-2 max-w-prose text-[0.95rem] text-muted">{copy.small}</p>

      <ul className="mt-5 space-y-2 text-[0.95rem]">
        <li className="flex gap-2">
          <span aria-hidden="true">🌙</span> Dim the brightest light nearby, My Sweetudi.
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">🌙</span> Put your phone down once you’re done here.
        </li>
        <li className="flex gap-2">
          <span aria-hidden="true">🌙</span> Feel my hand in yours for three slow breaths ❤️.
        </li>
      </ul>

      <div className="mt-6 flex flex-wrap gap-2.5">
        <button type="button" className="btn" onClick={() => onNavigate("slow", "breathe")}>
          <Wind size={17} aria-hidden="true" /> Breathe slowly
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => onNavigate("slow", "ground")}>
          <Waves size={17} aria-hidden="true" /> Ground myself
        </button>
        <button type="button" className="btn btn-ghost" onClick={() => onNavigate("slow", "journal")}>
          <NotebookPen size={17} aria-hidden="true" /> Write it down
        </button>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted">
        If tonight feels like more than you can hold on your own, please reach out to someone you trust, or a local support
        line. You deserve company with this.
      </p>
    </section>
  );
}
