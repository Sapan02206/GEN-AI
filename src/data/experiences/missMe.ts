import { factory, tryThis } from "./helpers";

const e = factory("mm", "miss-me", "blush");

export const missMe = [
  e(
    1,
    "Missing isn’t a problem, My lovely Honeyy ❤️",
    "If you’re missing me right now, My Sweetudi 💗, let yourself feel it gently. Even while I’m offline, my heart stays right beside you — you never have to hide how much you care.",
  ),
  e(
    2,
    "Offline phone, connected heart",
    "When I’m quiet on messages, it isn’t distance between us, My Sweet Heart 🥹. Usually life got noisy or I can’t reach my phone, while you’re still sitting right inside my thoughts ❤️.",
    { style: "lavender" },
  ),
  e(
    3,
    "When the quiet feels loud",
    "Some quiet hours stretch longer than we want, My Beautiful 😍. Put on a song that comforts you, open a window, and feel me holding your hand across the quiet 💗.",
    { style: "dusk" },
  ),
  e(
    4,
    "Save a tiny piece for later",
    "Missing me doesn’t have to mean just staring at the screen, My Queen 👸❤️. Jot down a funny thought, record a quick voice clip, or save a story to tell me soon.",
    { action: tryThis("Pick one tiny thing from your hour to share with me later 🥹.") },
  ),
  e(
    5,
    "Wanting more closeness is sweet",
    "Wanting more replies, more time, and more of me isn’t ‘too much’, My sweet Honeyy 💗. It shows how real your love is — and I adore that honesty in you 😍.",
    { style: "lavender" },
  ),
  e(
    6,
    "Borrow a warm memory",
    "Think back to a moment when we laughed until our cheeks hurt, My Sweetudi ❤️. Keep that memory close for ten slow seconds — my warmth is still right there with you 🥰.",
    { action: tryThis("Close your eyes, picture my smile, and take one calm breath 💋.") },
  ),
  e(
    7,
    "Hard to reach, easy to love",
    "Some days I’m tied up and unavailable longer than I’d ever choose, My Sweet Heart 💗. That’s only a limit of my schedule — never a measure of how deeply I adore you ❤️.",
    { style: "cream" },
  ),
  e(
    8,
    "Thankful you care this much",
    "I hate seeing you ache when we’re apart, My Beautiful 🥹. Yet knowing what we built means enough to leave a soft space when things go silent makes me so grateful for you ❤️.",
    { style: "dusk" },
  ),
  e(
    9,
    "Give the waiting something cozy",
    "While I’m busy, treat yourself kindly, My Queen 👸💗: take a walk, watch a comfort show, or call someone who makes you laugh. Living your day and loving me go hand in hand 😍.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    10,
    "Tell me the honest version",
    "If the gap felt tough today, don’t pretend you’re fine, My lovely Honeyy ❤️. You don’t have to act cool — I’d much rather listen to your real heart when I return 🥹.",
    { style: "lavender" },
  ),
  e(
    11,
    "A kiss slipped into your pocket 💋",
    "If I could tuck a note into your pocket right now, My Sweetudi 💗, it would read: eat properly, drink water, and be extra gentle with my favourite girl today 🥰.",
  ),
  e(
    12,
    "Between our chats",
    "The hours between our conversations belong to your world too — your small wins, random thoughts, and silly jokes, My Sweet Heart ❤️. Collect them up so I can hear all about it later 😍.",
    { style: "cream" },
  ),
  e(
    13,
    "Rest the screen for a minute",
    "Watching a quiet screen only makes minutes crawl slower, My Beautiful 💗. Turn your phone face down for a bit, stretch your shoulders, and let my heart keep you company instead 🥹.",
    { style: "dusk", times: ["morning", "afternoon", "evening", "night"] },
  ),
  e(
    14,
    "Never argue with doubt alone",
    "Sometimes missing someone slowly morphs into worrying whether they miss you back, My Queen 👸❤️. Ask me straight when I’m free instead of fighting imagined doubts — yes, I miss you terribly 💋.",
    { style: "lavender" },
  ),
  e(
    15,
    "Waiting for our next talk",
    "Keep one small detail from today tucked away for me, {nickname} 🥰. Even offline right now, I’m looking forward to listening closely the moment both of us are free 💗.",
    { style: "cream", action: tryThis("Write down a couple words so you remember to tell me ❤️.") },
  ),
];
