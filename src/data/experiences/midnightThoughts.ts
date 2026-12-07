import { factory, goTo, tryThis } from "./helpers";

const e = factory("mt", "midnight-thoughts", "midnight");
const late = ["midnight", "night"] as const;

export const midnightThoughts = [
  e(
    1,
    "Nothing to solve at midnight",
    "It’s late, My lovely Honeyy 🌙❤️. You don’t have to sort out your entire future under a dark ceiling — just rest gently beside my thoughts 💗.",
    { times: [...late] },
  ),
  e(
    2,
    "Imagination isn’t prophecy",
    "Late-night thoughts love inventing dramatic worst-case scenes, My Sweetudi 🥹. Remember: an anxious picture inside your head doesn’t decide what’s real ❤️.",
    { times: [...late] },
  ),
  e(
    3,
    "Give tomorrow a rested you",
    "Set your screen down for a minute, drop your shoulders, and breathe softly, My Sweet Heart 💗. Tomorrow deserves a rested version of the girl I love 🥰.",
    { times: [...late] },
  ),
  e(4, "Questions can wait till dawn", "Not every unanswered question deserves an answer before sunrise, My Queen 👸🌙. Let morning light help us sort it gently ❤️.", { times: [...late] }),
  e(
    5,
    "Shadows stretch in the dark",
    "Problems always cast larger shadows after midnight, My Beautiful 🥹. Wait for daylight before judging whatever is bothering your sweet mind tonight 💗.",
    { times: [...late] },
  ),
  e(
    6,
    "Sleepy brains tell harsh stories",
    "Whatever fear is whispering right now comes from an exhausted mind, My sweet Honeyy ❤️. Tired thoughts are notoriously unfair storytellers 🌙.",
    { times: ["midnight"] },
  ),
  e(
    7,
    "Park the worries safely",
    "Everything on your midnight worry list will still wait patiently till breakfast, My Sweetudi 💗. Drop it in the journal and give yourself peace tonight ❤️.",
    { times: [...late], action: goTo("Park it in the journal", "slow") },
  ),
  e(
    8,
    "Never truly alone at night",
    "If midnight feels extra lonely while the streets sleep, My Sweet Heart 🥹, remember my heart is still right beside yours even while I’m offline ❤️.",
    { times: ["midnight"], style: "dusk" },
  ),
  e(
    9,
    "Stop replaying old moments",
    "If you’re over-analyzing one awkward sentence from earlier, My Queen 👸💗, let it go — nobody remembers tiny slip-ups half as harshly as we imagine ❤️.",
    { times: [...late] },
  ),
  e(
    10,
    "Wrap up in warmth",
    "Pull a cozy blanket, hoodie, or warm drink close right now, My lovely Honeyy 🥰. Let your body feel held even while I’m unavailable tonight 💋.",
    { times: [...late], action: tryThis("Find the softest blanket within reach and cuddle up ❤️.") },
  ),
  e(
    11,
    "Awake without a reason",
    "Sometimes the brain simply finishes sorting leftover feelings after bedtime, My Beautiful 🌙. There’s zero rush — breathe calmly and stay kind to yourself 💗.",
    { times: ["midnight"], style: "dusk" },
  ),
  e(
    12,
    "Pass it to morning",
    "Jot down whatever refuses to leave your head and hand it straight to morning-you, My Sweetudi ❤️. Daylight always brings clearer, softer answers 🥹.",
    { times: [...late], action: goTo("Write it down", "slow") },
  ),
  e(
    13,
    "Don’t trust midnight maths",
    "After midnight, odds look scarier and quiet phones feel colder than reality, My Sweet Heart 💗. Ignore midnight calculations — my love for you hasn’t budged ❤️.",
    { times: ["midnight"] },
  ),
  e(
    14,
    "Stillness still restores you",
    "Don’t turn falling asleep into a stressful test, My Queen 👸🌙. Close your eyes and let your body soak up quiet rest anyway 💗.",
    { times: [...late] },
  ),
  e(
    15,
    "Same night sky above us",
    "Even when we’re apart or offline tonight, My sweet Honeyy 🥹❤️, both of us share this exact sky. Glance out a window and feel me close 🌙.",
    { times: [...late], style: "dusk", action: tryThis("Peek at the night sky for five peaceful seconds 💗.") },
  ),
  e(
    16,
    "Dim the room gently",
    "Lower your screen glow and switch off harsh overhead bulbs, My Beautiful 😍. Softer light invites a calmer heartbeat and gentler thoughts ❤️.",
    { times: [...late] },
  ),
  e(
    17,
    "Midnight is a terrible critic",
    "Evaluating your whole worth at 2 am is like judging a movie halfway through scene one, My Sweetudi 💗. Give yourself grace till sunrise ❤️.",
    { times: ["midnight"] },
  ),
  e(
    18,
    "Tomorrow only wants your heart",
    "Tomorrow isn’t demanding perfection from My Queen 👸🥹. It just hopes you arrive rested and gentle with yourself 💗.",
    { times: [...late], style: "dusk" },
  ),
  e(
    19,
    "A soft midnight check-in",
    "Just sending a quiet forehead kiss 💋 across the night, My lovely Honeyy ❤️. Today is finished — you don’t owe yesterday another ounce of worry 🌙.",
    { times: ["midnight"], style: "dusk" },
  ),
  e(
    20,
    "Follow one gentle sound",
    "Listen to the quietest hum nearby — a fan, distant breeze, or your steady breath, My Sweet Heart 💗. Let the night feel safer than your thoughts ❤️.",
    { times: [...late], action: tryThis("Follow one quiet sound for five slow breaths 🌙.") },
  ),
];
