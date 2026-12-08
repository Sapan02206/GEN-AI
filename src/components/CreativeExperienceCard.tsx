import { AnimatePresence, motion } from "framer-motion";
import { Flame, Pause, Play, Send, Sparkles, Ticket } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { getSkyLanternReply } from "../data/addonsLove";
import { getCreativeMomentExperience, type CreativeMomentExperience } from "../data/creativeCatalog";
import type { Phase } from "../logic/time";
import { playHeartbeatThump, playSound, pulseHaptic, startWarmSoundscape } from "../sound";
import { lanternStore, newId, usePersistent } from "../state";

interface Props {
  cycle: number;
  phase: Phase;
}

const STAR_COORDS = [
  { x: 50, y: 34 },
  { x: 76, y: 20 },
  { x: 86, y: 50 },
  { x: 50, y: 84 },
  { x: 14, y: 50 },
  { x: 24, y: 20 },
] as const;

const WAVE_BARS = [14, 24, 18, 30, 22, 28, 16, 26, 20, 32, 18, 24, 15, 27];

function RevealMessageBox({ exp }: { exp: CreativeMomentExperience }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-4 rounded-2xl p-4 sm:p-5"
      style={{
        background: exp.palette.chipBg,
        border: `1px solid ${exp.palette.border}`,
      }}
    >
      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: exp.palette.chipText }}>
        {exp.revealTitle}
      </p>
      <div className="prose-letter heading text-[1.24rem] leading-[1.65]" style={{ fontWeight: 400 }}>
        {exp.revealBody.split(/\n{2,}/).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </motion.div>
  );
}

/**
 * Dynamic 45-minute Creative Add-On Showcase inside My Heart:
 * Rotates automatically through 56 unique Daytime creative episodes and 56 Midnight Specials,
 * changing visual theme, interactive activity mechanic (10 engines), and 500+ non-repeating love content.
 */
export function CreativeExperienceCard({ cycle, phase }: Props) {
  const exp = useMemo(() => getCreativeMomentExperience(cycle, phase), [cycle, phase]);

  // Shared interactive states reset automatically when `exp.id` changes every 45 mins
  const [opened, setOpened] = useState(false);
  const [wheelAngle, setWheelAngle] = useState(0);
  const [wheelResult, setWheelResult] = useState<string | null>(null);
  const [popped, setPopped] = useState<number[]>([]);
  const [starCount, setStarCount] = useState(0);
  const [holding, setHolding] = useState(false);
  const [holdPulse, setHoldPulse] = useState(0);
  const [voicePlaying, setVoicePlaying] = useState(false);
  const [voiceLine, setVoiceLine] = useState(0);
  const [lanternDraft, setLanternDraft] = useState("");
  const [lanternFlying, setLanternFlying] = useState<string | null>(null);
  const [lanternReply, setLanternReply] = useState<{ q: string; reply: string } | null>(null);
  const [, setLanterns] = usePersistent(lanternStore);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const strokesRef = useRef(0);
  const holdTimerRef = useRef<number | null>(null);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setOpened(false);
    setWheelResult(null);
    setPopped([]);
    setStarCount(0);
    setHolding(false);
    setVoicePlaying(false);
    setVoiceLine(0);
    setLanternFlying(null);
    setLanternReply(null);
    strokesRef.current = 0;
  }, [exp.id]);

  // Scratch card setup whenever mode is "scratch-card"
  useEffect(() => {
    if (exp.mode !== "scratch-card" || opened) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = "source-over";
    const g = ctx.createLinearGradient(0, 0, w, h);
    if (exp.isMidnight) {
      g.addColorStop(0, "#5a2254");
      g.addColorStop(0.5, "#b55d8f");
      g.addColorStop(1, "#391848");
    } else {
      g.addColorStop(0, "#f2b880");
      g.addColorStop(0.5, "#ffe4b8");
      g.addColorStop(1, "#e28fb1");
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = exp.isMidnight ? "rgba(255,242,248,0.92)" : "rgba(68,20,40,0.88)";
    ctx.font = "600 16px Inter, system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`✨ Scratch to unveil ${exp.emoji}`, w / 2, h / 2 - 4);
    ctx.font = "500 12px Inter, system-ui, sans-serif";
    ctx.fillText(exp.themeName, w / 2, h / 2 + 18);
  }, [exp.id, exp.mode, exp.isMidnight, exp.emoji, exp.themeName, opened]);

  // Hold-my-hand beat loop
  useEffect(() => {
    if (exp.mode !== "hold-hand" || !holding) {
      if (holdTimerRef.current !== null) window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
      return;
    }
    const pulse = () => {
      pulseHaptic([70, 85, 115]);
      playHeartbeatThump();
      setHoldPulse((k) => k + 1);
    };
    pulse();
    holdTimerRef.current = window.setInterval(pulse, 2200);
    return () => {
      if (holdTimerRef.current !== null) window.clearInterval(holdTimerRef.current);
    };
  }, [exp.mode, holding]);

  // Voice note playback lines + warm audio pad
  const voiceLines = useMemo(
    () => [
      exp.interactiveItems[0] ?? "Hey My lovely Honeyy ❤️...",
      ...exp.revealBody.split(/\n{2,}/),
    ],
    [exp],
  );

  useEffect(() => {
    if (exp.mode !== "voice-note" || !voicePlaying) {
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
      return;
    }
    stopAudioRef.current = startWarmSoundscape();
    const id = window.setInterval(() => {
      setVoiceLine((prev) => {
        if (prev + 1 >= voiceLines.length) {
          setVoicePlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 3600);
    return () => {
      window.clearInterval(id);
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
    };
  }, [exp.mode, voicePlaying, voiceLines.length]);

  const eraseScratch = (clientX: number, clientY: number) => {
    if (opened) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 24, 0, Math.PI * 2);
    ctx.fill();
    strokesRef.current += 1;
    if (strokesRef.current >= 15) {
      setOpened(true);
      playSound("bloom");
    }
  };

  const spinWheel = () => {
    const idx = Math.floor(Math.random() * exp.interactiveItems.length);
    const sliceDeg = 360 / exp.interactiveItems.length;
    const targetMod = 360 - (idx * sliceDeg + sliceDeg / 2);
    const nextAngle = wheelAngle + 720 + ((targetMod - (wheelAngle % 360) + 360) % 360);
    setWheelAngle(nextAngle);
    playSound("reveal");
    window.setTimeout(() => {
      setWheelResult(exp.interactiveItems[idx]);
      pulseHaptic([60, 70, 100]);
    }, 1050);
  };

  const sendLantern = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    const reply = getSkyLanternReply(text, cycle, phase);
    setLanternFlying(text);
    setLanternDraft("");
    playSound("lantern");
    window.setTimeout(() => {
      setLanternFlying(null);
      setLanternReply({ q: text, reply });
      setLanterns((prev) => [{ id: newId(), text, reply, ts: Date.now() }, ...prev].slice(0, 30));
    }, 1050);
  };

  const submitLantern = (e: FormEvent) => {
    e.preventDefault();
    sendLantern(lanternDraft);
  };

  return (
    <motion.section
      key={exp.id}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="surface overflow-hidden p-6 sm:p-8"
      style={{
        background: exp.palette.bg,
        borderColor: exp.palette.border,
        color: exp.palette.text,
      }}
      aria-label="Creative Moment Experience"
    >
      <div className="text-center">
        <p className="chip mb-2" style={{ background: exp.palette.chipBg, color: exp.palette.chipText }}>
          <Sparkles size={13} aria-hidden="true" /> {exp.badgeLabel}
        </p>
        <h2 className="heading text-[1.85rem] leading-tight sm:text-3xl">{exp.title}</h2>
        <p className="mx-auto mt-1.5 max-w-md text-xs opacity-80">{exp.subtitle}</p>
      </div>

      {/* 1. WAX-SEAL ENVELOPE */}
      {exp.mode === "wax-seal" && (
        <div className="mt-6 text-center">
          {!opened ? (
            <button
              type="button"
              onClick={() => {
                setOpened(true);
                playSound("open");
                pulseHaptic([55, 65]);
              }}
              className="mx-auto flex flex-col items-center gap-3 rounded-3xl p-6 transition-transform hover:scale-[1.02] active:scale-95"
              style={{ background: exp.palette.chipBg, border: `1px dashed ${exp.palette.border}` }}
            >
              <span
                className="flex h-20 w-20 items-center justify-center rounded-full text-3xl shadow-lg"
                style={{
                  background: "radial-gradient(circle at 32% 30%, #ff85a8, #b81d4e 72%, #6d0b2b 100%)",
                  boxShadow: "0 0 28px rgba(215, 50, 100, 0.48)",
                }}
              >
                {exp.emoji}
              </span>
              <span className="text-sm font-semibold">Tap the wax seal to open this envelope 💌</span>
            </button>
          ) : (
            <RevealMessageBox exp={exp} />
          )}
        </div>
      )}

      {/* 2. LOVE WHEEL SPINNER */}
      {exp.mode === "love-wheel" && (
        <div className="mt-6 flex flex-col items-center">
          <div className="relative mb-4 flex items-center justify-center">
            <span className="absolute -top-3 z-20 text-xl" aria-hidden="true">
              🔻
            </span>
            <div
              className="relative flex h-52 w-52 items-center justify-center rounded-full border-4 shadow-xl transition-transform duration-1000 ease-out sm:h-60 sm:w-60"
              style={{
                transform: `rotate(${wheelAngle}deg)`,
                borderColor: exp.palette.border,
                background:
                  "conic-gradient(#ff6e9c 0 60deg, #ffa86e 60deg 120deg, #b88cff 120deg 180deg, #6cc8e8 180deg 240deg, #f076a8 240deg 300deg, #ffd17a 300deg 360deg)",
              }}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-2xl shadow-md">
                {exp.emoji}
              </span>
            </div>
          </div>

          <button type="button" className="btn" onClick={spinWheel}>
            Spin the Wheel of My Heart {exp.emoji}
          </button>

          {wheelResult && (
            <div className="mt-4 w-full text-left">
              <p className="text-center text-sm font-semibold" style={{ color: exp.palette.chipText }}>
                🎉 Landed on: {wheelResult}
              </p>
              <RevealMessageBox exp={exp} />
            </div>
          )}
        </div>
      )}

      {/* 3. BUBBLE POP (6 BUBBLES) */}
      {exp.mode === "bubble-pop" && (
        <div className="mt-6">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {exp.interactiveItems.map((label, i) => {
              const isPop = popped.includes(i);
              return (
                <button
                  key={i}
                  type="button"
                  disabled={isPop}
                  onClick={() => {
                    setPopped((p) => (p.includes(i) ? p : [...p, i]));
                    playSound("bloom");
                  }}
                  className="rounded-full px-3 py-3 text-xs font-medium transition-all hover:scale-[1.03]"
                  style={{
                    background: isPop ? "transparent" : exp.palette.chipBg,
                    border: isPop ? `1px dashed ${exp.palette.border}` : `1px solid ${exp.palette.border}`,
                    opacity: isPop ? 0.65 : 1,
                  }}
                >
                  {isPop ? `✨ ${label}` : `🫧 Pop: ${label}`}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-center text-xs opacity-75">
            {popped.length}/{exp.interactiveItems.length} bubbles popped
          </p>
          {popped.length >= exp.interactiveItems.length && <RevealMessageBox exp={exp} />}
        </div>
      )}

      {/* 4. GOLDEN SCRATCH CARD */}
      {exp.mode === "scratch-card" && (
        <div
          className="relative mt-5 overflow-hidden rounded-2xl p-5"
          style={{
            minHeight: 190,
            background: exp.isMidnight ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.76)",
            border: `1px solid ${exp.palette.border}`,
          }}
        >
          <p className="mb-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: exp.palette.chipText }}>
            {exp.revealTitle}
          </p>
          <div className="prose-letter heading text-[1.22rem] leading-[1.6]" style={{ fontWeight: 400 }}>
            {exp.revealBody.split(/\n{2,}/).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {!opened && (
            <>
              <canvas
                ref={canvasRef}
                width={420}
                height={200}
                onPointerDown={(e) => {
                  drawingRef.current = true;
                  eraseScratch(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (drawingRef.current) eraseScratch(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  drawingRef.current = false;
                }}
                onPointerLeave={() => {
                  drawingRef.current = false;
                }}
                style={{ touchAction: "none" }}
                className="absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing"
              />
              <button
                type="button"
                onClick={() => {
                  setOpened(true);
                  playSound("bloom");
                }}
                className="absolute bottom-3 right-3 z-10 rounded-full bg-black/50 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm hover:bg-black/70"
              >
                Tap to reveal ✨
              </button>
            </>
          )}
        </div>
      )}

      {/* 5. STAR CONSTELLATION CONNECT */}
      {exp.mode === "star-connect" && (
        <div className="mt-5">
          <div
            className="relative mx-auto h-64 w-full max-w-md overflow-hidden rounded-2xl"
            style={{
              background: "radial-gradient(circle at 50% 45%, #23103b 0%, #090517 100%)",
              border: `1px solid ${exp.palette.border}`,
            }}
          >
            <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
              {starCount >= 2 &&
                STAR_COORDS.slice(0, starCount).map((pt, idx) => {
                  if (idx === 0) return null;
                  const prev = STAR_COORDS[idx - 1];
                  return (
                    <line
                      key={idx}
                      x1={prev.x}
                      y1={prev.y}
                      x2={pt.x}
                      y2={pt.y}
                      stroke="#ffd296"
                      strokeWidth="1.2"
                      strokeLinecap="round"
                    />
                  );
                })}
              {starCount >= 6 && (
                <line
                  x1={STAR_COORDS[5].x}
                  y1={STAR_COORDS[5].y}
                  x2={STAR_COORDS[0].x}
                  y2={STAR_COORDS[0].y}
                  stroke="#ffd296"
                  strokeWidth="1.2"
                />
              )}
            </svg>

            {STAR_COORDS.map((pt, idx) => {
              const lit = idx < starCount;
              const isNext = idx === starCount;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    if (isNext) {
                      setStarCount(idx + 1);
                      playSound("bloom");
                    }
                  }}
                  style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
                  aria-label={`Connect star ${idx + 1}`}
                  className="absolute flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-xs font-bold transition-transform hover:scale-110"
                >
                  <span
                    className="flex h-7 w-7 items-center justify-center rounded-full"
                    style={{
                      background: lit ? "#ffd280" : isNext ? "rgba(255,135,180,0.88)" : "rgba(255,255,255,0.18)",
                      color: lit ? "#321320" : "#ffffff",
                      boxShadow: lit || isNext ? "0 0 14px rgba(255,210,140,0.75)" : undefined,
                    }}
                  >
                    {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-center text-xs opacity-75">
            {starCount < 6 ? `Tap glowing star #${starCount + 1} next (${starCount}/6 connected)` : "🌟 Constellation complete!"}
          </p>
          {starCount >= 6 && <RevealMessageBox exp={exp} />}
        </div>
      )}

      {/* 6. HOLD MY HAND TOUCH-SYNC */}
      {exp.mode === "hold-hand" && (
        <div className="mt-6 text-center">
          <div className="my-4 flex justify-center">
            <div className="relative flex h-36 w-36 items-center justify-center">
              <AnimatePresence>
                {holding && (
                  <motion.span
                    key={holdPulse}
                    initial={{ scale: 0.75, opacity: 0.7 }}
                    animate={{ scale: 1.65, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                    className="pointer-events-none absolute inset-0 rounded-full border-2"
                    style={{ borderColor: exp.palette.chipText }}
                  />
                )}
              </AnimatePresence>
              <button
                type="button"
                onPointerDown={() => setHolding(true)}
                onPointerUp={() => setHolding(false)}
                onPointerLeave={() => setHolding(false)}
                onPointerCancel={() => setHolding(false)}
                style={{
                  touchAction: "none",
                  background: "radial-gradient(circle at 35% 30%, #ffeef5, #e85588 70%, #a51e4f 100%)",
                  color: "#ffffff",
                  boxShadow: holding ? "0 0 32px rgba(255, 95, 150, 0.62)" : "0 10px 26px rgba(190, 55, 105, 0.42)",
                }}
                className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full text-xs font-semibold shadow-lg transition-transform active:scale-95"
              >
                <span className="text-2xl">{exp.emoji}</span>
                <span className="mt-1">{holding ? "Holding…" : "Hold Here"}</span>
              </button>
            </div>
          </div>
          <RevealMessageBox exp={exp} />
        </div>
      )}

      {/* 7. SKY LANTERN */}
      {exp.mode === "sky-lantern" && (
        <div className="mt-5 space-y-4">
          <div
            className="relative flex h-36 flex-col items-center justify-end overflow-hidden rounded-2xl p-4"
            style={{
              background: "linear-gradient(180deg, #0b071b 0%, #24133a 100%)",
              border: `1px solid ${exp.palette.border}`,
            }}
          >
            <AnimatePresence>
              {lanternFlying && (
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: -125, opacity: [0, 1, 1, 0] }}
                  transition={{ duration: 1.05 }}
                  className="text-3xl"
                >
                  🏮
                </motion.div>
              )}
            </AnimatePresence>
            {!lanternFlying && (
              <p className="text-xs text-amber-100/80">Write what you wish or feel below to float it up…</p>
            )}
          </div>
          <form onSubmit={submitLantern} className="flex flex-col gap-2 sm:flex-row">
            <input
              type="text"
              value={lanternDraft}
              onChange={(e) => setLanternDraft(e.target.value)}
              placeholder="Write a silent wish or heavy thought…"
              className="field flex-1"
            />
            <button type="submit" className="btn shrink-0" disabled={!lanternDraft.trim()}>
              <Flame size={15} aria-hidden="true" /> <Send size={14} aria-hidden="true" /> Release
            </button>
          </form>
          {lanternReply && (
            <div className="rounded-2xl p-4" style={{ background: exp.palette.chipBg, border: `1px solid ${exp.palette.border}` }}>
              <p className="mb-1 text-xs italic opacity-75">“{lanternReply.q}”</p>
              <p className="heading text-[1.18rem] leading-snug">{lanternReply.reply}</p>
            </div>
          )}
        </div>
      )}

      {/* 8. OFFLINE VOICE NOTE PLAYER */}
      {exp.mode === "voice-note" && (
        <div className="mt-5 rounded-2xl p-4" style={{ background: exp.palette.chipBg, border: `1px solid ${exp.palette.border}` }}>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                if (voicePlaying) {
                  setVoicePlaying(false);
                } else {
                  playSound("open");
                  setVoiceLine(0);
                  setVoicePlaying(true);
                }
              }}
              aria-label={voicePlaying ? "Pause voice note" : "Play voice note"}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white shadow"
              style={{ background: exp.palette.chipText }}
            >
              {voicePlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-0.5" />}
            </button>
            <div className="flex h-8 flex-1 items-center gap-1" aria-hidden="true">
              {WAVE_BARS.map((h, i) => (
                <motion.span
                  key={i}
                  className="flex-1 rounded-full"
                  style={{ background: exp.palette.chipText, opacity: voicePlaying ? 0.9 : 0.4 }}
                  animate={voicePlaying ? { height: [h * 0.45, Math.min(30, h * 1.15), h * 0.5] } : { height: 8 }}
                  transition={voicePlaying ? { repeat: Infinity, duration: 0.7 + (i % 4) * 0.15 } : { duration: 0.25 }}
                />
              ))}
            </div>
          </div>
          <div className="mt-3 rounded-xl bg-black/10 p-3">
            <p className="heading text-[1.18rem] leading-snug">{voiceLines[voiceLine]}</p>
          </div>
        </div>
      )}

      {/* 9. LOVE COUPON DISPENSER */}
      {exp.mode === "love-coupon" && (
        <div className="mt-6 text-center">
          <div
            className="mx-auto max-w-md rounded-2xl border-2 border-dashed p-5"
            style={{ borderColor: exp.palette.border, background: exp.palette.chipBg }}
          >
            <p className="mb-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider" style={{ color: exp.palette.chipText }}>
              <Ticket size={14} aria-hidden="true" /> Official Boyfriend Coupon
            </p>
            <h3 className="heading text-[1.5rem]">{exp.interactiveItems[0]}</h3>
            {!opened ? (
              <button
                type="button"
                className="btn mt-4"
                onClick={() => {
                  setOpened(true);
                  playSound("kiss");
                  pulseHaptic([60, 75]);
                }}
              >
                Tear & Redeem Now 🎟️
              </button>
            ) : (
              <div className="mt-3">
                <p className="text-xs font-semibold" style={{ color: exp.palette.chipText }}>
                  ✅ Coupon Redeemed! Here is your note:
                </p>
                <RevealMessageBox exp={exp} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* 10. MESSAGE IN A BOTTLE */}
      {exp.mode === "message-bottle" && (
        <div className="mt-6 text-center">
          {!opened ? (
            <button
              type="button"
              onClick={() => {
                setOpened(true);
                playSound("open");
                pulseHaptic([55, 65]);
              }}
              className="mx-auto flex flex-col items-center gap-3 rounded-3xl px-8 py-6 transition-transform hover:-translate-y-1"
              style={{ background: exp.palette.chipBg, border: `1px solid ${exp.palette.border}` }}
            >
              <motion.span
                animate={{ y: [0, -6, 0], rotate: [-4, 4, -4] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="text-5xl"
              >
                🍾
              </motion.span>
              <span className="text-sm font-semibold">Pop the cork & unroll the scroll inside ✨</span>
            </button>
          ) : (
            <RevealMessageBox exp={exp} />
          )}
        </div>
      )}
    </motion.section>
  );
}
