import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Gift, Heart, HeartHandshake, Moon, Sparkles, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CooldownIndicator } from "../components/CooldownIndicator";
import { ExperienceCard } from "../components/ExperienceCard";
import { MidnightMode } from "../components/MidnightMode";
import { MoodBridge } from "../components/MoodBridge";
import { TimeGreeting } from "../components/TimeGreeting";
import { personalization } from "../config/personalization";
import { getStoryForMoment } from "../config/story";
import { getHeartUniverseForMoment } from "../data/heartUniverse";
import { composeHomeTagline } from "../data/loveEngine";
import { getPocketRemindersForCycle } from "../data/pocketReminders";
import { getSurprisesForCycle } from "../data/surprises";
import type { useExperience } from "../hooks";
import { dayKeys, type Phase } from "../logic/time";
import { personalize } from "../logic/personalize";
import { playSound } from "../sound";
import type { Route } from "../types";

interface Props {
  exp: ReturnType<typeof useExperience>;
  phase: Phase;
  onNavigate: (route: Route, param?: string) => void;
}

const HOME_TAGLINES: string[] = [
  "Even when I’m offline or away, My lovely Honeyy ❤️, my heart stays right beside you here 💗.",
  "Every 45 minutes brings a fresh piece of my love for My Sweetudi 🥹 — you’re never alone.",
  "For My Queen 👸❤️: the loyal girl who understood everything and made my life truly special 😍.",
  "Whenever my phone goes quiet, My Sweet Heart 💗, open this space and feel me holding your hand 🥰.",
  "Made just for My Beautiful 😍 — so you always feel how deeply you’re cherished, online or offline 💋.",
  "Thank you for staying through fights, hurt, and every moment, My sweet sweet Honey ❤️❤️🥹.",
];

const MIDNIGHT_HOME_TAGLINES: string[] = [
  "🌙 It’s 12:00 night, My lovely Honeyy ❤️ — special midnight love notes, letters, and a midnight story are open just for you 💗.",
  "🌙 12:00 Midnight Special for My Queen 👸🥹: even while the world sleeps, my heart stays wide awake beside you ❤️.",
  "🌙 Under this 12:00 night sky, My Sweetudi 💗 — rest easy knowing you are loved endlessly till sunrise 💋🥰.",
];

function pickRandom<T>(items: T[], avoid?: T): T {
  if (items.length <= 1) return items[0];
  let x = items[Math.floor(Math.random() * items.length)];
  while (x === avoid) x = items[Math.floor(Math.random() * items.length)];
  return x;
}

export function HomePage({ exp, phase, onNavigate }: Props) {
  const [reminder, setReminder] = useState<string | null>(null);
  const [surprise, setSurprise] = useState<{ label: string; text: string } | null>(null);

  const cycleReminders = useMemo(() => getPocketRemindersForCycle(exp.cycle, phase), [exp.cycle, phase]);
  const cycleSurprises = useMemo(() => getSurprisesForCycle(exp.cycle, phase), [exp.cycle, phase]);
  const currentStory = useMemo(() => getStoryForMoment({ cycle: exp.cycle, phase }), [exp.cycle, phase]);
  const heartUniverse = useMemo(() => getHeartUniverseForMoment(exp.cycle, phase), [exp.cycle, phase]);

  useEffect(() => {
    setReminder(null);
    setSurprise(null);
  }, [exp.cycle, phase]);

  const keys = dayKeys(exp.now);
  const today = personalization.specialDates.filter((d) => d.date === keys.monthDay || d.date === keys.full);
  const welcome = personalization.personalWelcome.trim();

  const isMidnight = phase === "midnight";
  const taglinePool = isMidnight ? MIDNIGHT_HOME_TAGLINES : HOME_TAGLINES;
  const activeTagline =
    exp.cycle >= 0 && exp.cycle < taglinePool.length
      ? taglinePool[exp.cycle]
      : composeHomeTagline(exp.cycle, phase);

  const giveReminder = () => {
    setReminder((r) => pickRandom(cycleReminders, r ?? undefined));
    playSound("reveal");
  };

  const giveSurprise = () => {
    const kinds = [
      { label: "A compliment", list: cycleSurprises.compliments },
      { label: "Something silly", list: cycleSurprises.funnyMessages },
      { label: "A reason to smile", list: cycleSurprises.smileReasons },
    ];
    const k = pickRandom(kinds);
    setSurprise({ label: k.label, text: pickRandom(k.list) });
    playSound("reveal");
  };

  return (
    <div className="space-y-6">
      <section className="px-1 pt-2 text-center">
        <TimeGreeting now={exp.now} variant="hero" cycle={exp.cycle} />
        <p className="mx-auto mt-3 max-w-md text-[0.98rem] text-muted">{activeTagline}</p>
        <p className="mx-auto mt-1 max-w-md text-xs text-muted">
          {isMidnight
            ? "🌙 12:00 Midnight Special active · every section has special midnight love for you."
            : "Fresh love notes, letters, stories, and surprises arrive every 45 minutes."}
        </p>
      </section>

      {isMidnight && (
        <section
          className="surface tint-midnight p-5 text-center sm:p-6"
          style={{ boxShadow: "0 0 40px -12px rgba(160,130,230,0.4)" }}
          aria-label="12:00 Midnight Special"
        >
          <p className="chip mb-2">
            <Moon size={13} aria-hidden="true" /> 12:00 Night Love Special
          </p>
          <p className="heading text-[1.35rem] leading-snug">
            It’s midnight, My lovely Honeyy ❤️❤️. I left a special midnight story, special midnight letters, and extra-warm surprises waiting just for tonight 🥹💗.
          </p>
        </section>
      )}

      {welcome && (
        <section className="surface tint-blush p-5 text-center sm:p-6" aria-label="A note for you">
          <p className="heading whitespace-pre-line text-[1.35rem] leading-snug">{personalize(welcome, personalization)}</p>
        </section>
      )}

      {today.map((d) => (
        <section key={d.label + d.date} className="surface tint-dusk p-5 sm:p-6" aria-label={d.label}>
          <p className="chip mb-2">
            <Gift size={14} aria-hidden="true" /> {d.label}
          </p>
          <p className="heading text-[1.4rem] leading-snug">{personalize(d.message, personalization)}</p>
        </section>
      ))}

      <button
        type="button"
        onClick={() => onNavigate("story")}
        className="surface tint-dusk relative block w-full overflow-hidden p-6 text-left transition-transform hover:-translate-y-0.5"
      >
        <span className="chip mb-2">
          {currentStory.isMidnightSpecial ? (
            <>
              <Moon size={13} aria-hidden="true" /> 12:00 Night Special Story
            </>
          ) : (
            <>
              <Star size={13} aria-hidden="true" /> Story for this moment
            </>
          )}
        </span>
        <span className="heading block text-[1.7rem] leading-tight">
          {personalize(currentStory.story.intro.title, personalization)}
        </span>
        <span className="mt-1 block text-sm text-muted">
          {currentStory.isMidnightSpecial
            ? "A special 12:00 night love story with its own midnight theme. Tap to read slowly."
            : "A fresh lovely story with a new theme and chapters every 45 minutes."}
        </span>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          {currentStory.story.intro.button} <ArrowRight size={15} aria-hidden="true" />
        </span>
      </button>

      <button
        type="button"
        onClick={() => onNavigate("heart")}
        className="surface relative block w-full overflow-hidden p-6 text-left transition-transform hover:-translate-y-0.5"
        style={{
          background: isMidnight
            ? "radial-gradient(120% 90% at 100% 0%, rgba(255, 100, 155, 0.28), transparent 65%), rgba(42, 11, 36, 0.88)"
            : "radial-gradient(120% 90% at 100% 0%, rgba(255, 165, 195, 0.42), transparent 65%), rgba(255, 242, 246, 0.94)",
          borderColor: isMidnight ? "rgba(255, 130, 175, 0.4)" : "rgba(230, 92, 135, 0.3)",
          color: isMidnight ? "#fff2f6" : "#42162d",
        }}
      >
        <span className="chip mb-2" style={{ color: isMidnight ? "#ff9ec0" : "#b83260", background: isMidnight ? "rgba(255,107,152,0.18)" : "rgba(230,92,135,0.12)" }}>
          <Heart size={13} fill="currentColor" aria-hidden="true" /> {heartUniverse.intro.badge}
        </span>
        <span className="heading block text-[1.7rem] leading-tight">
          {heartUniverse.intro.title}
        </span>
        <span className="mt-1 block text-sm opacity-80">
          {isMidnight
            ? "Special 12:00 night heart theme & 19 midnight universes — including Silent Prayers, Soft Confession, Baby Side, Cozy Care, My Eyes, Only Mine, 2 Feb Birthday & 22 Nov MY HEART."
            : "Step inside my heart — 19 universes (including Silent Prayers, Soft Confession, Baby Side, Cozy Care, My Eyes, Only Mine, 2 Feb Birthday & 22 Nov MY HEART) and fresh surprises every 45 minutes."}
        </span>
        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium" style={{ color: isMidnight ? "#ff9ec0" : "#b83260" }}>
          Enter My Heart <ArrowRight size={15} aria-hidden="true" />
        </span>
      </button>

      <MoodBridge cycle={exp.cycle} phase={phase} onNavigate={onNavigate} />

      <ExperienceCard experience={exp.experience} shownAt={exp.state.shownAt} isNew={exp.isNew} onNavigate={onNavigate} />

      <CooldownIndicator now={exp.now} shownAt={exp.state.shownAt} nextAt={exp.nextAt} ready={exp.ready} onReveal={exp.reveal} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        <button type="button" className="btn" onClick={giveReminder}>
          <HeartHandshake size={18} aria-hidden="true" /> I need a little reminder.
        </button>
        <button type="button" className="btn btn-ghost" onClick={giveSurprise}>
          <Sparkles size={18} aria-hidden="true" /> Surprise me.
        </button>
      </div>

      <div aria-live="polite" className="space-y-3">
        <AnimatePresence mode="wait">
          {reminder && (
            <motion.div key={reminder} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="surface p-5 text-center">
              <p className="chip mb-2">A little reminder</p>
              <p className="heading text-[1.5rem] leading-snug">{reminder}</p>
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence mode="wait">
          {surprise && (
            <motion.div key={surprise.text} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="surface tint-blush p-5 text-center">
              <p className="chip mb-2">{surprise.label}</p>
              <p className="heading text-[1.5rem] leading-snug">{surprise.text}</p>
              <button type="button" className="btn btn-ghost mt-4 !min-h-[40px] !text-sm" onClick={() => onNavigate("surprises")}>
                More surprises
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <MidnightMode phase={phase} cycle={exp.cycle} onNavigate={onNavigate} />

      <div className="grid gap-3 sm:grid-cols-2">
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("slow")}>
          <span className="heading block text-[1.2rem]">Let’s slow those thoughts down</span>
          <span className="text-xs text-muted">Breathing, grounding, a worry sorter.</span>
        </button>
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("letters")}>
          <span className="heading block text-[1.2rem]">Open when…</span>
          <span className="text-xs text-muted">
            {isMidnight ? "🌙 Special 12:00 midnight letters." : "Fresh loving letters every 45 minutes."}
          </span>
        </button>
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("surprises")}>
          <span className="heading block text-[1.2rem]">Little surprises</span>
          <span className="text-xs text-muted">
            {isMidnight ? "🌙 Midnight hugs, flowers, and jar notes." : "Compliments, hugs, flowers, rotating every 45 min."}
          </span>
        </button>
        <button type="button" className="surface p-4 text-left" onClick={() => onNavigate("keepsakes")}>
          <span className="heading block text-[1.2rem]">Keepsakes</span>
          <span className="text-xs text-muted">Your notes, wishes and privacy.</span>
        </button>
      </div>
    </div>
  );
}
