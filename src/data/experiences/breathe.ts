import { factory, goTo, tryThis } from "./helpers";

const e = factory("br", "breathe", "dusk");

export const breathe = [
  e(
    1,
    "Four in, six out",
    "Breathe in for four, out for six. The longer breath out tells your body it’s safe to ease up. Three rounds is plenty.",
    { action: goTo("Breathe with me", "slow") },
  ),
  e(
    2,
    "Look, touch, listen",
    "When everything feels too much, bring yourself back to the room with the senses: five things you can see, four you can touch, three you can hear, two you can smell, one you can taste.",
    { style: "lavender", action: goTo("Try 5-4-3-2-1", "slow") },
  ),
  e(
    3,
    "Feet on the floor",
    "Press your feet into the floor and feel it press back. You’re here, in this exact spot, and something solid is holding you up.",
    { style: "cream", action: tryThis("Press for five seconds, release, repeat twice.") },
  ),
  e(
    4,
    "Warm water",
    "Run warm water over your hands for a moment. Notice the temperature, the sound, the way it moves. It’s a small reset for a body that’s been bracing.",
    { style: "cream" },
  ),
  e(
    5,
    "Hand on your chest",
    "Rest one hand on your chest and feel it rise and fall. You don’t have to change your breathing. Just keep your hand there and notice that it’s going on without any effort from you.",
    { style: "blush" },
  ),
  e(
    6,
    "A square to follow",
    "Breathe in for four, hold for four, out for four, hold for four. Picture tracing the sides of a square. If the holds feel uncomfortable, shorten them. There’s no right way to do this.",
    { action: goTo("Breathe with me", "slow") },
  ),
  e(
    7,
    "Three sounds",
    "Name three sounds you can hear right now, near or far. Naming them is a quiet way of telling your mind: this is where we are.",
    { style: "lavender" },
  ),
  e(
    8,
    "Reach, then release",
    "Stretch your arms up as far as they’ll go, then let them drop. Do it slowly, twice. Your shoulders will notice.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    9,
    "Roll your neck",
    "Let your head drop gently to one shoulder, then slowly roll it to the other. No force, no hurry. Stop anywhere that feels like too much.",
    { style: "blush" },
  ),
  e(
    10,
    "Sigh it out",
    "Breathe in through your nose and let it out with a proper, audible sigh. Do it twice. Sighing is the body’s own built-in exhale button.",
  ),
  e(
    11,
    "Texture check",
    "Find something nearby and feel its texture: a blanket, a mug, the edge of a table. Spend ten seconds on it as if you were describing it to someone who’s never touched anything like it.",
    { style: "lavender" },
  ),
  e(
    12,
    "Change the room",
    "Stand up and walk into another room, then walk back. It sounds too simple to help, but a change of space can reset a looping mind more than you’d expect.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    13,
    "Count down from twenty",
    "Count backwards from twenty, one number per breath out. If you lose track, begin again without scolding yourself. Losing track is part of how it works.",
    { style: "dusk" },
  ),
  e(
    14,
    "Find five blue things",
    "Look around and find five blue things. Any shade counts. Searching for something specific gives a busy mind a gentle, easy job to do.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    15,
    "Right now, in this minute",
    "In this very minute: are you safe? Is the room warm enough? Is anything actually going wrong? Very often ‘right now’ is a lot quieter than ‘what if’.",
    { style: "cream" },
  ),
];
