import { factory, goTo, tryThis } from "./helpers";

const e = factory("ny", "note-for-yourself", "lavender");

export const noteForYourself = [
  e(
    1,
    "Three tiny wins today",
    "Write down three small things you managed today, My lovely Honeyy ❤️: drinking water, answering one message, surviving a tough hour. Tiny wins matter deeply 💗.",
    { action: goTo("Write them down", "slow") },
  ),
  e(
    2,
    "Say this out loud, My Sweetudi",
    "Whisper this gently: ‘I’m doing my best with what I carry today, and that’s enough.’ Even if doubt argues, let your heart hear it, My Sweet Heart 🥹❤️.",
    { style: "blush" },
  ),
  e(
    3,
    "Unshakeable worth",
    "Your value isn’t a daily score that drops when you rest, My Queen 👸💗. You remain precious, loyal, and deeply adored every single day ❤️.",
  ),
  e(
    4,
    "Three things I adore in you",
    "Name three things you appreciate about yourself right now, My Beautiful 😍 — your loyal heart, your patience, your warm smile. Believe every word 💗.",
    { style: "cream", action: tryThis("Repeat those three kind truths slowly to yourself 🥹.") },
  ),
  e(
    5,
    "Next year’s perspective",
    "Imagine yourself a year ahead looking back at this afternoon, My sweet Honeyy ❤️. She’d wrap you in a hug and tell you how proud she is 💗.",
    { style: "dusk" },
  ),
  e(
    6,
    "Protect your peace fiercely",
    "Saying no, logging off early, or choosing quiet over drama isn’t selfish, My Sweetudi 🥰. Protecting your gentle heart keeps your light bright ❤️.",
    { style: "blush" },
  ),
  e(
    7,
    "Your needs deserve space",
    "Wanting hugs, reassurance, quiet rest, or honest time together never requires an apology, My Sweet Heart 💗. Your feelings are completely valid ❤️.",
  ),
  e(
    8,
    "Mistakes don’t erase you",
    "Slipping up is just a moment, never your identity, My Queen 👸🥹. You can cringe at a mistake and still be the sweetest partner in the world 💗.",
    { style: "cream" },
  ),
  e(
    9,
    "Clap for invisible courage",
    "Getting through exhausting days when nobody is watching takes real bravery, My lovely Honeyy ❤️❤️. Give yourself credit for every quiet step you took 😍.",
    { style: "blush", action: tryThis("Put one hand over your heart and say ‘well done’ 💋.") },
  ),
  e(
    10,
    "Write yourself my kindness",
    "Write a short note to yourself using the loving tone I use with you, My Beautiful 💗. Seeing kindness in your own words feels surprisingly healing 🥹.",
    { action: goTo("Open the journal", "slow") },
  ),
];
