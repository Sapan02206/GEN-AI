import { factory, goTo } from "./helpers";

const e = factory("ow", "open-when", "cream");

export const openWhen = [
  e(
    1,
    "A letter for when you miss me",
    "Missing me right now, My lovely Honeyy ❤️? There’s a warm letter waiting inside Letters just to wrap you up even while I’m offline 💗.",
    { style: "blush", action: goTo("Open it", "letters", "miss-me") },
  ),
  e(
    2,
    "A letter for overthinking",
    "If your sweet head is spinning with loud thoughts, My Sweetudi 🥹, open this letter — let me sit beside you and hush those worries ❤️.",
    { style: "lavender", action: goTo("Open it", "letters", "overthinking") },
  ),
  e(
    3,
    "A letter for low days",
    "On heavy days when smiling takes too much effort, My Sweet Heart 💗, there’s a gentle letter asking nothing from you except rest 🥹.",
    { style: "dusk", action: goTo("Open it", "letters", "low") },
  ),
  e(
    4,
    "A letter for sleepless nights",
    "Still awake under the night sky, My Queen 👸🌙? Open this short bedtime letter written to hug you softly until sleep arrives ❤️.",
    { style: "midnight", times: ["evening", "night", "midnight"], action: goTo("Open it", "letters", "cant-sleep") },
  ),
  e(
    5,
    "A letter for feeling unappreciated",
    "If nobody noticed how hard you tried today, My Beautiful 😍, read this letter — because I see every single effort you pour out 💗.",
    { style: "blush", action: goTo("Open it", "letters", "unappreciated") },
  ),
  e(
    6,
    "A letter for a smile",
    "Need a giggle right now, My sweet Honeyy 😍💋? There’s a playful letter waiting with zero lectures and maximum affection just for you ❤️.",
    { style: "cream", action: goTo("Open it", "letters", "smile") },
  ),
  e(
    7,
    "A letter for when you’re angry",
    "Feeling frustrated or hurt, My Sweetudi ❤️? Your anger deserves space, not dismissal — open this letter when you need someone firmly on your team 💗.",
    { style: "dusk", action: goTo("Open it", "letters", "angry") },
  ),
  e(
    8,
    "A letter for self-doubt",
    "Whenever doubt starts whispering lies, My Queen 👸🥹, open this letter and borrow my eyes to see how incredible you truly are ❤️.",
    { style: "lavender", action: goTo("Open it", "letters", "doubt") },
  ),
  e(
    9,
    "A letter for finding motivation",
    "Low on energy today, My Sweet Heart 💗? Open this gentle note for starting tiny — with me cheering softly right behind you 🥰.",
    { style: "cream", times: ["morning", "afternoon", "evening"], action: goTo("Open it", "letters", "motivation") },
  ),
  e(
    10,
    "A letter for feeling loved",
    "No reason required, My lovely Honeyy ❤️❤️ — if you simply want to feel adored right this second, open this letter from my heart 💋.",
    { style: "blush", action: goTo("Open it", "letters", "loved") },
  ),
];
