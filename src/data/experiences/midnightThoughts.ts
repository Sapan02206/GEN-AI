import { factory, goTo, tryThis } from "./helpers";

const e = factory("mt", "midnight-thoughts", "midnight");
const late = ["midnight", "night"] as const;

export const midnightThoughts = [
  e(
    1,
    "You don’t have to solve it all tonight",
    "It’s late, {nickname}. You don’t have to figure out your entire life tonight.",
    { times: [...late] },
  ),
  e(
    2,
    "Imagined isn’t real",
    "Your mind might be creating a hundred different scenarios right now. But remember, an imagined possibility is not automatically reality.",
    { times: [...late] },
  ),
  e(
    3,
    "Phone down",
    "Put your phone down for a second. Relax your shoulders. Take a slow breath. Tomorrow deserves a version of you that got some rest.",
    { times: [...late] },
  ),
  e(4, "Unanswered questions", "Not every unanswered question needs an answer tonight.", { times: [...late] }),
  e(
    5,
    "The dark exaggerates",
    "Things look bigger at night. The dark makes everything echo. Give it until morning light before you pass judgment on whatever is on your mind.",
    { times: [...late] },
  ),
  e(
    6,
    "Tired minds are harsh narrators",
    "Whatever your mind is telling you at this hour, remember it’s a tired mind talking. Tired minds are famously unkind storytellers.",
    { times: ["midnight"] },
  ),
  e(
    7,
    "The list will keep",
    "Whatever is on your worry list will be exactly where you left it tomorrow. You’re allowed to leave it there for tonight.",
    { times: [...late], action: goTo("Park it in the journal", "slow") },
  ),
  e(
    8,
    "The lonely hour",
    "If tonight feels lonely, some of that is simply the hour. Everything feels more alone while the world is asleep. That doesn’t mean you actually are.",
    { times: ["midnight"], style: "dusk" },
  ),
  e(
    9,
    "Replaying it",
    "If you’re replaying something you said or did today: it almost certainly looms larger in your head than in anyone else’s. Most people forget our awkward moments far sooner than we do.",
    { times: [...late] },
  ),
  e(
    10,
    "Something warm",
    "Is there something warm within reach? A blanket, a hoodie, a cup of something. Wrap yourself up in it. Let your body get the message that it can ease up now.",
    { times: [...late], action: tryThis("Go and find the softest thing nearby. Take your time.") },
  ),
  e(
    11,
    "Awake for no reason",
    "It’s okay to be awake and not know why. Sometimes the mind simply has leftovers from the day to sort through, and it takes its time. There’s no rush.",
    { times: ["midnight"], style: "dusk" },
  ),
  e(
    12,
    "Hand it to the morning",
    "Whatever you can’t solve tonight, write it down and hand it to the morning. Morning-you will have more light and more energy to help.",
    { times: [...late], action: goTo("Write it down", "slow") },
  ),
  e(
    13,
    "Late-night maths",
    "Your brain is terrible at maths after midnight. Odds look worse, mistakes look bigger, and other people’s silences look like verdicts. Don’t trust the calculation.",
    { times: ["midnight"] },
  ),
  e(
    14,
    "Rest counts",
    "If sleep isn’t coming, try not to turn it into a project. Lie still, close your eyes, let your body rest. Rest counts even when sleep is taking its time.",
    { times: [...late] },
  ),
  e(
    15,
    "Same sky",
    "Wherever I am tonight, we’re under the same sky — a small, slightly silly comfort, but I’ll take it. Look up if you can, even just out of a window.",
    { times: [...late], style: "dusk", action: tryThis("Find a bit of sky from a window or a doorway, even if there are no stars.") },
  ),
  e(
    16,
    "Lower the light",
    "Dim your screen a little. Switch off the brightest light in the room. Your eyes will thank you, and your mind usually follows.",
    { times: [...late] },
  ),
  e(
    17,
    "Not at midnight",
    "Midnight is a terrible time to evaluate your life. It’s like reviewing a film before the credits have even rolled.",
    { times: ["midnight"] },
  ),
  e(
    18,
    "Tomorrow isn’t asking much",
    "Tomorrow isn’t asking you to be perfect. It only asks you to show up, and that’s easier when you’ve rested.",
    { times: [...late], style: "dusk" },
  ),
  e(
    19,
    "A middle-of-the-night check-in",
    "Just checking in with you in the middle of the night. Whatever today was, it’s over now. You don’t have to carry all of it into tomorrow.",
    { times: ["midnight"], style: "dusk" },
  ),
  e(
    20,
    "Quiet sounds",
    "Listen for the quietest sound you can hear — a fan, a far-off vehicle, your own breathing. Follow it for a few breaths. The night is quieter than your thoughts are making it.",
    { times: [...late], action: tryThis("Follow one quiet sound for five slow breaths.") },
  ),
];
