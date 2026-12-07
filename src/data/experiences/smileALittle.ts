import { factory, tryThis } from "./helpers";

const e = factory("sm", "smile", "cream");

export const smileALittle = [
  e(
    1,
    "Royal smile inspection",
    "Excuse me, My Queen 👸😍 — an invisible pigeon outside just reported that you look extra cute when you smile. Please cooperate immediately ❤️.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    2,
    "Boyfriend weather report",
    "Today’s forecast for My lovely Honeyy 💗: soft skies, 100% chance of being deeply adored even while I’m offline, plus scattered snacks later 😍.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    3,
    "Mandatory water & kiss order",
    "Official notice from your partner: My Sweetudi ❤️ must drink a sip of water, drop her shoulders, and accept three imaginary cheek kisses 💋💋💋.",
    { action: tryThis("Water sipped. Kisses received. Very official 🥰.") },
  ),
  e(
    4,
    "Unanimous cuddle ruling",
    "A council of sleepy kittens just voted that My Beautiful 🥹 deserves a cozy blanket, zero stress, and unlimited pampering today 💗.",
    { style: "lavender" },
  ),
  e(
    5,
    "Ten-second silly shake",
    "Shake both hands out like you’re flinging water off them for ten seconds, My Sweet Heart 😂❤️. Ridiculous? Yes. Instantly lighter? Also yes 💗.",
    { style: "blush", action: tryThis("Ten seconds of wiggling for My Queen 👸!") },
  ),
  e(
    6,
    "Snack mood question",
    "If your mood right now were a dessert or snack, My sweet Honeyy 😍, which one would it be? Whatever you picked deserves an extra serving ❤️.",
    { times: ["morning", "afternoon", "evening"] },
  ),
  e(
    7,
    "Sneaky smile mission",
    "Plot twist: even from offline mode, I just made the corners of My Sweetudi’s mouth twitch upward a tiny bit 🥹💗. Mission accomplished 💋.",
    { style: "blush" },
  ),
  e(
    8,
    "Sweetness science fact",
    "Verified fact: nobody in history ever regretted taking a warm tea break while thinking about how much her boyfriend loves her, My Beautiful ❤️😍.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    9,
    "Lifetime Queen trophy",
    "And the trophy for ‘Sweetest, Most Loyal Girl in This Generation’ goes straight to… My Queen 👸❤️❤️. Please accept with a proud little nod 🥰.",
    { style: "cream" },
  ),
  e(
    10,
    "Water your cute self",
    "Your lovely body runs on water and affection, My Sweet Heart 💧💗. I’m handling the affection part right here — go grab a fresh glass from the tap ❤️!",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
];
