import { factory, tryThis } from "./helpers";

// These are hopes and daydreams, never promises. They are deliberately generic:
// add your own real plans in src/config/personalization.ts (memories / letters).
const e = factory("fm", "future-memories", "dusk");

export const futureMemories = [
  e(
    1,
    "A slow Sunday",
    "I like imagining a slow Sunday somewhere in the future with nowhere to be: late breakfast, no alarms, and a conversation that wanders wherever it likes.",
  ),
  e(
    2,
    "A long walk",
    "Picture a long walk with no destination, the kind where you stop when something’s interesting and turn back when you’re tired. I like that daydream.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    3,
    "Cooking it badly",
    "Someday I’d like to cook something together and get it slightly wrong, then eat it anyway and decide it was delicious.",
    { style: "blush" },
  ),
  e(
    4,
    "Looking up",
    "I like picturing a clear night and a quiet spot to look up at the sky, with no phones and no plans, just the two of us deciding which stars are the good ones.",
    { times: ["evening", "night", "midnight"] },
  ),
  e(
    5,
    "A trip on the someday list",
    "Do you have a place you’d love to see someday? Hold it in your mind for a moment. Dreaming about it is worth doing now, even without a date attached.",
    { style: "lavender", action: tryThis("Think of one thing you’d want to see or do there. Just one.") },
  ),
  e(
    6,
    "A lazy evening",
    "Imagine an evening with blankets, something to snack on, and a film we only half-watch because we keep talking over it.",
    { style: "blush", times: ["evening", "night"] },
  ),
  e(
    7,
    "The longest hug",
    "One day I’d like to give you a hug that goes on a bit longer than is strictly necessary, the kind you only end when both of you are ready.",
    { style: "blush" },
  ),
  e(
    8,
    "An ordinary Tuesday",
    "I think about how nice it would be to share an utterly ordinary Tuesday: nothing special, just errands, tea and talking. Ordinary days are underrated.",
    { style: "cream" },
  ),
  e(
    9,
    "Laughing until it hurts",
    "I hope there are more moments ahead where we laugh so hard we forget what was funny. Those are the ones I like keeping.",
    { style: "lavender" },
  ),
  e(
    10,
    "Looking back at tonight",
    "A while from now, you’ll probably look back at a night like this and see how much you got through. Try borrowing that gentler perspective for a few seconds now.",
    { style: "dusk", times: ["evening", "night", "midnight"] },
  ),
];
