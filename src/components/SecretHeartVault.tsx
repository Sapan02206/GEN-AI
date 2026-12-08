import { AnimatePresence, motion } from "framer-motion";
import { Heart, KeyRound, Lock, Unlock } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { getSecretVaultContent } from "../data/addonsLove";
import type { Phase } from "../logic/time";
import { playSound, pulseHaptic } from "../sound";
import { usePersistent, vaultUnlockedStore } from "../state";

interface Props {
  cycle: number;
  phase: Phase;
}

const VALID_CODES = new Set(["1430", "1200", "0000", "love"]);

/**
 * Secret Heart-Lock Vault inside Heartbeat & Vault:
 * Opens either when she holds the lock heart button for 1.5s OR enters our secret word ("love" / "1430").
 * Holds deepest private marriage vows & unguarded confessions rotating every 45 mins + midnight special.
 */
export function SecretHeartVault({ cycle, phase }: Props) {
  const isMidnight = phase === "midnight";
  const [unlocked, setUnlocked] = usePersistent(vaultUnlockedStore);
  const [code, setCode] = useState("");
  const [err, setErr] = useState("");
  const [holdPct, setHoldPct] = useState(0);
  const holdTimerRef = useRef<number | null>(null);

  const isOpen = unlocked;
  const content = useMemo(() => getSecretVaultContent(cycle, phase), [cycle, phase]);

  const stopHold = () => {
    if (holdTimerRef.current !== null) {
      window.clearInterval(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    setHoldPct(0);
  };

  useEffect(() => () => stopHold(), []);

  const startHold = () => {
    if (isOpen || holdTimerRef.current !== null) return;
    const start = Date.now();
    const dur = 1400;
    holdTimerRef.current = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / dur) * 100);
      setHoldPct(pct);
      if (pct >= 100) {
        stopHold();
        setUnlocked(true);
        setErr("");
        playSound("reveal");
        pulseHaptic([80, 90, 140]);
      }
    }, 40);
  };

  const tryUnlock = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = code.trim().toLowerCase();
    if (VALID_CODES.has(cleaned)) {
      setUnlocked(true);
      setErr("");
      setCode("");
      playSound("reveal");
      pulseHaptic([80, 90, 140]);
    } else {
      setErr("Psst — type “love” or “1430”, or press & hold the heart lock button below.");
    }
  };

  return (
    <section
      className="surface overflow-hidden p-6 sm:p-8"
      style={{
        background: isMidnight
          ? "radial-gradient(120% 90% at 50% 0%, rgba(255, 110, 175, 0.24), transparent 64%), rgba(34, 8, 32, 0.94)"
          : "radial-gradient(120% 90% at 50% 0%, rgba(255, 165, 200, 0.36), transparent 64%), rgba(255, 242, 247, 0.96)",
        borderColor: isMidnight ? "rgba(255, 140, 190, 0.38)" : "rgba(230, 92, 135, 0.32)",
        color: isMidnight ? "#fff2f6" : "#3f152a",
      }}
      aria-label="Secret Heart-Lock Vault"
    >
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div key="vault-locked" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center">
            <p
              className="chip mb-2"
              style={{
                background: isMidnight ? "rgba(255, 107, 152, 0.2)" : "rgba(230, 92, 135, 0.12)",
                color: isMidnight ? "#ff9ec0" : "#b83260",
              }}
            >
              <Lock size={13} aria-hidden="true" /> Secret Heart Vault
            </p>
            <h2 className="heading text-[1.7rem] leading-tight">A private corner for only our eyes 🔐❤️</h2>
            <p className="mx-auto mt-1.5 max-w-md text-xs opacity-80">
              Press &amp; hold the heart key below for 1.5 seconds, or enter our secret word to unlock my deepest vows.
            </p>

            <div className="mt-4 flex justify-center">
              <button
                type="button"
                onPointerDown={startHold}
                onPointerUp={stopHold}
                onPointerLeave={stopHold}
                onPointerCancel={stopHold}
                className="relative inline-flex items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-xs font-semibold transition-transform active:scale-95"
                style={{
                  background: isMidnight ? "rgba(255, 107, 152, 0.22)" : "rgba(230, 92, 135, 0.14)",
                  border: isMidnight ? "1px solid rgba(255, 135, 180, 0.45)" : "1px solid rgba(230, 92, 135, 0.35)",
                  color: isMidnight ? "#ffd9e8" : "#8c1d46",
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0"
                  style={{
                    width: `${holdPct}%`,
                    background: isMidnight ? "rgba(255, 107, 152, 0.4)" : "rgba(230, 92, 135, 0.28)",
                  }}
                />
                <Heart size={14} className="relative z-10" aria-hidden="true" />
                <span className="relative z-10">
                  {holdPct > 0 ? `Unlocking… ${Math.round(holdPct)}%` : "Press & hold to unlock"}
                </span>
              </button>
            </div>

            <form onSubmit={tryUnlock} className="mx-auto mt-4 flex max-w-sm gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder='Secret word (hint: "love" or "1430")'
                className="field flex-1 text-center"
                aria-label="Secret vault code"
              />
              <button type="submit" className="btn shrink-0">
                <KeyRound size={15} aria-hidden="true" /> Unlock
              </button>
            </form>
            {err && <p className="mt-2 text-xs opacity-80">{err}</p>}
          </motion.div>
        ) : (
          <motion.article
            key={`vault-open-${cycle}-${phase}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p
                className="chip"
                style={{
                  background: isMidnight ? "rgba(255, 107, 152, 0.22)" : "rgba(230, 92, 135, 0.14)",
                  color: isMidnight ? "#ff9ec0" : "#b83260",
                }}
              >
                <Unlock size={13} aria-hidden="true" /> Vault Unlocked · Rotates Every 45 Min
              </p>
              <button
                type="button"
                className="text-xs underline-offset-2 opacity-75 hover:underline"
                onClick={() => {
                  setUnlocked(false);
                }}
              >
                Lock vault again
              </button>
            </div>

            <h2 className="heading text-[1.95rem] leading-tight sm:text-3xl">{content.title}</h2>
            <div className="prose-letter heading text-[1.28rem] leading-[1.65]" style={{ fontWeight: 400 }}>
              {content.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </section>
  );
}
