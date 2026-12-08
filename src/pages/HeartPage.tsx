import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Heart, HeartHandshake, Lock, Mail, MessageCircleHeart, Moon, Orbit, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { AnniversaryUniverseView } from "../components/AnniversaryUniverseView";
import { BirthdayUniverseView } from "../components/BirthdayUniverseView";
import { CatchKissesGame } from "../components/CatchKissesGame";
import { CreativeExperienceCard } from "../components/CreativeExperienceCard";
import { CrystalHeartOracle } from "../components/CrystalHeartOracle";
import { HeartbeatHold } from "../components/HeartbeatHold";
import { HeartFillLetter } from "../components/HeartFillLetter";
import { HeartOrbit } from "../components/HeartOrbit";
import { LoveHeartbeatCounter } from "../components/LoveHeartbeatCounter";
import { OfflineChatSimulator } from "../components/OfflineChatSimulator";
import { SecretHeartVault } from "../components/SecretHeartVault";
import { WaxSealEnvelopes } from "../components/WaxSealEnvelopes";
import { getHeartUniverseForMoment, type FeelingUniverseId } from "../data/heartUniverse";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";
import type { Route } from "../types";

interface Props {
  cycle?: number;
  phase?: Phase;
  now?: Date;
  ready?: boolean;
  onRefresh?: () => void;
  onNavigate: (route: Route) => void;
}

type HeartSectionTab = "universes" | "chat" | "seals" | "magic" | "overflow" | "creative" | "vault";

/**
 * "In My Heart" — organized into 4 dedicated sub-sections so each experience has its own
 * calm, uninterrupted space (13 Universes incl. center 22 Nov MY HEART & 2 Feb Birthday, Step-by-Step Overflow
 * Heart, 56+ Rotating 45-Min Creative Experience, and Heartbeat + Secret Heart Vault).
 */
export function HeartPage({ cycle = 0, phase = "day", now = new Date(), ready = false, onRefresh, onNavigate }: Props) {
  const data = useMemo(() => getHeartUniverseForMoment(cycle, phase), [cycle, phase]);
  const [sectionTab, setSectionTab] = useState<HeartSectionTab>("universes");
  const [selectedId, setSelectedId] = useState<FeelingUniverseId | "anniversary" | null>(null);
  const selected = selectedId && selectedId !== "anniversary" ? data.universes.find((u) => u.id === selectedId) ?? null : null;

  const isMidnight = data.isMidnight;

  const handleSunTap = () => {
    playSound("soft");
    pulseHaptic([55]);
    setSelectedId("anniversary");
  };

  const tabs: { id: HeartSectionTab; label: string; icon: JSX.Element }[] = [
    { id: "universes", label: "Universes (14)", icon: <Orbit size={14} aria-hidden="true" /> },
    { id: "chat", label: "Live Chat", icon: <MessageCircleHeart size={14} aria-hidden="true" /> },
    { id: "seals", label: "Wax Seals", icon: <Mail size={14} aria-hidden="true" /> },
    { id: "magic", label: "Crystal & Kisses", icon: <Sparkles size={14} aria-hidden="true" /> },
    { id: "overflow", label: "Pour & Overflow", icon: <Heart size={14} aria-hidden="true" /> },
    { id: "creative", label: "45-Min Surprise", icon: <Sparkles size={14} aria-hidden="true" /> },
    { id: "vault", label: "Heartbeat & Vault", icon: <Lock size={14} aria-hidden="true" /> },
  ];

  const selectTab = (id: HeartSectionTab) => {
    playSound("soft");
    if (id === "universes" && sectionTab === "universes") {
      setSelectedId(null);
    }
    setSectionTab(id);
  };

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

      {/* Clean Sub-Section Selector inside My Heart (prevents cards interrupting open universes) */}
      <nav aria-label="Inside My Heart sections" className="flex flex-wrap justify-center gap-2">
        {tabs.map((t) => {
          const active = sectionTab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => selectTab(t.id)}
              aria-pressed={active}
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5 sm:text-sm"
              style={{
                background: active
                  ? isMidnight
                    ? "#ff6b98"
                    : "#d9467b"
                  : isMidnight
                    ? "rgba(42, 12, 36, 0.85)"
                    : "rgba(255, 245, 248, 0.94)",
                color: active ? "#ffffff" : isMidnight ? "#ffd9e6" : "#5c1d38",
                border: active
                  ? "1px solid transparent"
                  : isMidnight
                    ? "1px solid rgba(255, 130, 175, 0.34)"
                    : "1px solid rgba(225, 95, 140, 0.28)",
                boxShadow: active ? "0 8px 20px -8px rgba(217, 70, 123, 0.55)" : undefined,
              }}
            >
              {t.icon}
              <span>{t.label}</span>
            </button>
          );
        })}
      </nav>

      <AnimatePresence mode="wait">
        {/* SECTION 1: 14 Heart Universes & Individual Opened Universe View */}
        {sectionTab === "universes" && (
          <motion.div
            key="tab-universes"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <AnimatePresence mode="wait">
              {selectedId === "anniversary" ? (
                <AnniversaryUniverseView key="anniversary-universe" baseNow={now} onBack={() => setSelectedId(null)} />
              ) : selected?.id === "birthday" ? (
                <BirthdayUniverseView key="birthday-universe" baseNow={now} onBack={() => setSelectedId(null)} />
              ) : selected ? (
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
                    onSelect={(id) => {
                      setSelectedId(id);
                      playSound("soft");
                    }}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* SECTION 2: Live Offline Chat With Me */}
        {sectionTab === "chat" && (
          <motion.div
            key="tab-chat"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <OfflineChatSimulator cycle={cycle} phase={phase} />
          </motion.div>
        )}

        {/* SECTION 3: Peelable Wax-Seal Envelopes */}
        {sectionTab === "seals" && (
          <motion.div
            key="tab-seals"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <WaxSealEnvelopes cycle={cycle} phase={phase} />
          </motion.div>
        )}

        {/* SECTION 4: Ask My Crystal Heart + Catch Flying Kisses + Live Loving-You Counter */}
        {sectionTab === "magic" && (
          <motion.div
            key="tab-magic"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <LoveHeartbeatCounter baseNow={now} cycle={cycle} phase={phase} />
            <CrystalHeartOracle cycle={cycle} phase={phase} />
            <CatchKissesGame cycle={cycle} phase={phase} />
          </motion.div>
        )}

        {/* SECTION 5: Step-by-Step Filling Heart + Overflow Marriage Letter */}
        {sectionTab === "overflow" && (
          <motion.div
            key="tab-overflow"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <HeartFillLetter cycle={cycle} phase={phase} />
          </motion.div>
        )}

        {/* SECTION 3: 56+ Day & 56+ Midnight Creative Rotating Surprise (Changes Every 45 Min) */}
        {sectionTab === "creative" && (
          <motion.div
            key="tab-creative"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
          >
            <CreativeExperienceCard cycle={cycle} phase={phase} />
          </motion.div>
        )}

        {/* SECTION 4: Heartbeat Hold Sync & Secret Heart-Lock Vault */}
        {sectionTab === "vault" && (
          <motion.div
            key="tab-vault"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <SecretHeartVault cycle={cycle} phase={phase} />

            <section
              className="surface p-6 text-center"
              style={{
                background: isMidnight ? "rgba(32, 9, 28, 0.86)" : "rgba(255, 242, 246, 0.92)",
                borderColor: isMidnight ? "rgba(255, 130, 175, 0.3)" : "rgba(230, 92, 135, 0.22)",
                color: isMidnight ? "#fff2f6" : "#3d152a",
              }}
            >
              <p className="chip mb-3" style={{ background: isMidnight ? "rgba(255,107,152,0.18)" : "rgba(230,92,135,0.12)", color: isMidnight ? "#ff9ec0" : "#b83260" }}>
                <HeartHandshake size={13} aria-hidden="true" /> Quiet Heartbeat Presence
              </p>
              <HeartbeatHold />
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
