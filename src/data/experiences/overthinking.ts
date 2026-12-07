import { factory, goTo, tryThis } from "./helpers";

const e = factory("ot", "overthinking", "lavender");

export const overthinking = [
  e(
    1,
    "Facts vs guesses, My Sweetudi",
    "Ask your anxious thought two questions, My lovely Honeyy ❤️: what is proven fact, and what is fear guessing? Almost every painful worry sits on the guess side 💗.",
    { action: goTo("Sort it out", "slow") },
  ),
  e(
    2,
    "Quiet isn’t a hidden message",
    "A delayed reply or offline afternoon is simply a quiet hour — not rejection, My Sweet Heart 🥹. Don’t let worry rewrite my silence in harsh ink ❤️.",
  ),
  e(
    3,
    "Beyond the worst scenario",
    "When panic hands you the bleakest story, My Queen 👸, demand it show the gentler, ordinary reasons too — usually the truth is far softer 💗.",
    { style: "dusk" },
  ),
  e(
    4,
    "Repetition doesn’t mean truth",
    "Just because a scary thought keeps knocking loudly doesn’t make it accurate, My Beautiful 😍. Familiarity isn’t proof — breathe and let it pass ❤️.",
  ),
  e(
    5,
    "Stop rehearsing future fights",
    "You might be practicing an argument in your head that won’t even happen, My sweet Honeyy 💗. Real conversations between us come with love and understanding 🥹.",
    { style: "blush" },
  ),
  e(
    6,
    "Caring deeply feels intense",
    "Feeling anxious doesn’t mean you’re dramatic, My Sweetudi ❤️. It just means your loyal heart cares deeply about protecting what matters to you 💗.",
    { style: "blush" },
  ),
  e(
    7,
    "Untangle just one thread",
    "Overthinking twists ten small doubts into one giant cloud, My Sweet Heart 🥹. Pick the tiniest single question and let the remaining nine wait calmly ❤️.",
    { action: tryThis("Write one short sentence naming only the smallest worry 💗.") },
  ),
  e(
    8,
    "Ask me instead of guessing",
    "Neither of us reads minds, My Queen 👸❤️. Whenever you wonder what I’m thinking while offline, ask me directly when I return — never suffer alone with guesses 💋.",
    { style: "blush" },
  ),
  e(
    9,
    "Step off the spinning wheel",
    "Catching yourself circling the same fear is already half the escape, My lovely Honeyy 💗. You don’t need to win the mental debate — simply step off the ride ❤️.",
    { style: "dusk" },
  ),
  e(
    10,
    "Put circling thoughts on paper",
    "Ideas sprint endlessly inside a tired head yet look surprisingly small on paper, My Beautiful 😍. Write the worry out and watch it shrink 🥹.",
    { action: goTo("Open the journal", "slow") },
  ),
  e(
    11,
    "Actionable or just heavy?",
    "Can you take one concrete step on this today, My Sweetudi 💗? If yes, take it; if not, treat it as a tender feeling needing kindness rather than solving ❤️.",
  ),
  e(
    12,
    "Come back to right now",
    "Check where your attention drifted, My Sweet Heart ❤️: yesterday’s regret, tomorrow’s fear, or an imaginary movie? Right this second, you are safe and loved 💗.",
    { style: "dusk" },
  ),
  e(
    13,
    "Cross-examine your doubt",
    "Doubt loves acting like an expert judge without showing proof, My Queen 👸. Ask it calmly for actual evidence — watch how fast it goes quiet 🥹.",
  ),
  e(
    14,
    "Let some thoughts pass by",
    "Thoughts pull up like city buses, My sweet Honeyy 💗. You don’t have to board every single one — let anxious ones roll past the stop ❤️.",
    { style: "cream" },
  ),
  e(
    15,
    "Comfort yourself like a friend",
    "If someone dear came crying with this exact worry, My Beautiful 😍, what gentle words would you offer her? Speak that same warmth to yourself now 💗.",
    { style: "blush" },
  ),
  e(
    16,
    "Put a timer on worry",
    "Give the worry fifteen minutes on a timer, My Sweetudi 🥹. Once the bell rings, gently close it until later and reclaim the rest of your day ❤️.",
    { action: tryThis("Fifteen minutes max, then treat yourself to something comforting 💗.") },
  ),
  e(
    17,
    "Care for your body first",
    "Spiralling thoughts love latching onto a hungry, tense, or exhausted body, My Sweet Heart ❤️. Eat something warm, sip water, and watch the fog lift slightly 🥰.",
  ),
  e(
    18,
    "Not every tone is about you",
    "When someone sounds short or distracted, My Queen 👸, they’re usually carrying invisible stress of their own — rarely anger directed at you 💗.",
    { style: "dusk" },
  ),
  e(
    19,
    "Drop the harsh ‘shoulds’",
    "Notice sentences starting with ‘I should’ve’, My lovely Honeyy ❤️. Trade ‘should’ for ‘could’ and feel how quickly that pressure softens 🥹.",
    { style: "cream" },
  ),
  e(
    20,
    "Press pause gently",
    "You’re allowed to hit pause on any spiral and whisper, ‘Later,’ My Beautiful 💗. Even while I’m offline, I’m rooting for your peace right here ❤️.",
    { style: "dusk" },
  ),
];
