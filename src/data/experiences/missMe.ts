import { factory, tryThis } from "./helpers";

const e = factory("mm", "miss-me", "blush");

export const missMe = [
  e(
    1,
    "Missing isn’t a problem",
    "If you’re missing me right now, that’s okay. It isn’t something to fix or feel guilty about; it’s just something to feel gently. You’re allowed to miss me and still have a good day.",
  ),
  e(
    2,
    "Silence is just silence",
    "When I’m quiet, it isn’t a message. It isn’t a verdict on you, and it isn’t a sign you slipped out of my mind. It’s usually just a day that got louder than my phone.",
    { style: "lavender" },
  ),
  e(
    3,
    "When the quiet feels loud",
    "Some quiet hours feel bigger than others. If this is one of them, put on a song you like, open a window, and let the room fill up a little. The quiet is still only quiet.",
    { style: "dusk" },
  ),
  e(
    4,
    "Ways to miss someone well",
    "Missing me doesn’t have to be only waiting. You could record a voice note, write me something you don’t have to send, or save a story to tell me later.",
    { action: tryThis("Pick one of the three. Even the unsent one counts.") },
  ),
  e(
    5,
    "You can want more of me",
    "Wanting more time, more messages, more of me — that isn’t ‘too much’. It’s just honest. And you’re allowed to tell me about it when you’re ready.",
    { style: "lavender" },
  ),
  e(
    6,
    "Hold a moment",
    "Think of a moment between us that makes you smile — any size, even a tiny one. Hold it for ten seconds. You don’t need me in the room to borrow the feeling for a while.",
    { action: tryThis("Close your eyes, keep the memory in view, and take one slow breath.") },
  ),
  e(
    7,
    "On the days I’m hard to reach",
    "Some days I’ll be harder to reach than you’d like. That’s a limit of my day, not a measure of how much you matter.",
    { style: "cream" },
  ),
  e(
    8,
    "A good kind of ache",
    "Missing someone is uncomfortable, and I don’t want you to hurt. But I’m glad what’s between us matters enough to leave a little space when things go quiet.",
    { style: "dusk" },
  ),
  e(
    9,
    "Give the waiting a job",
    "When the waiting drags, give it something to do. A walk, a show you’ve been saving, a call with someone who makes you laugh. Missing me and living your day can happen at the same time.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    10,
    "You don’t have to be graceful about it",
    "If the distance is hard today, you can say so out loud. You don’t have to be calm or cool or understanding about it. I’d rather hear the honest version.",
    { style: "lavender" },
  ),
  e(
    11,
    "A note in your pocket",
    "If I could slip a note into your pocket right now, it would say: eat something, drink water, and be a little softer with yourself than you were this morning.",
  ),
  e(
    12,
    "Gaps aren’t empty",
    "The gaps between our conversations aren’t empty. They’re full of your own life — your friends, your small wins, your private jokes with yourself. Save some of it up and tell me later. I like hearing it.",
    { style: "cream" },
  ),
  e(
    13,
    "Phone face down",
    "If you’re watching your screen for a message, try turning it face down for a little while. A watched phone doesn’t buzz any faster. Do something small and kind for yourself instead.",
    { style: "dusk", times: ["morning", "afternoon", "evening", "night"] },
  ),
  e(
    14,
    "When missing turns into doubt",
    "Sometimes missing someone slowly turns into ‘do they miss me too?’ If you end up there, ask me instead of arguing with it alone. I’d rather answer a real question than have you carry a guess.",
    { style: "lavender" },
  ),
  e(
    15,
    "Keep something for later",
    "Think of something small you’d like to tell me about this week. Keep it in your pocket. It’ll be waiting for a moment when we can both really listen.",
    { style: "cream", action: tryThis("Jot the first few words of it down so it’s easy to find again.") },
  ),
];
