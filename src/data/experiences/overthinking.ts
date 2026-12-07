import { factory, goTo, tryThis } from "./helpers";

const e = factory("ot", "overthinking", "lavender");

export const overthinking = [
  e(
    1,
    "Facts on one side, guesses on the other",
    "Ask your thought two questions: what do I actually know, and what am I filling in? Put the facts on one side and the guesses on the other. Most of the heavy stuff tends to live on the guess side.",
    { action: goTo("Sort it out", "slow") },
  ),
  e(
    2,
    "A gap isn’t a statement",
    "A late reply, a short text, a quiet day — these are gaps, not statements. Your mind may be filling in the missing part in its harshest handwriting.",
  ),
  e(
    3,
    "The worst case isn’t the only case",
    "When your mind hands you the worst-case version, ask it to bring the in-between versions too. There are usually a dozen quieter outcomes it forgot to mention.",
    { style: "dusk" },
  ),
  e(
    4,
    "Loud isn’t the same as accurate",
    "A thought showing up again and again doesn’t make it truer. It just makes it familiar.",
  ),
  e(
    5,
    "The rehearsal trap",
    "You might be rehearsing a conversation that hasn’t happened yet. The real one will probably go differently, with a real person who is also capable of being kind.",
    { style: "blush" },
  ),
  e(
    6,
    "Anxious isn’t wrong",
    "Feeling anxious doesn’t mean you’re being dramatic or weak. It usually means something matters to you and your mind is trying to protect it, a little clumsily.",
    { style: "blush" },
  ),
  e(
    7,
    "One thread at a time",
    "Overthinking loves to merge ten different worries into one giant fog. Pick the single smallest thread and let the others wait for now.",
    { action: tryThis("Write the smallest worry down in one short sentence. Just that one.") },
  ),
  e(
    8,
    "Nobody can read minds",
    "You can’t read my mind, and I can’t read yours. That’s exactly why I’d rather you ask than guess what I’m thinking.",
    { style: "blush" },
  ),
  e(
    9,
    "Step off the carousel",
    "If you’re going in circles, notice that you’re going in circles. That noticing is already the first step out. You don’t have to win the argument — just get off the ride.",
    { style: "dusk" },
  ),
  e(
    10,
    "Slow it down on paper",
    "Thoughts circle faster inside the head than they do on a page. Write the worry down and look at it from outside. It’s often shorter than it felt.",
    { action: goTo("Open the journal", "slow") },
  ),
  e(
    11,
    "A problem or a feeling?",
    "Is there something you can do about this today? If yes, name the first small step. If not, then it may be less a problem to solve than a feeling to sit with and be kind to.",
  ),
  e(
    12,
    "Past, future, imagination",
    "Check where your thoughts are living. In the past, which you can’t change? In the future, which hasn’t arrived? Or in imagination, which isn’t real yet? Then look at right now: what is actually happening?",
    { style: "dusk" },
  ),
  e(
    13,
    "Question the doubt",
    "Doubt gets to be questioned too. When it tells you something unkind, politely ask it for evidence.",
  ),
  e(
    14,
    "Thoughts are like buses",
    "Thoughts arrive like buses. You don’t have to get on every one. Some can pull in, stop for a moment, and drive away without you.",
    { style: "cream" },
  ),
  e(
    15,
    "What would you say to her?",
    "If a friend told you this exact worry, what would you say to her? Try saying that to yourself, in the same tone.",
    { style: "blush" },
  ),
  e(
    16,
    "Give the worry a timer",
    "Set a timer for fifteen minutes and let the worry speak fully. When the timer ends, it’s off the clock until later. It’s surprisingly effective at keeping it from taking over the whole day.",
    { action: tryThis("Fifteen minutes, one worry, then something gentle afterwards.") },
  ),
  e(
    17,
    "Body first",
    "Overthinking often rides on a body that’s tired, hungry or tense. Look after the body first. The thoughts usually lighten a notch.",
  ),
  e(
    18,
    "It’s rarely all about you",
    "Someone’s short reply or distant tone usually has a whole backstory you can’t see. It’s rarely about you as much as the anxious mind insists.",
    { style: "dusk" },
  ),
  e(
    19,
    "Swap ‘should’ for ‘could’",
    "Notice the ‘shoulds’: I should be over this, I should have said that. Try swapping ‘should’ for ‘could’ and see whether it feels any lighter.",
    { style: "cream" },
  ),
  e(
    20,
    "Press pause",
    "You’re allowed to press pause on a thought and say, ‘I’ll come back to you later.’ It doesn’t vanish forever. It just waits its turn.",
    { style: "dusk" },
  ),
];
