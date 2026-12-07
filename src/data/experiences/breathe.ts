import { factory, goTo, tryThis } from "./helpers";

const e = factory("br", "breathe", "dusk");

export const breathe = [
  e(
    1,
    "Breathe slow with me, My Honeyy",
    "Inhale gently for four counts, exhale slowly for six, My lovely Honeyy ❤️. That longer exhale tells your sweet heart it’s safe to relax 💗.",
    { action: goTo("Breathe with me", "slow") },
  ),
  e(
    2,
    "Ground through your senses",
    "When thoughts race ahead, My Sweetudi 🥹, notice five sights, four textures, three sounds, two scents, and one taste to anchor softly back in the room ❤️.",
    { style: "lavender", action: goTo("Try 5-4-3-2-1", "slow") },
  ),
  e(
    3,
    "Feet steady on the ground",
    "Press both soles firmly against the floor, My Sweet Heart 💗. Feel solid support holding you steady right where you sit, even while I’m offline ❤️.",
    { style: "cream", action: tryThis("Press gently for five seconds, release, and repeat twice 🥹.") },
  ),
  e(
    4,
    "Warm water reset",
    "Hold your hands under warm running water for thirty seconds, My Queen 👸. Notice the warmth soothing your skin and melting away tight tension 💗.",
    { style: "cream" },
  ),
  e(
    5,
    "Hand over your heart",
    "Lay one gentle palm against your chest, My Beautiful ❤️. Feel your heartbeat steady and strong — imagine my hand resting right over yours 🥹💗.",
    { style: "blush" },
  ),
  e(
    6,
    "Trace a calm square",
    "Breathe in four, pause four, breathe out four, rest four, My sweet Honeyy 💗. Picture tracing a quiet window frame; shorten holds if you prefer ❤️.",
    { action: goTo("Breathe with me", "slow") },
  ),
  e(
    7,
    "Name three quiet sounds",
    "Listen softly and name three ordinary sounds nearby, My Sweetudi 🥰. Grounding your ears pulls racing worries right back into peaceful present time 💗.",
    { style: "lavender" },
  ),
  e(
    8,
    "Stretch upward, melt downward",
    "Reach both arms high toward the ceiling, then let them drop heavy beside you, My Sweet Heart ❤️. Do it twice and feel your neck loosen 😍.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    9,
    "Gentle neck roll",
    "Tilt your ear slowly toward one shoulder and roll gently across to the other, My Queen 👸💗. Move with tenderness — no forcing anywhere ❤️.",
    { style: "blush" },
  ),
  e(
    10,
    "Let out a real sigh",
    "Breathe deep through your nose and sigh out audibly twice, My lovely Honeyy 🥹. A genuine sigh unlocks tight ribs faster than anything else 💗.",
  ),
  e(
    11,
    "Notice one cozy texture",
    "Touch a soft blanket, warm mug, or sweater sleeve for ten slow seconds, My Beautiful ❤️. Pay close attention to how comforting it feels 🥰.",
    { style: "lavender" },
  ),
  e(
    12,
    "Step into another room",
    "Stand up, walk slowly into a different room, sip water, and return, My Sweetudi 💗. Shifting your physical space interrupts looping stress quickly ❤️.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    13,
    "Count softly from twenty",
    "Count backwards from twenty with every slow exhale, My Sweet Heart 🥹. If you drift off count, smile gently and restart without scolding yourself 💗.",
    { style: "dusk" },
  ),
  e(
    14,
    "Spot five blue details",
    "Glance around the room and spot five blue objects of any shade, My Queen 👸❤️. Giving your eyes a simple treasure hunt quiets noisy nerves 💗.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    15,
    "Safe inside this minute",
    "Right inside this exact minute, My sweet Honeyy ❤️: you’re breathing, you’re safe, and you’re deeply cherished even from afar 💋💗.",
    { style: "cream" },
  ),
];
