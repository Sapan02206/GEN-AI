import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Mail, RotateCcw, Sparkles, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { StoryMotif } from "../components/StoryMotif";
import { HeartbeatHold } from "../components/HeartbeatHold";
import { personalization } from "../config/personalization";
import { getStoryForMoment } from "../config/story";
import { getNow } from "../logic/clock";
import { personalize } from "../logic/personalize";
import { dayKeys, kolkataToMs, type Phase } from "../logic/time";
import { playSound } from "../sound";
import { persistent, usePersistent } from "../state";
import type { Route } from "../types";

interface Progress {
  step: number; // -1 = not started, 0..n-1 = chapter, n = finale
  finished: boolean;
  editionId?: string;
}
export const storyStore = persistent<Progress>(
  "story.v1",
  { step: -1, finished: false },
  (v): v is Progress => typeof v === "object" && v !== null && typeof (v as Progress).step === "number",
);

const P = (s: string) => personalize(s, personalization);

/** A line that fades in word by word. */
function Line({ text, instant }: { text: string; instant: boolean }) {
  const words = text.split(" ");
  return (
    <p className="heading text-[1.55rem] leading-[1.5] text-white sm:text-[1.8rem]" style={{ fontWeight: 400 }}>
      {words.map((w, i) => (
        <motion.span
          key={i}
          className="inline-block whitespace-pre"
          initial={instant ? false : { opacity: 0, y: 6, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ delay: instant ? 0 : i * 0.07, duration: 0.55 }}
        >
          {w + (i < words.length - 1 ? " " : "")}
        </motion.span>
      ))}
    </p>
  );
}

function daysTogether(since: string): number | null {
  const s = since.trim();
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const start = kolkataToMs(Number(m[1]), Number(m[2]), Number(m[3]));
  const [y, mo, d] = dayKeys(getNow()).full.split("-").map(Number);
  const today = kolkataToMs(y, mo, d);
  const n = Math.floor((today - start) / 86_400_000);
  return n >= 0 ? n : null;
}

const STARS = Array.from({ length: 40 }, (_, i) => ({
  x: (i * 53) % 100,
  y: (i * 37 + 11) % 100,
  s: 1 + ((i * 7) % 3),
  d: 2.5 + ((i * 13) % 50) / 10,
  delay: ((i * 17) % 60) / 10,
}));

interface Props {
  onNavigate: (route: Route, param?: string) => void;
  cycle?: number;
  phase?: Phase;
  ready?: boolean;
  onRefresh?: () => void;
}

export function StoryPage({ onNavigate, cycle = 0, phase = "day", ready = false, onRefresh }: Props) {
  const reduced = useReducedMotion() ?? false;
  const [progress, setProgress] = usePersistent(storyStore);
  const { story, editionId, isMidnightSpecial } = useMemo(() => getStoryForMoment({ cycle, phase }), [cycle, phase]);
  const chapters = story.chapters;
  const n = chapters.length;
  const [step, setStep] = useState(-1);
  const [shown, setShown] = useState(1);

  useEffect(() => {
    setStep(-1);
    setShown(1);
  }, [editionId]);

  const sameEdition = progress.editionId === editionId;
  const resumeAt = !sameEdition || progress.finished ? -1 : Math.min(progress.step, n - 1);
  const days = useMemo(() => daysTogether(story.togetherSince), [story.togetherSince]);

  const lines = useMemo(() => {
    if (step >= 0 && step < n) return [...chapters[step].lines, ...chapters[step].yourLines].map(P);
    if (step === n) return story.finale.lines.map(P);
    return [];
  }, [step, chapters, n, story.finale.lines]);

  const go = (next: number) => {
    setStep(next);
    setShown(1);
    setProgress({
      step: Math.min(next, n),
      finished: next >= n || (sameEdition && progress.finished),
      editionId,
    });
    window.scrollTo({ top: 0 });
    playSound("soft");
  };

  const advance = () => {
    if (shown < lines.length) {
      setShown(shown + 1);
      playSound("soft");
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onNavigate("home");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onNavigate]);

  const sky: [string, string] =
    step >= 0 && step < n
      ? chapters[step].sky
      : step === n
        ? isMidnightSpecial
          ? ["#090c26", "#582c72"]
          : ["#1d1450", "#8a4a9a"]
        : isMidnightSpecial
          ? ["#050716", "#1d1847"]
          : ["#0e1229", "#2a1d52"];
  const lastLine = shown >= lines.length;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto text-white"
      style={{ background: `linear-gradient(180deg, ${sky[0]}, ${sky[1]})`, transition: "background 1.6s ease" }}
      role="main"
      aria-label="Our story"
    >
      {/* themed ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        {STARS.map((s, i) => {
          const warm = story.theme === "sunset" || story.theme === "lanterns" || story.theme === "petals" || story.theme === "midnight-rose";
          const cool = story.theme === "raindrops" || story.theme === "aurora";
          const bg = warm ? "#ffd8e4" : cool ? "#cbe8ff" : "#fff6e0";
          const size = warm ? s.s * 1.4 : s.s;
          return (
            <span
              key={i}
              className="anim absolute rounded-full"
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: size,
                height: size,
                background: bg,
                opacity: warm ? 0.55 : 0.9,
                boxShadow: `0 0 6px 1px ${bg}`,
                animationName: "twinkle",
                animationDelay: `${s.delay}s`,
                ["--d" as string]: `${s.d}s`,
              }}
            />
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => onNavigate("home")}
        aria-label="Leave the story and go home"
        className="fixed left-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 backdrop-blur"
      >
        <X size={20} aria-hidden="true" />
      </button>

      <div className="relative mx-auto flex min-h-full max-w-xl flex-col items-center justify-center px-6 py-20">
        <AnimatePresence mode="wait">
          {/* ───────── Gate ───────── */}
          {step === -1 && (
            <motion.div key={`gate-${editionId}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} className="text-center">
              <p className="mb-3 text-sm tracking-wide text-white/75">{P(story.intro.kicker)}</p>
              <h1 className="heading mb-10 text-[2.4rem] leading-tight sm:text-5xl">{P(story.intro.title)}</h1>
              <div className="mb-10 flex justify-center">
                <StoryMotif theme={story.theme} total={n + 1} lit={sameEdition && progress.finished ? n + 1 : Math.max(0, resumeAt)} size={190} />
              </div>
              <div className="flex flex-col items-center gap-3">
                {ready && onRefresh && (
                  <button type="button" className="btn btn-ghost !border-white/25 !text-white" onClick={onRefresh}>
                    <Sparkles size={16} aria-hidden="true" /> A new story is ready. Open it
                  </button>
                )}
                {resumeAt > 0 ? (
                  <>
                    <button type="button" className="btn !bg-white !text-[#2a1d52]" onClick={() => go(resumeAt)}>
                      Continue where I left off <ArrowRight size={18} aria-hidden="true" />
                    </button>
                    <button type="button" className="btn btn-ghost !text-white" onClick={() => go(0)}>
                      <RotateCcw size={16} aria-hidden="true" /> Start from the beginning
                    </button>
                  </>
                ) : (
                  <button type="button" className="btn !bg-white !text-[#2a1d52]" onClick={() => go(0)}>
                    {sameEdition && progress.finished ? "Read it again" : story.intro.button} <ArrowRight size={18} aria-hidden="true" />
                  </button>
                )}
                {sameEdition && progress.finished && (
                  <button type="button" className="btn btn-ghost !text-white" onClick={() => go(n)}>
                    {story.lastActionLabel}
                  </button>
                )}
              </div>
              <p className="mt-8 text-xs text-white/60">Tap to move through it at your own pace. Leave any time with the ✕.</p>
            </motion.div>
          )}

          {/* ───────── Chapter ───────── */}
          {step >= 0 && step < n && (
            <motion.div
              key={`ch-${step}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.7 }}
              className="w-full"
            >
              <div className="mb-8 flex justify-center">
                <StoryMotif theme={story.theme} total={n + 1} lit={step + 1} size={130} />
              </div>
              <p className="mb-2 text-center text-xs uppercase tracking-[0.2em] text-white/70">
                Chapter {step + 1} of {n}
              </p>
              <h2 className="heading mb-8 text-center text-[2rem] sm:text-4xl">{P(chapters[step].title)}</h2>

              <button
                type="button"
                onClick={advance}
                disabled={lastLine}
                aria-label={lastLine ? "End of this chapter" : "Tap for the next line"}
                className="block w-full cursor-pointer space-y-5 rounded-3xl bg-white/[0.06] p-6 text-left backdrop-blur-sm disabled:cursor-default"
              >
                {lines.slice(0, shown).map((l, i) => (
                  <Line key={`${step}-${i}`} text={l} instant={reduced} />
                ))}
              </button>

              <div className="mt-8 flex justify-center" aria-live="polite">
                {lastLine ? (
                  <button type="button" className="btn !bg-white !text-[#2a1d52]" onClick={() => go(step + 1)}>
                    {step === n - 1 ? story.finishLabel : "Next chapter"} <ArrowRight size={18} aria-hidden="true" />
                  </button>
                ) : (
                  <button type="button" className="btn btn-ghost !text-white" onClick={advance}>
                    Tap to continue
                  </button>
                )}
              </div>
              {step > 0 && (
                <div className="mt-3 text-center">
                  <button type="button" className="text-sm text-white/65 underline-offset-4 hover:underline" onClick={() => go(step - 1)}>
                    Back a chapter
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* ───────── Finale ───────── */}
          {step === n && (
            <motion.div key="finale" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="w-full text-center">
              <div className="mb-6 flex justify-center">
                <StoryMotif theme={story.theme} total={n + 1} lit={n + 1} size={210} />
              </div>
              <h2 className="heading mb-6 text-[2.2rem] sm:text-5xl">{P(story.finale.title)}</h2>
              <div className="mb-8 space-y-4">
                {lines.slice(0, shown).map((l, i) => (
                  <Line key={`f-${i}`} text={l} instant={reduced} />
                ))}
              </div>
              {!lastLine && (
                <button type="button" className="btn btn-ghost mb-6 !text-white" onClick={advance}>
                  Tap to continue
                </button>
              )}

              {lastLine && (
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="space-y-10">
                  {days !== null && (
                    <p className="heading text-[1.4rem] text-white/90">
                      {days === 0 ? "Today is where our story starts." : `${days.toLocaleString("en-IN")} days of you in my life.`}
                    </p>
                  )}

                  <HeartbeatHold />

                  {story.voiceNote.trim() && (
                    <div className="rounded-3xl bg-white/[0.07] p-5">
                      <p className="mb-3 text-sm text-white/80">{P(story.voiceNoteLabel)}</p>
                      <audio controls preload="none" className="w-full" src={`${import.meta.env.BASE_URL}${story.voiceNote.trim()}`} />
                    </div>
                  )}

                  <div className="flex flex-col items-center gap-3">
                    <button type="button" className="btn !bg-white !text-[#2a1d52]" onClick={() => onNavigate("letters")}>
                      <Mail size={17} aria-hidden="true" /> Open a letter
                    </button>
                    <button type="button" className="btn btn-ghost !text-white" onClick={() => onNavigate("home")}>
                      Take me to my little comforts
                    </button>
                    <button type="button" className="text-sm text-white/65 underline-offset-4 hover:underline" onClick={() => setStep(-1)}>
                      Read the story again
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
