import { AnimatePresence, motion } from "framer-motion";
import { Cake, CalendarClock, Lock, PartyPopper, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getBirthdayUniverseState } from "../data/birthdayUniverse";
import { playSound, pulseHaptic } from "../sound";

interface Props {
  baseNow: Date;
  onBack: () => void;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Dedicated Feb 2 Birthday Universe panel inside My Heart:
 * - On normal days: displays live Days / Hours / Minutes / Seconds timeline & unlock note.
 * - On Feb 2 (00:00:00 – 23:59:59 local): opens with a bespoke Birthday Welcome Animation,
 *   that year's unique rotating Birthday Theme, and the full big Birthday Love Letter.
 */
export function BirthdayUniverseView({ baseNow, onBack }: Props) {
  const [tick, setTick] = useState(0);
  const [celebrationBurst, setCelebrationBurst] = useState(1);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const baseMs = baseNow.getTime();
  // Capture wall time when `baseMs` changes so elapsed time never double-counts.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const syncWallMs = useMemo(() => Date.now(), [baseMs]);

  // Advances live per second from `baseNow` so both real clocks and `?at=` preview clocks tick smoothly.
  const liveNow = useMemo(() => {
    const elapsed = Math.max(0, Date.now() - syncWallMs);
    return new Date(baseMs + elapsed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseMs, syncWallMs, tick]);

  const state = getBirthdayUniverseState(liveNow);
  const { edition, countdown, isUnlocked } = state;
  const { theme } = edition;

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, i) => ({
        leftPct: ((i * 37 + 11) % 92) + 4,
        delay: ((i * 7) % 14) * 0.08,
        dur: 2.4 + (i % 5) * 0.35,
        size: i % 3 === 0 ? 11 : 7,
        color: theme.confettiColors[i % theme.confettiColors.length],
        isHeart: i % 4 === 0,
      })),
    [theme.confettiColors],
  );

  // Remaining open window countdown while unlocked on Feb 2
  const closeRemaining = useMemo(() => {
    if (!state.closesAt) return null;
    const sec = Math.max(0, Math.floor((state.closesAt.getTime() - liveNow.getTime()) / 1000));
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    return `${pad2(hrs)}h : ${pad2(mins)}m : ${pad2(secs)}s`;
  }, [state.closesAt, liveNow]);

  const triggerCelebration = () => {
    setCelebrationBurst((b) => b + 1);
    playSound("bloom");
    pulseHaptic([70, 60, 120]);
  };

  useEffect(() => {
    if (isUnlocked) {
      playSound("bloom");
    }
  }, [isUnlocked]);

  if (!isUnlocked) {
    return (
      <motion.article
        key="birthday-locked"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="surface relative overflow-hidden space-y-6 p-6 sm:p-8"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, rgba(255, 195, 125, 0.2), transparent 62%), linear-gradient(165deg, rgba(24, 10, 36, 0.95), rgba(44, 14, 46, 0.94))",
          borderColor: "rgba(255, 200, 135, 0.36)",
          color: "#fff4ee",
        }}
      >
        <button
          type="button"
          className="btn btn-ghost !min-h-[40px] !text-sm"
          style={{ borderColor: "rgba(255, 200, 150, 0.3)", color: "#fff4ee" }}
          onClick={onBack}
        >
          ← All universes inside my heart
        </button>

        <div className="text-center">
          <p
            className="chip mb-3"
            style={{ background: "rgba(255, 200, 135, 0.16)", color: "#ffd9a3" }}
          >
            <Lock size={13} aria-hidden="true" /> 2 Feb {state.targetYear} · Special Birthday Universe
          </p>
          <div className="mb-3 flex justify-center">
            <span
              className="anim inline-flex h-16 w-16 items-center justify-center rounded-full text-3xl shadow-lg"
              style={{
                background: "radial-gradient(circle at 35% 30%, #ffe6b8, #d97a4a)",
                boxShadow: "0 0 28px rgba(255, 185, 105, 0.55)",
                animationName: "heartbeat",
                ["--d" as string]: "2.4s",
              }}
              aria-hidden="true"
            >
              🎂
            </span>
          </div>
          <h2 className="heading text-[1.9rem] leading-tight sm:text-3xl">{state.lockedTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed opacity-85">{state.unlockScheduleNote}</p>
        </div>

        {/* Live Countdown Grid */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="Birthday unlock countdown timer">
          {[
            { label: "Days", val: countdown.days },
            { label: "Hours", val: pad2(countdown.hours) },
            { label: "Minutes", val: pad2(countdown.minutes) },
            { label: "Seconds", val: pad2(countdown.seconds) },
          ].map((box) => (
            <div
              key={box.label}
              className="rounded-2xl px-2 py-3.5 text-center"
              style={{
                background: "rgba(255, 205, 145, 0.1)",
                border: "1px solid rgba(255, 205, 145, 0.28)",
              }}
            >
              <span className="heading block text-2xl font-semibold tracking-tight text-amber-200 sm:text-4xl">
                {box.val}
              </span>
              <span className="mt-1 block text-[0.65rem] font-medium uppercase tracking-wider opacity-75 sm:text-xs">
                {box.label}
              </span>
            </div>
          ))}
        </div>

        {/* Yearly Unlock Timeline Bar */}
        <div
          className="rounded-2xl p-4"
          style={{
            background: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 205, 145, 0.22)",
          }}
        >
          <div className="mb-2 flex items-center justify-between text-xs opacity-85">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CalendarClock size={14} aria-hidden="true" /> Yearly Birthday Timeline
            </span>
            <span className="font-semibold text-amber-200">{countdown.progressPct}% closer</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${Math.min(100, Math.max(4, countdown.progressPct))}%`,
                background: "linear-gradient(90deg, #ff85b3, #ffd280)",
              }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[0.68rem] opacity-75">
            <span>2 Feb {state.targetYear - 1}</span>
            <span>🔓 Opens 1 Feb Night 12:00 → 2 Feb {state.targetYear}</span>
          </div>
        </div>

        <div
          className="rounded-2xl p-4 text-center sm:p-5"
          style={{
            background: "rgba(255, 130, 175, 0.1)",
            border: "1px solid rgba(255, 165, 200, 0.24)",
          }}
        >
          <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">
            A quick waiting note for My Queen 👸
          </p>
          <p className="heading text-[1.22rem] leading-relaxed">{state.lockedMessage}</p>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      key={`birthday-unlocked-${edition.year}`}
      initial={{ opacity: 0, scale: 0.97, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.55 }}
      className="surface relative overflow-hidden space-y-6 p-6 sm:p-8"
      style={{
        background: theme.background,
        borderColor: theme.borderColor,
        color: theme.textColor,
        boxShadow: theme.glowShadow,
      }}
    >
      {/* Animated Birthday Welcome Confetti Rain */}
      <AnimatePresence mode="wait">
        <div key={celebrationBurst} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {confettiPieces.map((c, idx) => (
            <motion.span
              key={idx}
              initial={{ y: -24, opacity: 0, rotate: 0 }}
              animate={{
                y: [0, 320, 620],
                opacity: [0, 1, 0.9, 0],
                rotate: [0, 140, 320],
                x: [0, idx % 2 === 0 ? 18 : -18, 0],
              }}
              transition={{ duration: c.dur, delay: c.delay, ease: "easeOut" }}
              className="absolute top-0"
              style={{
                left: `${c.leftPct}%`,
                color: c.color,
                fontSize: c.isHeart ? 13 : undefined,
              }}
            >
              {c.isHeart ? (
                "💖"
              ) : (
                <span
                  className="block rounded-sm"
                  style={{ width: c.size, height: c.size * 0.55, background: c.color }}
                />
              )}
            </motion.span>
          ))}
        </div>
      </AnimatePresence>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          className="btn btn-ghost !min-h-[40px] !text-sm"
          style={{ borderColor: theme.borderColor, color: theme.textColor }}
          onClick={onBack}
        >
          ← All universes inside my heart
        </button>

        {closeRemaining && (
          <span
            className="chip"
            style={{ background: theme.accentBg, color: theme.accentColor }}
          >
            🎂 Open today · locks in {closeRemaining}
          </span>
        )}
      </div>

      {/* Birthday Welcome Animation Banner */}
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.15, type: "spring", stiffness: 160 }}
        className="relative z-10 rounded-3xl p-5 text-center sm:p-6"
        style={{
          background: theme.accentBg,
          border: `1px solid ${theme.borderColor}`,
        }}
      >
        <p className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest" style={{ color: theme.accentColor }}>
          <PartyPopper size={14} aria-hidden="true" /> {edition.welcomeBadge}
        </p>

        <motion.div
          animate={{ scale: [1, 1.09, 1], rotate: [0, -3, 3, 0] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          className="my-2 text-4xl sm:text-5xl"
          aria-hidden="true"
        >
          {theme.celebrationIcon}
        </motion.div>

        <h2 className="heading text-[2.1rem] leading-tight sm:text-4xl">{edition.welcomeHeadline}</h2>
        <p className="mt-1.5 text-xs opacity-85">{edition.welcomeSubline}</p>
        <p className="mx-auto mt-3 max-w-md text-sm opacity-95">{edition.cakeWish}</p>

        <button
          type="button"
          onClick={triggerCelebration}
          className="btn mt-4 !min-h-[40px] !text-sm"
          style={{ background: theme.accentColor, color: "#2a0b1d" }}
        >
          <Sparkles size={14} aria-hidden="true" /> Replay Birthday Magic
        </button>
      </motion.div>

      {/* Big Birthday Love Letter in His Affectionate Pattern */}
      <div className="relative z-10 space-y-4">
        <div className="flex items-center gap-2.5">
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full"
            style={{ background: theme.accentBg, color: theme.accentColor }}
            aria-hidden="true"
          >
            <Cake size={20} />
          </span>
          <div>
            <p className="text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">
              2 Feb {edition.year} Birthday Love Letter
            </p>
            <h3 className="heading text-[1.6rem] leading-tight sm:text-2xl">{edition.letterTitle}</h3>
          </div>
        </div>

        <div className="prose-letter heading text-[1.34rem] leading-[1.68]" style={{ fontWeight: 400 }}>
          {edition.letterParagraphs.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
        </div>

        <div
          className="rounded-2xl p-4 text-center"
          style={{
            background: theme.accentBg,
            border: `1px solid ${theme.borderColor}`,
          }}
        >
          <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">Birthday Blessing</p>
          <p className="heading text-[1.28rem] leading-snug">{edition.affirmation}</p>
        </div>
      </div>
    </motion.article>
  );
}
