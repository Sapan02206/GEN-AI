import { factory, goTo, tryThis } from "./helpers";

const e = factory("lr", "little-reminders", "cream");

export const littleReminders = [
  e(
    1,
    "Not every thought deserves belief",
    "Before an anxious thought convinces My lovely Honeyy ❤️ of something painful, pause gently. A loud worry isn’t truth — my care for you is what’s real 💗.",
    { style: "lavender", action: tryThis("Say: “I’m just noticing a thought” to step back from it softly 🥹.") },
  ),
  e(
    2,
    "Water and real food first",
    "Have you sipped water or eaten properly today, My Sweetudi 💗? Hunger and exhaustion make small aches look twice as heavy on your sweet heart ❤️.",
    { action: tryThis("Go grab a glass of water right now — I’ll wait right here for you 😍.") },
  ),
  e(
    3,
    "Messy days are welcome too",
    "You don’t need to shine at 100% to deserve love, My Sweet Heart 🥹. Half-finished, tired, foggy days never shrink how deeply I adore you ❤️.",
  ),
  e(
    4,
    "Drop those shoulders",
    "Notice your jaw, shoulders, and fingers right now, My Queen 👸. Chances are they’ve been bracing quietly — let them melt downward with a soft breath 💗.",
    { style: "lavender" },
  ),
  e(
    5,
    "Shrink the mountain",
    "When today feels overwhelming, My Beautiful 😍, pick just one tiny task for ten calm minutes. Leave the rest waiting outside the door ❤️.",
    { action: tryThis("Set a gentle ten-minute timer and stop proudly when it rings 🥰.") },
  ),
  e(
    6,
    "Your own gentle pace",
    "Stop comparing your chapter to anyone else’s speed, My sweet Honeyy 💗. You’re walking your own path beautifully, and I’m proud of you every step ❤️.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    7,
    "Drop the strong act here",
    "If you’ve spent all day smiling for everyone else, My Sweetudi 🥹, set that weight down now. With me, you never have to pretend you’re okay 💗.",
    { style: "lavender" },
  ),
  e(
    8,
    "Speak softly to yourself",
    "Listen to your inner voice today, My Sweet Heart ❤️. Would you let anyone talk harshly to the girl I love this much? Offer yourself that same tenderness 🥰.",
    { style: "blush" },
  ),
  e(
    9,
    "Getting through counts",
    "Some days the biggest victory is simply making it to bedtime intact, My Queen 👸💗. That isn’t settling — that’s quiet, real strength 🥹.",
  ),
  e(
    10,
    "Rest your eyes a moment",
    "Look away from the bright screen, My lovely Honeyy 😍. Find one warm or soft corner of your room and let your gaze settle there for ten seconds ❤️.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    11,
    "Rest before running empty",
    "You don’t have to earn rest by collapsing first, My Beautiful 💗. Feeling tired is already permission enough — go curl up comfortably ❤️.",
    { style: "blush" },
  ),
  e(
    12,
    "Loud feelings still pass",
    "An emotion can feel huge right this minute without lasting forever, My Sweetudi 🥹. Sit gently beside it; waves always soften after peaking 💗.",
  ),
  e(
    13,
    "Let paper hold the weight",
    "If something sits heavy while I’m offline, write it straight into the journal, My Sweet Heart ❤️. Worries weigh way less on a page than circling inside your mind 🥰.",
    { style: "lavender", action: goTo("Open the journal", "slow") },
  ),
  e(
    14,
    "Remember what you survived",
    "Think of a storm you once feared would break you, My Queen 👸. You walked through it with grace — you’re far braver than today’s mood admits ❤️.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    15,
    "Three permissions from me",
    "Today My sweet Honeyy 💗 is allowed to say no, allowed to move slowly, and allowed to exist without a rigid plan ❤️.",
  ),
  e(
    16,
    "Skip the highlight reels",
    "People shout their best minutes online while hiding messy Tuesdays, My Beautiful 😍. Never measure your ordinary quiet hour against someone else’s edited snapshot 💗.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    17,
    "One small kindness now",
    "Do one gentle thing purely for yourself before the hour ends, My Sweetudi 🥹: stretch, brew tea, breathe fresh air. Even offline, I want you pampered ❤️.",
    { style: "blush", action: tryThis("Choose one cozy thing before this hour finishes 💋.") },
  ),
  e(
    18,
    "Leave worries unopened",
    "You don’t have to answer every worry knocking at once, My Sweet Heart 💗. Let non-urgent fears sit in the waiting room until your energy returns ❤️.",
  ),
  e(
    19,
    "Flip the what-if",
    "Whenever ‘what if something breaks’ starts whispering, My Queen 👸, add a softer twin beside it: what if things turn out gently instead? 🥹💗",
    { style: "lavender" },
  ),
  e(
    20,
    "A soul, not a checklist",
    "You aren’t a productivity machine, {nickname} ❤️. You’re a warm, precious, deeply loved girl who deserves softness simply for being here 😍.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
];
