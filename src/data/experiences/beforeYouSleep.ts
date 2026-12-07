import { factory, goTo, tryThis } from "./helpers";

const e = factory("bs", "before-sleep", "midnight");
const bedtime = ["evening", "night", "midnight"] as const;

export const beforeYouSleep = [
  e(
    1,
    "Close every noisy tab",
    "Picture your mind like a browser packed with open tabs, My lovely Honeyy 🌙❤️. Shut them gently one by one tonight — nothing needs fixing before sleep 💗.",
    { times: ["night", "midnight"] },
  ),
  e(
    2,
    "Three sweet things from today",
    "Name three tiny comforts from today before drifting off, My Sweetudi 🥹: warm tea, a favourite song, or knowing my heart is right beside yours ❤️.",
    { times: [...bedtime], action: tryThis("Count them slowly like little stars above you 🌙.") },
  ),
  e(
    3,
    "Tuck the phone away",
    "Rest your phone screen-down on the table tonight, My Sweet Heart 💗. Even when we can’t text late, my affection stays awake beside your pillow ❤️.",
    { times: ["night", "midnight"] },
  ),
  e(
    4,
    "Soften from toes upward",
    "Release tension starting from your toes up through your legs, stomach, shoulders, and jaw, My Queen 👸🌙. Let the mattress catch every ounce of your tiredness 🥹.",
    { times: ["night", "midnight"], action: tryThis("Move unhurriedly; melt into the blanket ❤️.") },
  ),
  e(
    5,
    "Tomorrow’s first gentle gift",
    "Pick one small morning treat to wake up to, My Beautiful 😍: sunlight by the window, a stretch, or your favourite breakfast. Sleep softly looking forward to it 💗.",
    { times: [...bedtime] },
  ),
  e(
    6,
    "Leave today by the door",
    "Imagine packing today’s stress inside a bag and setting it outside your bedroom, My sweet Honeyy ❤️. You don’t need to carry it inside your dreams 💋.",
    { times: ["night", "midnight"] },
  ),
  e(
    7,
    "Goodnight, My Sweetudi 🌙❤️",
    "Goodnight, My Sweetudi 💗. May tonight wrap you in cozy blankets, peaceful thoughts, and sweet dreams — even offline, I adore you endlessly 🥹.",
    { times: ["night", "midnight"] },
  ),
  e(
    8,
    "One tiny note for morning",
    "Write tomorrow’s single important task down and forget the rest tonight, My Sweet Heart 🌙. Once paper holds it, your mind can finally rest ❤️.",
    { times: [...bedtime], action: goTo("Write it down", "slow") },
  ),
  e(
    9,
    "Slow breath, quiet bedroom",
    "Inhale for four, exhale long and softly, My Queen 👸💗. Let the bedroom darken peacefully around you while I send all my warmth from afar 🌙.",
    { times: ["night", "midnight"], action: goTo("Breathe with me", "slow") },
  ),
  e(
    10,
    "Quiet rest is healing",
    "Even if sleep arrives slowly, lying peacefully still heals your body, My lovely Honeyy ❤️. Let yourself rest without pressure tonight, My Beautiful 🥰.",
    { times: ["night", "midnight"] },
  ),
];
