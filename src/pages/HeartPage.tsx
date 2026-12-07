import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Heart, Moon, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { FutureScratchCards } from "../components/FutureScratchCards";
import { HeartbeatHold } from "../components/HeartbeatHold";
import { HeartFillLetter } from "../components/HeartFillLetter";
import { HeartOrbit } from "../components/HeartOrbit";
import { HoldMyHand } from "../components/HoldMyHand";
import { SecretHeartVault } from "../components/SecretHeartVault";
import { SkyLanterns } from "../components/SkyLanterns";
import { VoiceNoteCards } from "../components/VoiceNoteCards";
import { getHeartUniverseForMoment, type FeelingUniverseId } from "../data/heartUniverse";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";
import { usePersistent, vaultUnlockedStore } from "../state";
import type { Route } from "../types";

interface Props {
  cycle?: number;
  phase?: Phase;
  ready?: boolean;
  onRefresh?: () => void;
  onNavigate: (route: Route) => void;
}

/**
 * "In My Heart" — a dedicated sanctuary inside his heart with 5 feeling universes.
 * Its daytime/evening theme stays fixed as his warm heart universe (never rotating
 * with the rest of the site), while at 12:00 midnight both the heart theme and
 * all content transform into a special midnight heart universe.
 */
export function HeartPage({ cycle = 0, phase = "day", ready = false, onRefresh, onNavigate }: Props) {
  const data = useMemo(() => getHeartUniverseForMoment(cycle, phase), [cycle, phase]);
  const [selectedId, setSelectedId] = useState<FeelingUniverseId | null>(null);
  const [sunTaps, setSunTaps] = useState(0);
  const [vaultUnlocked, setVaultUnlocked] = usePersistent(vaultUnlockedStore);
  const selected = data.universes.find((u) => u.id === selectedId) ?? null;

  const isMidnight = data.isMidnight;

  const handleSunTap = () => {
    playSound("soft");
    pulseHaptic([45]);
    setSunTaps((prev) => {
      const next = prev + 1;
      if (next >= 5 && !vaultUnlocked) {
        setVaultUnlocked(true);
        playSound("reveal");
      }
      return next;
    });
  };

  const sunTapHint =
    sunTaps > 0 && sunTaps < 5 && !vaultUnlocked
      ? `✨ ${sunTaps}/5 taps on MY HEART — ${5 - sunTaps} more to unlock the Secret Heart Vault below!`
      : vaultUnlocked || sunTaps >= 5
        ? "🔓 Secret Heart Vault unlocked below — scroll down to read my private vows!"
        : null;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <button type="button" className="btn btn-ghost !min-h-[40px] !text-sm" onClick={() => onNavigate("home")}>
          <ArrowLeft size={16} aria-hidden="true" /> Home
        </button>
        <span className="chip">
          {isMidnight ? (
            <>
              <Moon size={13} aria-hidden="true" /> 12:00 Midnight Heart Theme
            </>
          ) : (
            <>
              <Heart size={13} aria-hidden="true" /> My Heart Universe
            </>
          )}
        </span>
      </div>

      {/* Fixed Heart Universe Hero (switches to special glowing midnight theme at 12:00 AM) */}
      <section
        className="surface relative overflow-hidden p-6 text-center sm:p-8"
        style={{
          background: isMidnight
            ? "radial-gradient(120% 90% at 50% 0%, rgba(255, 95, 150, 0.28), transparent 65%), linear-gradient(160deg, rgba(46, 10, 38, 0.92), rgba(74, 14, 53, 0.88))"
            : "radial-gradient(120% 90% at 50% 0%, rgba(255, 165, 195, 0.45), transparent 65%), linear-gradient(160deg, rgba(255, 240, 245, 0.95), rgba(253, 224, 236, 0.92))",
          borderColor: isMidnight ? "rgba(255, 130, 175, 0.42)" : "rgba(230, 92, 135, 0.32)",
          color: isMidnight ? "#fff2f6" : "#42162d",
          boxShadow: isMidnight
            ? "0 20px 60px -14px rgba(255, 85, 145, 0.42)"
            : "0 18px 50px -16px rgba(220, 80, 130, 0.35)",
        }}
      >
        <div className="mb-4 flex justify-center">
          <span
            className="anim inline-flex h-16 w-16 items-center justify-center rounded-full"
            style={{
              background: isMidnight ? "rgba(255, 107, 152, 0.22)" : "rgba(230, 92, 135, 0.14)",
              animationName: "heartbeat",
              ["--d" as string]: "2.4s",
            }}
            aria-hidden="true"
          >
            <Heart size={32} fill={isMidnight ? "#ff6b98" : "#e65c87"} stroke={isMidnight ? "#ff6b98" : "#e65c87"} />
          </span>
        </div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-widest opacity-80">{data.intro.badge}</p>
        <h1 className="heading text-[2rem] leading-tight sm:text-4xl">{data.intro.title}</h1>
        <p className="mx-auto mt-3 max-w-lg text-[0.98rem] leading-relaxed opacity-90">{data.intro.lead}</p>
      </section>

      {ready && onRefresh && (
        <div className="flex justify-center">
          <button type="button" className="btn" onClick={onRefresh}>
            <Sparkles size={17} aria-hidden="true" /> Fresh love from my heart is ready
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {selected ? (
          <motion.article
            key={`${selected.id}-${phase}-${cycle}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="surface space-y-5 p-6 sm:p-8"
            style={{
              background: isMidnight
                ? "radial-gradient(100% 80% at 100% 0%, rgba(255, 100, 155, 0.2), transparent 65%), rgba(36, 10, 32, 0.9)"
                : "radial-gradient(100% 80% at 100% 0%, rgba(255, 175, 200, 0.38), transparent 65%), rgba(255, 246, 249, 0.95)",
              borderColor: isMidnight ? "rgba(255, 130, 175, 0.38)" : "rgba(230, 92, 135, 0.28)",
              color: isMidnight ? "#fff2f6" : "#3a1529",
            }}
          >
            <button
              type="button"
              className="btn btn-ghost !min-h-[40px] !text-sm"
              style={{
                borderColor: isMidnight ? "rgba(255, 170, 200, 0.32)" : "rgba(210, 85, 125, 0.28)",
                color: isMidnight ? "#fff2f6" : "#4a1932",
              }}
              onClick={() => setSelectedId(null)}
            >
              ← All universes inside my heart
            </button>

            <div className="flex items-center gap-3.5">
              <span
                className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full shadow-md"
                style={{ background: selected.planetGradient }}
                aria-hidden="true"
              >
                <span className="text-xl">{selected.emoji}</span>
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-75">{selected.name}</p>
                <h2 className="heading text-[1.85rem] leading-tight sm:text-3xl">{selected.entry.title}</h2>
              </div>
            </div>

            <div className="prose-letter heading text-[1.32rem] leading-[1.65]" style={{ fontWeight: 400 }}>
              {selected.entry.message.split(/\n{2,}/).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div
              className="rounded-2xl p-4 text-center"
              style={{
                background: isMidnight ? "rgba(255, 115, 165, 0.14)" : "rgba(230, 92, 135, 0.1)",
                border: isMidnight ? "1px solid rgba(255, 130, 175, 0.3)" : "1px solid rgba(230, 92, 135, 0.22)",
              }}
            >
              <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-wider opacity-75">Hold this feeling</p>
              <p className="heading text-[1.28rem] leading-snug">{selected.entry.affirmation}</p>
            </div>
          </motion.article>
        ) : (
          <motion.div key="universe-orbit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <HeartOrbit
              universes={data.universes}
              isMidnight={isMidnight}
              onSunTap={handleSunTap}
              sunTapHint={sunTapHint}
              onSelect={(id) => {
                setSelectedId(id);
                playSound("soft");
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Big Step-by-Step Filling Heart + Overflow Marriage Love Letter */}
      <HeartFillLetter cycle={cycle} phase={phase} />

      {/* Touch-Sync Hold My Hand with Heartbeat Vibration */}
      <HoldMyHand cycle={cycle} phase={phase} />

      {/* Offline Heart Voice Notes */}
      <VoiceNoteCards cycle={cycle} phase={phase} />

      {/* Our Future Golden Scratch Cards */}
      <FutureScratchCards cycle={cycle} phase={phase} />

      {/* Floating Wish & Sky Lanterns */}
      <SkyLanterns cycle={cycle} phase={phase} />

      {/* Secret Heart-Lock Vault (5 taps on MY HEART sun or secret word) */}
      <SecretHeartVault cycle={cycle} phase={phase} sunTaps={sunTaps} onResetTaps={() => setSunTaps(0)} />

      {/* Interactive heartbeat inside his heart universe */}
      <section
        className="surface p-6 text-center"
        style={{
          background: isMidnight ? "rgba(32, 9, 28, 0.86)" : "rgba(255, 242, 246, 0.92)",
          borderColor: isMidnight ? "rgba(255, 130, 175, 0.3)" : "rgba(230, 92, 135, 0.22)",
          color: isMidnight ? "#fff2f6" : "#3d152a",
        }}
      >
        <HeartbeatHold />
      </section>
    </div>
  );
}
