import { factory, goTo } from "./helpers";

const e = factory("ow", "open-when", "cream");

export const openWhen = [
  e(
    1,
    "A letter for when you miss me",
    "There’s a letter waiting for the moments when the distance feels longest. It’s sealed, but it’s yours whenever you want it.",
    { style: "blush", action: goTo("Open it", "letters", "miss-me") },
  ),
  e(
    2,
    "A letter for overthinking",
    "If your mind is spinning, there’s a letter that might help it land. It won’t try to fix anything. It’ll just sit with you for a bit.",
    { style: "lavender", action: goTo("Open it", "letters", "overthinking") },
  ),
  e(
    3,
    "A letter for low days",
    "On days that feel heavier than they should, there’s a letter that asks very little of you. Open it whenever you like.",
    { style: "dusk", action: goTo("Open it", "letters", "low") },
  ),
  e(
    4,
    "A letter for sleepless nights",
    "If sleep is being stubborn tonight, there’s a letter written for exactly this hour. It’s short on purpose.",
    { style: "midnight", times: ["evening", "night", "midnight"], action: goTo("Open it", "letters", "cant-sleep") },
  ),
  e(
    5,
    "A letter for feeling unappreciated",
    "If you’ve given a lot lately and nobody’s noticed, there’s a letter that notices. It’s small, but it means it.",
    { style: "blush", action: goTo("Open it", "letters", "unappreciated") },
  ),
  e(
    6,
    "A letter for a smile",
    "Need a smile? There’s a letter with no advice in it at all, only silliness and one very serious announcement.",
    { style: "cream", action: goTo("Open it", "letters", "smile") },
  ),
  e(
    7,
    "A letter for when you’re angry",
    "Anger deserves somewhere to go. There’s a letter that won’t try to talk you out of it, and may help you work out what it’s about.",
    { style: "dusk", action: goTo("Open it", "letters", "angry") },
  ),
  e(
    8,
    "A letter for self-doubt",
    "When you’re doubting yourself, there’s a letter that takes your side and makes a gentle case for you.",
    { style: "lavender", action: goTo("Open it", "letters", "doubt") },
  ),
  e(
    9,
    "A letter for finding motivation",
    "If you can’t find the energy for something, there’s a letter about starting small. It’s allowed to be a very small start.",
    { style: "cream", times: ["morning", "afternoon", "evening"], action: goTo("Open it", "letters", "motivation") },
  ),
  e(
    10,
    "A letter for feeling loved",
    "If you simply want to feel cared about, there’s a letter for that. No special occasion needed. Open it just because.",
    { style: "blush", action: goTo("Open it", "letters", "loved") },
  ),
];
