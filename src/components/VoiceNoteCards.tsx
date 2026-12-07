import { AnimatePresence, motion } from "framer-motion";
import { Mic, Pause, Play } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { getVoiceNotes } from "../data/addonsLove";
import type { Phase } from "../logic/time";
import { playSound, startWarmSoundscape } from "../sound";

interface Props {
  cycle: number;
  phase: Phase;
}

const BARS = [14, 24, 18, 30, 22, 28, 16, 26, 20, 32, 18, 24, 15, 27, 21, 16];

/**
 * Interactive offline "Voice Note" waveform player:
 * Plays animated soundwaves + gentle ambient chord (when sound is enabled) and steps through
 * timed glowing whispers written in his affectionate pattern.
 */
export function VoiceNoteCards({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const notes = useMemo(() => getVoiceNotes(cycle, phase), [cycle, phase]);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [lineIdx, setLineIdx] = useState(0);
  const stopAudioRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    setPlayingId(null);
    setLineIdx(0);
    if (stopAudioRef.current) {
      stopAudioRef.current();
      stopAudioRef.current = null;
    }
  }, [cycle, phase]);

  useEffect(() => {
    if (!playingId) {
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
      return;
    }

    stopAudioRef.current = startWarmSoundscape();
    const active = notes.find((n) => n.id === playingId);
    const total = active?.lines.length ?? 3;

    const id = window.setInterval(() => {
      setLineIdx((prev) => {
        if (prev + 1 >= total) {
          setPlayingId(null);
          return 0;
        }
        return prev + 1;
      });
    }, 3800);

    return () => {
      window.clearInterval(id);
      if (stopAudioRef.current) {
        stopAudioRef.current();
        stopAudioRef.current = null;
      }
    };
  }, [playingId, notes]);

  const togglePlay = (id: string) => {
    if (playingId === id) {
      setPlayingId(null);
      setLineIdx(0);
    } else {
      playSound("open");
      setLineIdx(0);
      setPlayingId(id);
    }
  };

  return (
    <section
      className="surface p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(100% 80% at 0% 0%, rgba(165, 130, 255, 0.2), transparent 60%), rgba(34, 9, 32, 0.9)"
          : "radial-gradient(100% 80% at 0% 0%, rgba(205, 170, 250, 0.28), transparent 60%), rgba(255, 245, 250, 0.95)",
        borderColor: isMidnight ? "rgba(210, 170, 255, 0.32)" : "rgba(210, 120, 175, 0.28)",
        color: isMidnight ? "#fff2f6" : "#3f162c",
      }}
      aria-label="Heart Voice Notes"
    >
      <div className="mb-4 text-center">
        <p
          className="chip mb-2"
          style={{
            background: isMidnight ? "rgba(180, 145, 255, 0.2)" : "rgba(170, 95, 195, 0.12)",
            color: isMidnight ? "#d7baff" : "#7c328a",
          }}
        >
          <Mic size={13} aria-hidden="true" /> Offline Heart Voice Notes
        </p>
        <h2 className="heading text-[1.75rem] leading-tight sm:text-3xl">
          Hit play whenever you miss hearing me 🎙️💗
        </h2>
        <p className="mx-auto mt-1 max-w-md text-xs opacity-80">
          Press play for soothing chimes and timed whispers straight from my heart — fresh scripts every 45 minutes.
        </p>
      </div>

      <div className="space-y-3">
        {notes.map((n) => {
          const isPlaying = playingId === n.id;
          return (
            <div
              key={n.id}
              className="rounded-2xl p-4"
              style={{
                background: isMidnight ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.72)",
                border: isMidnight ? "1px solid rgba(255, 170, 210, 0.24)" : "1px solid rgba(220, 110, 160, 0.24)",
              }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => togglePlay(n.id)}
                    aria-label={isPlaying ? `Pause ${n.title}` : `Play ${n.title}`}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full shadow transition-transform active:scale-95"
                    style={{
                      background: isMidnight ? "#ff77a8" : "#d9467b",
                      color: "#ffffff",
                    }}
                  >
                    {isPlaying ? <Pause size={18} /> : <Play size={18} className="translate-x-0.5" />}
                  </button>
                  <div>
                    <p className="text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">{n.moodBadge}</p>
                    <h3 className="heading text-[1.15rem] leading-snug">{n.title}</h3>
                  </div>
                </div>
                <span className="text-xs font-medium opacity-75">{n.durationLabel}</span>
              </div>

              {/* Animated Waveform Bars */}
              <div className="mt-3 flex h-8 items-center gap-1" aria-hidden="true">
                {BARS.map((h, i) => (
                  <motion.span
                    key={i}
                    className="flex-1 rounded-full"
                    style={{
                      background: isPlaying
                        ? isMidnight
                          ? "#ff8ab8"
                          : "#d9467b"
                        : isMidnight
                          ? "rgba(255, 180, 215, 0.28)"
                          : "rgba(215, 110, 150, 0.25)",
                    }}
                    animate={
                      isPlaying
                        ? { height: [h * 0.45, Math.min(32, h * 1.15), h * 0.55] }
                        : { height: Math.max(6, h * 0.35) }
                    }
                    transition={
                      isPlaying
                        ? { repeat: Infinity, duration: 0.7 + (i % 4) * 0.16, ease: "easeInOut" }
                        : { duration: 0.3 }
                    }
                  />
                ))}
              </div>

              <AnimatePresence mode="wait">
                {isPlaying && (
                  <motion.div
                    key={`${n.id}-${lineIdx}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-3 rounded-xl p-3"
                    style={{
                      background: isMidnight ? "rgba(255, 120, 175, 0.14)" : "rgba(235, 95, 140, 0.08)",
                    }}
                  >
                    <p className="heading text-[1.15rem] leading-snug">{n.lines[lineIdx]}</p>
                    <p className="mt-1 text-[0.65rem] opacity-65">
                      Line {lineIdx + 1} of {n.lines.length}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
