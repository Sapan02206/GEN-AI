import { factory, tryThis } from "./helpers";

const e = factory("fm", "future-memories", "dusk");

export const futureMemories = [
  e(
    1,
    "A slow Sunday together",
    "I love picturing a lazy Sunday ahead with My lovely Honeyy ❤️: late breakfast, zero alarms, and conversations drifting wherever our hearts want 💗.",
  ),
  e(
    2,
    "Wandering hand in hand",
    "Imagine taking a long aimless walk together, My Sweetudi 😍, pausing whenever something catches your eye and laughing without checking the clock ❤️.",
    { style: "cream", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    3,
    "Kitchen disasters with you",
    "Someday I want us cooking a meal together, messing up the recipe slightly, and deciding it tastes amazing anyway, My Beautiful 🥰💗.",
    { style: "blush" },
  ),
  e(
    4,
    "Quiet stars above us",
    "I dream about sitting under a clear night sky with My Queen 👸🌙, phones tucked away, picking out our favourite stars together ❤️.",
    { times: ["evening", "night", "midnight"] },
  ),
  e(
    5,
    "A dream trip waiting",
    "Picture one destination you’ve always longed to visit, My Sweet Heart 🥹. Hold that daydream close — imagining our future together feels so sweet 💗.",
    { style: "lavender", action: tryThis("Picture one tiny detail of going there together someday 😍.") },
  ),
  e(
    6,
    "Movie night cuddles",
    "Blankets piled high, tasty snacks nearby, and a movie we barely watch because we’re busy talking and teasing each other, My sweet Honeyy 💋❤️.",
    { style: "blush", times: ["evening", "night"] },
  ),
  e(
    7,
    "An endless real hug",
    "Soon I want to pull My Sweetudi into a hug so long and warm that neither of us lets go until every bit of stress melts 🥹💗.",
    { style: "blush" },
  ),
  e(
    8,
    "An ordinary happy Tuesday",
    "Even doing mundane groceries, sipping tea, and chatting on a plain Tuesday sounds magical when it’s beside my best life partner ❤️😍.",
    { style: "cream" },
  ),
  e(
    9,
    "Laughing till we forget why",
    "There are still so many moments waiting ahead where we laugh until our stomachs hurt, My Queen 👸💗. Those memories are my favourite treasure 🥰.",
    { style: "lavender" },
  ),
  e(
    10,
    "Looking back fondly",
    "Months from now, we’ll look back at quiet nights like tonight and smile at how strongly we stood together, My lovely Honeyy ❤️🥹.",
    { style: "dusk", times: ["evening", "night", "midnight"] },
  ),
];
