import { AnimatePresence, motion } from "framer-motion";
import { CalendarClock, Heart, Lock, RotateCcw, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { getAnniversaryUniverseState } from "../data/anniversaryUniverse";
import { playSound, pulseHaptic } from "../sound";

interface Props {
  baseNow: Date;
  onBack: () => void;
}

const HEART_SVG_PATH =
  "M130 218 C58 168 18 122 18 76 C18 40 47 16 80 16 C103 16 120 29 130 46 C140 29 157 16 180 16 C213 16 242 40 242 76 C242 122 202 168 130 218 Z";

const POUR_DROPS = [0, 0.28, 0.56, 0.84, 1.12];

const OVERFLOW_HEARTS = [
  { x: -125, y: -90, s: "❤️", d: 0 },
  { x: 128, y: -85, s: "💍", d: 0.06 },
  { x: -102, y: -150, s: "💋", d: 0.12 },
  { x: 105, y: -146, s: "💗", d: 0.16 },
  { x: -46, y: -172, s: "✨", d: 0.08 },
  { x: 50, y: -175, s: "🥹", d: 0.2 },
  { x: -152, y: -18, s: "👸", d: 0.22 },
  { x: 152, y: -16, s: "❤️", d: 0.14 },
  { x: 0, y: -188, s: "❤️‍🔥", d: 0.04 },
  { x: -78, y: 28, s: "💋", d: 0.24 },
  { x: 82, y: 26, s: "💗", d: 0.28 },
];

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function pourStatusText(pct: number, ordinalYear: string): string {
  if (pct < 28) return "Pouring pure love straight into MY HEART ❤️…";
  if (pct < 62) return "Filling up with our loyalty, memories & hugs 🥹💗…";
  if (pct < 99) return "Rising right to the top — get ready, My Queen 👸✨…";
  return `OVERFLOWING WITH LOVE! Happy ${ordinalYear} Anniversary 💍❤️!!`;
}

/**
 * Dedicated 22 November Anniversary Universe opened from the central MY HEART sphere:
 * - On normal days: displays live Days / Hours / Minutes / Seconds timeline & unlock note.
 * - On 22 Nov (21 Nov 12:00 AM -> 22 Nov 12:00 AM next night):
 *   Automatically pours liquid love into a big beating SVG heart from 0% to 100%,
 *   overflows with celebratory hearts & confetti, and unfolds that year's unique
 *   Anniversary Theme and Big Love Letter.
 */
export function AnniversaryUniverseView({ baseNow, onBack }: Props) {
  const [tick, setTick] = useState(0);
  const [pourRun, setPourRun] = useState(1);
  const [pourSkipped, setPourSkipped] = useState(false);
  const [fillPct, setFillPct] = useState(0);
  const [hasOverflowed, setHasOverflowed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, []);

  const baseMs = baseNow.getTime();
  // Capture wall time when `baseMs` changes so elapsed time never double-counts.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const syncWallMs = useMemo(() => Date.now(), [baseMs]);

  const liveNow = useMemo(() => {
    const elapsed = Math.max(0, Date.now() - syncWallMs);
    return new Date(baseMs + elapsed);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [baseMs, syncWallMs, tick]);

  const state = getAnniversaryUniverseState(liveNow);
  const { edition, countdown, isUnlocked } = state;
  const { theme } = edition;

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        leftPct: ((i * 37 + 13) % 92) + 4,
        delay: ((i * 5) % 12) * 0.06,
        dur: 2.5 + (i % 5) * 0.35,
        size: i % 3 === 0 ? 11 : 7,
        color: theme.confettiColors[i % theme.confettiColors.length],
        isHeart: i % 3 === 0,
      })),
    [theme.confettiColors],
  );

  // Automatic Heart-Pour animation when unlocked on 22 Nov
  useEffect(() => {
    if (!isUnlocked) {
      setFillPct(0);
      setHasOverflowed(false);
      return;
    }
    if (pourSkipped) {
      setFillPct(100);
      setHasOverflowed(true);
      return;
    }

    setFillPct(0);
    setHasOverflowed(false);
    playSound("soft");

    const durationMs = 2800;
    const stepMs = 45;
    const startAt = Date.now();
    let completed = false;

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - startAt;
      const linear = Math.min(1, elapsed / durationMs);
      // Smooth ease-in-out progress curve
      const eased = linear < 0.5 ? 2 * linear * linear : 1 - Math.pow(-2 * linear + 2, 2) / 2;
      const pct = Math.min(100, eased * 100);
      setFillPct(pct);

      if (linear >= 1 && !completed) {
        completed = true;
        window.clearInterval(timer);
        setFillPct(100);
        setHasOverflowed(true);
        playSound("bloom");
        pulseHaptic([70, 50, 130]);
      }
    }, stepMs);

    return () => window.clearInterval(timer);
  }, [isUnlocked, pourRun, pourSkipped, edition.year]);

  const closeRemaining = useMemo(() => {
    if (!state.closesAt) return null;
    const sec = Math.max(0, Math.floor((state.closesAt.getTime() - liveNow.getTime()) / 1000));
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    return `${pad2(hrs)}h : ${pad2(mins)}m : ${pad2(secs)}s`;
  }, [state.closesAt, liveNow]);

  const replayPour = () => {
    setPourSkipped(false);
    setPourRun((r) => r + 1);
  };

  const revealImmediately = () => {
    setPourSkipped(true);
    setFillPct(100);
    setHasOverflowed(true);
    playSound("bloom");
    pulseHaptic([70, 50, 130]);
  };

  if (!isUnlocked) {
    return (
      <motion.article
        key="anniversary-locked"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="surface relative overflow-hidden space-y-6 p-6 sm:p-8"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 0%, rgba(255, 115, 165, 0.24), transparent 62%), linear-gradient(165deg, rgba(30, 8, 32, 0.96), rgba(54, 12, 44, 0.94))",
          borderColor: "rgba(255, 150, 185, 0.38)",
          color: "#fff3f7",
        }}
      >
        <button
          type="button"
          className="btn btn-ghost !min-h-[40px] !text-sm"
          style={{ borderColor: "rgba(255, 165, 195, 0.32)", color: "#fff3f7" }}
          onClick={onBack}
        >
          ← All universes inside my heart
        </button>

        <div className="text-center">
          <p
            className="chip mb-3"
            style={{ background: "rgba(255, 120, 165, 0.18)", color: "#ffb8d2" }}
          >
            <Lock size={13} aria-hidden="true" /> 22 Nov {state.targetYear} · Our {state.ordinalYear} Year
          </p>
          <div className="mb-3 flex justify-center">
            <span
              className="anim inline-flex h-16 w-16 items-center justify-center rounded-full shadow-lg"
              style={{
                background:
                  "radial-gradient(circle at 34% 30%, #fff2f6 0%, #ff8cb4 36%, #df336e 78%, #850d39 100%)",
                boxShadow: "0 0 30px rgba(255, 105, 160, 0.65)",
                animationName: "heartbeat",
                ["--d" as string]: "2.2s",
              }}
              aria-hidden="true"
            >
              <Heart size={28} fill="#fff7fa" stroke="#fff7fa" />
            </span>
          </div>
          <h2 className="heading text-[1.9rem] leading-tight sm:text-3xl">{state.lockedTitle}</h2>
          <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed opacity-85">{state.unlockScheduleNote}</p>
        </div>

        {/* Live Countdown Grid */}
        <div className="grid grid-cols-4 gap-2.5 sm:gap-3" aria-label="22 Nov unlock countdown timer">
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
                background: "rgba(255, 130, 175, 0.11)",
                border: "1px solid rgba(255, 150, 190, 0.28)",
              }}
            >
              <span className="heading block text-2xl font-semibold tracking-tight text-pink-200 sm:text-4xl">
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
            border: "1px solid rgba(255, 150, 190, 0.24)",
          }}
        >
          <div className="mb-2 flex items-center justify-between text-xs opacity-85">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <CalendarClock size={14} aria-hidden="true" /> Yearly 22 Nov Timeline
            </span>
            <span className="font-semibold text-pink-200">{countdown.progressPct}% closer</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${Math.min(100, Math.max(4, countdown.progressPct))}%`,
                background: "linear-gradient(90deg, #ff70a6, #ffc785)",
              }}
            />
          </div>
          <div className="mt-2 flex justify-between text-[0.68rem] opacity-75">
            <span>22 Nov {state.targetYear - 1}</span>
            <span>🔓 Opens 21 Nov Night 12:00 → 22 Nov {state.targetYear}</span>
          </div>
        </div>

        <div
          className="rounded-2xl p-4 text-center sm:p-5"
          style={{
            background: "rgba(255, 115, 165, 0.11)",
            border: "1px solid rgba(255, 150, 190, 0.26)",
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

  // Liquid Y inside SVG: SVG heart interior runs roughly y = 16 (top) to y = 218 (bottom)
  const liquidTopY = 218 - (fillPct / 100) * 206;
  const roundedPct = Math.round(fillPct);

  return (
    <motion.article
      key={`anniversary-unlocked-${edition.year}`}
      initial={{ opacity: 0, scale: 0.97, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="surface relative overflow-hidden space-y-6 p-6 sm:p-8"
      style={{
        background: theme.background,
        borderColor: theme.borderColor,
        color: theme.textColor,
        boxShadow: theme.glowShadow,
      }}
    >
      {/* Overflowing Celebration Confetti & Hearts Rain (triggers once heart hits 100%) */}
      <AnimatePresence>
        {hasOverflowed && (
          <div
            key={`confetti-${pourRun}`}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-hidden"
          >
            {confettiPieces.map((c, idx) => (
              <motion.span
                key={idx}
                initial={{ y: -20, opacity: 0, rotate: 0 }}
                animate={{
                  y: [0, 340, 680],
                  opacity: [0, 1, 0.9, 0],
                  rotate: [0, 150, 310],
                  x: [0, idx % 2 === 0 ? 18 : -18, 0],
                }}
                transition={{ duration: c.dur, delay: c.delay, ease: "easeOut" }}
                className="absolute top-0"
                style={{
                  left: `${c.leftPct}%`,
                  color: c.color,
                  fontSize: c.isHeart ? 14 : undefined,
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
        )}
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
            {theme.emblem} Open today · locks in {closeRemaining}
          </span>
        )}
      </div>

      {/* Automatic Heart-Pour & Overflow Centerpiece */}
      <div
        className="relative z-10 rounded-3xl p-5 text-center sm:p-7"
        style={{
          background: theme.accentBg,
          border: `1px solid ${theme.borderColor}`,
        }}
      >
        <p
          className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest"
          style={{ color: theme.accentColor }}
        >
          <Sparkles size={14} aria-hidden="true" /> {edition.welcomeBadge}
        </p>

        {/* Pouring Stream + Big Animated Liquid Heart */}
        <div className="relative mx-auto my-2 flex flex-col items-center justify-center pt-5">
          {/* Glowing Pour Stream falling into the top cleft while filling (< 100%) */}
          {!hasOverflowed && (
            <div aria-hidden="true" className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2">
              <motion.div
                initial={{ opacity: 0.4, scaleY: 0.8 }}
                animate={{ opacity: [0.65, 1, 0.7], scaleY: [0.92, 1.05, 0.94] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto h-16 w-2 rounded-full"
                style={{
                  background: `linear-gradient(180deg, ${theme.accentColor}, ${theme.liquidGradient[0]}, ${theme.liquidGradient[1]})`,
                  boxShadow: `0 0 18px ${theme.liquidGradient[0]}`,
                }}
              />
              {POUR_DROPS.map((delay, i) => (
                <motion.span
                  key={i}
                  initial={{ y: -8, opacity: 0, scale: 0.6 }}
                  animate={{ y: [0, 56], opacity: [0, 1, 0], scale: [0.7, 1.05, 0.6] }}
                  transition={{ duration: 0.95, delay, repeat: Infinity, ease: "easeIn" }}
                  className="absolute top-0 left-1/2 -ml-1.5 text-xs"
                >
                  ❤️
                </motion.span>
              ))}
            </div>
          )}

          {/* Overflowing Heart Explosion Halo + Bursting Hearts */}
          <AnimatePresence>
            {hasOverflowed && (
              <>
                <motion.span
                  key={`halo-${pourRun}`}
                  aria-hidden="true"
                  initial={{ scale: 0.65, opacity: 0.9 }}
                  animate={{ scale: 1.9, opacity: 0 }}
                  transition={{ duration: 1.15, ease: "easeOut" }}
                  className="pointer-events-none absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    border: `2px solid ${theme.accentColor}`,
                    boxShadow: `0 0 40px ${theme.liquidGradient[0]}`,
                  }}
                />
                {OVERFLOW_HEARTS.map((b, i) => (
                  <motion.span
                    key={`${pourRun}-burst-${i}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 top-1/2 text-2xl sm:text-3xl"
                    initial={{ opacity: 0, x: 0, y: 0, scale: 0.25 }}
                    animate={{
                      opacity: [0, 1, 1, 0],
                      x: b.x,
                      y: b.y,
                      scale: [0.35, 1.3, 1],
                    }}
                    transition={{
                      duration: 2.6,
                      delay: b.d,
                      repeat: Infinity,
                      repeatDelay: 1.1,
                      ease: "easeOut",
                    }}
                  >
                    {b.s}
                  </motion.span>
                ))}
              </>
            )}
          </AnimatePresence>

          {/* Big Animated Heart SVG */}
          <motion.div
            animate={
              hasOverflowed
                ? { scale: [1, 1.09, 1.02, 1.08, 1] }
                : { scale: [1, 1.02, 1] }
            }
            transition={{ duration: hasOverflowed ? 1.8 : 1.1, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <svg
              viewBox="0 0 260 240"
              className="h-52 w-56 sm:h-64 sm:w-72"
              style={{
                filter: hasOverflowed
                  ? `drop-shadow(0 0 28px ${theme.liquidGradient[0]})`
                  : `drop-shadow(0 12px 26px ${theme.liquidGradient[1]})`,
              }}
              role="img"
              aria-label={
                hasOverflowed
                  ? `Heart poured 100% and overflowing for our ${edition.ordinalYear} anniversary`
                  : `Pouring love into MY HEART: ${roundedPct}% full`
              }
            >
              <defs>
                <clipPath id="anniBigHeartClip">
                  <path d={HEART_SVG_PATH} />
                </clipPath>
                <linearGradient id="anniHeartLiquidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={theme.liquidGradient[0]} />
                  <stop offset="100%" stopColor={theme.liquidGradient[1]} />
                </linearGradient>
              </defs>

              {/* Translucent Vessel Interior */}
              <path d={HEART_SVG_PATH} fill="rgba(255, 255, 255, 0.08)" />

              {/* Rising Liquid Wave Clipped Inside Heart */}
              <g clipPath="url(#anniBigHeartClip)">
                <g transform={`translate(0, ${liquidTopY})`}>
                  <motion.path
                    d="M -40 10 Q -5 -5 30 10 T 100 10 T 170 10 T 240 10 T 310 10 T 380 10 L 380 260 L -40 260 Z"
                    fill="url(#anniHeartLiquidGrad)"
                    animate={{ x: [0, -70, 0] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.path
                    d="M -40 14 Q 0 1 40 14 T 120 14 T 200 14 T 280 14 T 360 14 L 360 260 L -40 260 Z"
                    fill="rgba(255, 255, 255, 0.25)"
                    animate={{ x: [-55, 0, -55] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                </g>
              </g>

              {/* Glowing Heart Outline */}
              <path
                d={HEART_SVG_PATH}
                fill="none"
                stroke={hasOverflowed ? theme.accentColor : theme.liquidGradient[0]}
                strokeWidth={hasOverflowed ? 4.2 : 3}
              />

              {/* Inside Heart Text */}
              <text
                x="130"
                y="114"
                textAnchor="middle"
                fill="#ffffff"
                fontSize={hasOverflowed ? "21" : "28"}
                fontWeight="700"
                style={{
                  fontFamily: "Inter, sans-serif",
                  textShadow: "0 2px 10px rgba(35, 0, 18, 0.65)",
                }}
              >
                {hasOverflowed ? `${edition.ordinalYear} YEAR ❤️` : `${roundedPct}%`}
              </text>
              <text
                x="130"
                y="140"
                textAnchor="middle"
                fill="rgba(255, 245, 250, 0.94)"
                fontSize="12"
                fontWeight="600"
                style={{ textShadow: "0 1px 6px rgba(35, 0, 18, 0.6)" }}
              >
                {hasOverflowed ? `22 Nov ${edition.year}` : "Pouring MY HEART"}
              </text>
            </svg>
          </motion.div>
        </div>

        <p className="mt-2 text-sm font-medium" aria-live="polite" style={{ color: theme.accentColor }}>
          {pourStatusText(fillPct, edition.ordinalYear)}
        </p>

        {!hasOverflowed ? (
          <button
            type="button"
            onClick={revealImmediately}
            className="mt-3 text-xs underline-offset-2 opacity-75 hover:opacity-100 hover:underline"
          >
            Jump straight to the overflowing reveal ↓
          </button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mt-4"
          >
            <h2 className="heading text-[2.05rem] leading-tight sm:text-4xl">{edition.welcomeHeadline}</h2>
            <p className="mt-1.5 text-xs opacity-85">{edition.welcomeSubline}</p>

            <button
              type="button"
              onClick={replayPour}
              className="btn mt-4 !min-h-[40px] !text-sm"
              style={{ background: theme.accentColor, color: "#2a0b1d" }}
            >
              <RotateCcw size={14} aria-hidden="true" /> Replay Heart Pour & Overflow
            </button>
          </motion.div>
        )}
      </div>

      {/* Big Anniversary Love Letter Unfolding Out of the Overflowing Heart */}
      <AnimatePresence>
        {hasOverflowed && (
          <motion.div
            key={`letter-${pourRun}-${edition.year}`}
            initial={{ opacity: 0, y: -22, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 space-y-5"
          >
            <div className="flex items-center gap-2.5">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg"
                style={{ background: theme.accentBg, color: theme.accentColor }}
                aria-hidden="true"
              >
                <Heart size={20} fill="currentColor" />
              </span>
              <div>
                <p className="text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">
                  Poured From MY HEART · 22 Nov {edition.year} ({edition.ordinalYear} Anniversary)
                </p>
                <h3 className="heading text-[1.6rem] leading-tight sm:text-2xl">{edition.letterTitle}</h3>
              </div>
            </div>

            <div className="prose-letter heading text-[1.34rem] leading-[1.68]" style={{ fontWeight: 400 }}>
              {edition.letterParagraphs.map((para, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14 + idx * 0.14, duration: 0.5 }}
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <div
              className="rounded-2xl p-4 text-center"
              style={{
                background: theme.accentBg,
                border: `1px solid ${theme.borderColor}`,
              }}
            >
              <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">
                Forever Anniversary Promise
              </p>
              <p className="heading text-[1.28rem] leading-snug">{edition.affirmation}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
