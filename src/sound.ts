import { settingsStore, usePersistent } from "./state";

export type SoundKind = "reveal" | "open" | "bloom" | "soft" | "kiss" | "lantern";

/**
 * Optional soft sound effects, synthesised with the Web Audio API (no audio files
 * to download). Off by default; nothing plays until she turns it on, and the
 * first sound only ever follows a tap, which is what browsers require.
 */
let ctx: AudioContext | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

const NOTES: Record<SoundKind, { freq: number; at: number; len: number; vol: number }[]> = {
  reveal: [
    { freq: 523.25, at: 0, len: 1.4, vol: 0.05 },
    { freq: 659.25, at: 0.12, len: 1.4, vol: 0.04 },
    { freq: 783.99, at: 0.24, len: 1.6, vol: 0.035 },
  ],
  open: [
    { freq: 392, at: 0, len: 1.2, vol: 0.05 },
    { freq: 587.33, at: 0.18, len: 1.5, vol: 0.04 },
  ],
  bloom: [
    { freq: 659.25, at: 0, len: 1.0, vol: 0.045 },
    { freq: 880, at: 0.14, len: 1.2, vol: 0.035 },
  ],
  soft: [{ freq: 440, at: 0, len: 0.9, vol: 0.035 }],
  kiss: [
    { freq: 587.33, at: 0, len: 0.65, vol: 0.04 },
    { freq: 783.99, at: 0.09, len: 0.9, vol: 0.038 },
    { freq: 987.77, at: 0.18, len: 1.1, vol: 0.03 },
  ],
  lantern: [
    { freq: 392, at: 0, len: 1.6, vol: 0.035 },
    { freq: 493.88, at: 0.22, len: 1.6, vol: 0.032 },
    { freq: 587.33, at: 0.45, len: 1.8, vol: 0.03 },
  ],
};

/** Gentle double-lub-dub vibration for mobile devices when touching interactive heart features. */
export function pulseHaptic(pattern: number[] = [75, 85, 115]): void {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(pattern);
    } catch {
      // Ignore on unsupported or blocked environments
    }
  }
}

/** Synthesizes a subtle warm lub-dub heartbeat thump via Web Audio when sound is enabled. */
export function playHeartbeatThump(): void {
  if (!settingsStore.get().sound) return;
  const c = audio();
  if (!c) return;
  const beat = (delay: number, gainPeak: number) => {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    const t0 = c.currentTime + delay;
    osc.frequency.setValueAtTime(92, t0);
    osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.16);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(gainPeak, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
    osc.connect(gain).connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + 0.2);
  };
  beat(0, 0.09);
  beat(0.18, 0.06);
}

/** Soft background pad chord for voice-note cards when sound is enabled. Returns a stop callback. */
export function startWarmSoundscape(): () => void {
  if (!settingsStore.get().sound) return () => undefined;
  const c = audio();
  if (!c) return () => undefined;
  const freqs = [261.63, 329.63, 392.0];
  const nodes: { osc: OscillatorNode; gain: GainNode }[] = [];
  const t0 = c.currentTime;
  for (const f of freqs) {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.value = f;
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(0.012, t0 + 0.6);
    osc.connect(gain).connect(c.destination);
    osc.start(t0);
    nodes.push({ osc, gain });
  }
  return () => {
    const now = c.currentTime;
    for (const { osc, gain } of nodes) {
      try {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.0001), now);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
        osc.stop(now + 0.4);
      } catch {
        // Ignore already stopped oscillators
      }
    }
  };
}

export function playSound(kind: SoundKind): void {
  if (!settingsStore.get().sound) return;
  const c = audio();
  if (!c) return;
  const t0 = c.currentTime;
  for (const n of NOTES[kind]) {
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = "sine";
    osc.frequency.value = n.freq;
    gain.gain.setValueAtTime(0.0001, t0 + n.at);
    gain.gain.exponentialRampToValueAtTime(n.vol, t0 + n.at + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + n.at + n.len);
    osc.connect(gain).connect(c.destination);
    osc.start(t0 + n.at);
    osc.stop(t0 + n.at + n.len + 0.05);
  }
}

export function useSound() {
  const [settings, setSettings] = usePersistent(settingsStore);
  return {
    enabled: settings.sound,
    toggle: () => {
      const next = !settings.sound;
      setSettings({ ...settings, sound: next });
      if (next) {
        // Play a confirmation so she knows it's on (this tap also unlocks audio).
        setTimeout(() => playSound("soft"), 30);
      }
    },
  };
}
