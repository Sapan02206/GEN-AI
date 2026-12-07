import { factory, goTo, tryThis } from "./helpers";

const e = factory("bs", "before-sleep", "midnight");
const bedtime = ["evening", "night", "midnight"] as const;

export const beforeYouSleep = [
  e(
    1,
    "Close the tabs",
    "Picture your mind as a browser with far too many tabs open. You don’t have to read them all tonight. Close them one at a time, and let the screen go dark.",
    { times: ["night", "midnight"] },
  ),
  e(
    2,
    "Three decent things",
    "Name three things from today that weren’t terrible. Any size counts: a warm drink, a nice song, a message that made you smile.",
    { times: [...bedtime], action: tryThis("Say them in your head, slowly, as if listing treasure.") },
  ),
  e(
    3,
    "Set the phone down",
    "Place your phone somewhere that isn’t your hand. Screen down, charger in. Whatever’s waiting in there can wait a little longer.",
    { times: ["night", "midnight"] },
  ),
  e(
    4,
    "Toes to head",
    "Soften your body from the toes upwards: feet, calves, knees, hips, stomach, shoulders, jaw. Take your time and let each part go a little heavier than before.",
    { times: ["night", "midnight"], action: tryThis("Go as slowly as you like. You don’t need to reach the top.") },
  ),
  e(
    5,
    "Tomorrow’s first kindness",
    "Decide on the first kind thing you’ll do for yourself tomorrow morning. Something tiny. A stretch, a favourite breakfast, a window opened. Let tonight end with something to look forward to.",
    { times: [...bedtime] },
  ),
  e(
    6,
    "Set the day down",
    "Imagine the whole day packed into a bag and set down gently by the door. You can pick it up in the morning if you need it. For now, it doesn’t have to be in your arms.",
    { times: ["night", "midnight"] },
  ),
  e(
    7,
    "Goodnight",
    "Goodnight. I hope tonight gives you something soft: a warm blanket, a quiet mind, and a few kind dreams if possible. You did enough today.",
    { times: ["night", "midnight"] },
  ),
  e(
    8,
    "Tomorrow’s list, short",
    "Write down tomorrow’s one important thing and nothing else. Once it’s on paper, your mind has permission to stop holding it for you.",
    { times: [...bedtime], action: goTo("Write it down", "slow") },
  ),
  e(
    9,
    "Slow breath, slow room",
    "Take a breath in, count to four, and breathe out slowly. Let the room get a little darker and quieter each time. You don’t have to do anything else.",
    { times: ["night", "midnight"], action: goTo("Breathe with me", "slow") },
  ),
  e(
    10,
    "Resting is doing something",
    "Resting isn’t wasted time. Your body is doing quiet repair work while you lie there, even if you feel like you’re doing nothing. Let it get on with it.",
    { times: ["night", "midnight"] },
  ),
];
