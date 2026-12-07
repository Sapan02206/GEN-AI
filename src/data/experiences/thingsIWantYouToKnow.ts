import { factory, goTo } from "./helpers";

const e = factory("tw", "things-i-want-you-to-know", "blush");

export const thingsIWantYouToKnow = [
  e(
    1,
    "You’re not too much",
    "You are not too much. Your feelings aren’t too many, your questions aren’t too frequent, and your needs aren’t too heavy. If anyone has ever made you feel that way, they were wrong about you.",
  ),
  e(
    2,
    "Never an inconvenience",
    "Reaching out to me isn’t an inconvenience, even on the days I can’t answer straight away. I’d rather hear from you late than not at all.",
    { style: "lavender" },
  ),
  e(
    3,
    "Feelings welcome",
    "Whatever you’re feeling is welcome here: the soft ones, the messy ones, the ones that don’t make sense yet. You don’t have to tidy them up before you show them to me.",
  ),
  e(
    4,
    "Proud of the unseen things",
    "I’m proud of you for the things nobody applauds: getting up when it was hard, trying again after a rough day, being kind when you were exhausted.",
    { style: "cream" },
  ),
  e(
    5,
    "Ask for reassurance",
    "You’re allowed to ask me for reassurance. Needing to hear something kind isn’t weakness or neediness. It’s just a person being a person, and I’m glad to give it.",
    { style: "lavender" },
  ),
  e(
    6,
    "Caring isn’t a chore",
    "Caring about you doesn’t feel like a duty I’m performing. It’s something I’d choose again on an ordinary day.",
  ),
  e(
    7,
    "Not tied to productivity",
    "Your worth isn’t tied to how much you got done today. A day of doing almost nothing doesn’t shrink you.",
    { style: "cream" },
  ),
  e(
    8,
    "I notice the effort",
    "I notice the effort you put into the people around you and into your own life, even when it doesn’t come with credit. It matters, and so do you.",
    { style: "lavender" },
  ),
  e(
    9,
    "More than one place to land",
    "Part of caring about someone is wanting them to have more than one safe place: friends, family, sleep, music, quiet, and themselves. I’m glad I’m one of your places, and I’m glad you have others too.",
    { style: "dusk", action: goTo("Read a letter", "letters") },
  ),
  e(
    10,
    "I like making you smile",
    "I really do enjoy making you smile. It’s one of my favourite outcomes of any day, even a day when I only manage a small attempt.",
  ),
  e(
    11,
    "Tell me when I’ve hurt you",
    "If something I’ve done has hurt you, you can tell me. I’d rather hear it, even if it’s awkward, than have you quietly swallow it.",
    { style: "lavender" },
  ),
  e(
    12,
    "No test to pass",
    "You don’t have to pass anything with me. There’s no performance, and there are no right answers. You can just be here as you are.",
    { style: "cream" },
  ),
  e(
    13,
    "Your needs are real",
    "Wanting reassurance, space, time, quiet, company — you’re allowed to have needs, and you’re allowed to say them out loud.",
  ),
  e(
    14,
    "A hard day doesn’t change how I see you",
    "A bad day doesn’t rewrite who you are. I can see you struggling and still see everything else about you at the same time.",
    { style: "lavender" },
  ),
  e(
    15,
    "Thank you for trusting me",
    "Thank you for trusting me with the real version of how you feel. I know it isn’t always easy to show, and I don’t take it lightly.",
  ),
];
