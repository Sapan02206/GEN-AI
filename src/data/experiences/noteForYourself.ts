import { factory, goTo, tryThis } from "./helpers";

const e = factory("ny", "note-for-yourself", "lavender");

export const noteForYourself = [
  e(
    1,
    "Three small wins",
    "Write down three things you did today, however small. Replying to a message, brushing your teeth, getting through a meeting. Small things are still things.",
    { action: goTo("Write them down", "slow") },
  ),
  e(
    2,
    "Say it out loud",
    "Try saying this out loud: ‘I’m doing the best I can with what I have today, and that’s allowed to be enough.’ You don’t have to believe it fully yet. Just let it be said.",
    { style: "blush" },
  ),
  e(
    3,
    "Worth isn’t earned",
    "Your worth isn’t something you have to earn back every day. It doesn’t go up when you’re productive or down when you’re not. It just stays, like it always has.",
  ),
  e(
    4,
    "Three things you like about you",
    "Name three things you like about yourself. They don’t have to be impressive. ‘I’m a good listener’ or ‘I make decent tea’ both count.",
    { style: "cream", action: tryThis("Say them quietly to yourself, then once more a little slower.") },
  ),
  e(
    5,
    "A note from next year’s you",
    "Imagine yourself a year from now, looking back at today. What would she want you to know? Chances are she’d be a lot gentler with you than you’re being right now.",
    { style: "dusk" },
  ),
  e(
    6,
    "Protecting your energy",
    "You’re allowed to protect your energy. Saying no, leaving early, or logging off for the evening isn’t selfish. It’s upkeep.",
    { style: "blush" },
  ),
  e(
    7,
    "Your needs are valid",
    "Wanting quiet, wanting company, wanting reassurance, wanting space. None of these needs have to be justified to anyone.",
  ),
  e(
    8,
    "Mistakes don’t define you",
    "A mistake is something you did, not something you are. You can be embarrassed about it and still be someone worth looking after.",
    { style: "cream" },
  ),
  e(
    9,
    "Applause for the invisible stuff",
    "The things nobody claps for deserve applause too: getting out of bed, answering the message, showing up tired. Give yourself a quiet round for today’s.",
    { style: "blush", action: tryThis("Put your hands together once, softly, for yourself. Yes, really.") },
  ),
  e(
    10,
    "A letter you can write yourself",
    "If today could talk, what would it say? Write a short note to yourself in the voice of someone who loves you. You might be surprised by how kind it is.",
    { action: goTo("Open the journal", "slow") },
  ),
];
