import { factory, goTo, tryThis } from "./helpers";

const e = factory("lr", "little-reminders", "cream");

export const littleReminders = [
  e(
    1,
    "Not every thought deserves to be believed",
    "Before you let your thoughts convince you of something bad, pause for a moment. Not every thought deserves to be believed.",
    { style: "lavender", action: tryThis("Say it as “I’m having the thought that…” It puts a little space between you and the thought.") },
  ),
  e(
    2,
    "Water first",
    "Have you had water today? Something real to eat? I’m not trying to fix your feelings with a snack, but a tired, hungry body makes everything feel heavier than it actually is.",
    { action: tryThis("Go and get a glass of water. This page will wait.") },
  ),
  e(
    3,
    "Unfinished is allowed",
    "You don’t have to be at your best to be worth caring about. Messy days, half-done days, ‘I don’t even know what I feel’ days — they all count.",
  ),
  e(
    4,
    "Unclench",
    "Check your jaw. Then your shoulders. Then your hands. There’s a decent chance one of them has been holding tension for hours without telling you. Let it drop a little.",
    { style: "lavender" },
  ),
  e(
    5,
    "Make today smaller",
    "If today feels too big, shrink it. What’s one thing you could do in the next ten minutes? Only that. The rest of the day can wait its turn.",
    { action: tryThis("Pick the one thing and set a ten-minute timer. You’re allowed to stop when it rings.") },
  ),
  e(
    6,
    "Your pace is fine",
    "Someone else’s timeline isn’t a verdict on yours. You’re not behind. You’re on your own road, and it doesn’t have to look like anyone else’s.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    7,
    "Put the performance down",
    "If you’ve been holding it together for other people all day, you can set that down here. Nobody’s watching this page. You don’t have to look okay for it.",
    { style: "lavender" },
  ),
  e(
    8,
    "Listen to the voice",
    "Notice how you’ve been talking to yourself today. Would you let someone speak to a person you love that way? If not, maybe that voice doesn’t get the final say.",
    { style: "blush" },
  ),
  e(
    9,
    "Surviving counts",
    "Some days the achievement is simply that you got through them. That isn’t a lower standard. It’s just an honest one.",
  ),
  e(
    10,
    "Look up",
    "Look away from the screen for a moment. Find something in the room that’s soft, or warm-coloured, or just nice to rest your eyes on, and give it ten slow seconds. Sometimes a mind only needs a change of view.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    11,
    "Rest before you collapse",
    "You don’t have to earn rest by running yourself empty first. If you’re even a little tired, that’s reason enough.",
    { style: "blush" },
  ),
  e(
    12,
    "Loud isn’t permanent",
    "A feeling can be completely real and still be passing through. Right now it’s loud, but loud and permanent are two different things.",
  ),
  e(
    13,
    "Put it into words",
    "If something’s sitting heavy, try turning it into sentences — to a friend, to me when I’m around, or to the journal here. A worry written down tends to weigh less than a worry circling in your head.",
    { style: "lavender", action: goTo("Open the journal", "slow") },
  ),
  e(
    14,
    "You’ve done hard days before",
    "Think of a day that once felt impossible. You got through it, probably in ways you didn’t even notice at the time. You’re more practised at this than you give yourself credit for.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    15,
    "Three permissions",
    "You’re allowed to say no today. You’re allowed to be slow today. You’re allowed to not have a plan today.",
  ),
  e(
    16,
    "Highlight reels",
    "Everyone’s best minute is loud. Their uncertain Tuesdays are quiet. Try not to measure your whole ordinary day against someone else’s best moment.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    17,
    "A kindness, sized small",
    "Do one small kind thing for yourself in the next hour. A stretch, a song you love, five minutes of fresh air. It doesn’t have to fix anything. It only has to say: you matter too.",
    { style: "blush", action: tryThis("Choose it now, before the hour gets away from you.") },
  ),
  e(
    18,
    "Unopened worries",
    "You don’t have to open every worry that shows up. Some can sit in the inbox until you’ve got the energy to deal with them.",
  ),
  e(
    19,
    "What if it’s fine?",
    "When a thought starts with ‘what if’, try ending the sentence the other way, just once. What if it’s fine? Not as a guarantee — only as a possibility that’s equally welcome in the room.",
    { style: "lavender" },
  ),
  e(
    20,
    "A person, not a to-do list",
    "You are not your output. You’re a person first — a tired, wonderful, occasionally overwhelmed one — and that alone earns you some gentleness.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
];
