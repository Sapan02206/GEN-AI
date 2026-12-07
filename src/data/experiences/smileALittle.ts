import { factory, tryThis } from "./helpers";

const e = factory("sm", "smile", "cream");

export const smileALittle = [
  e(
    1,
    "A pep talk from a pigeon",
    "Imagine a pigeon on a window ledge, head tilted, looking at you and thinking: ‘She’s doing great, honestly.’ That’s it. That’s the whole message.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    2,
    "Today’s forecast",
    "Mostly cloudy thoughts, with a strong chance of someone being glad you exist and light, scattered snacks later in the evening.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    3,
    "Official notice",
    "This is an official notice that you are required to drink some water and take one dramatic sigh. Compliance is voluntary but strongly encouraged.",
    { action: tryThis("Water. Sigh. Done. Very official.") },
  ),
  e(
    4,
    "The cat council",
    "A council of invisible cats has met and voted unanimously: you deserve a nap, a blanket, and zero emails. The decision is final and cannot be appealed.",
    { style: "lavender" },
  ),
  e(
    5,
    "Wiggle challenge",
    "Shake out your hands like you’ve just washed them and can’t find a towel. Ten seconds. It’s completely ridiculous and it works better than it should.",
    { style: "blush", action: tryThis("Ten seconds of wiggling. Bonus points for a silly noise.") },
  ),
  e(
    6,
    "A very serious question",
    "If your mood were a snack today, which one would it be? Whatever your answer is, it deserves a second helping of kindness.",
    { times: ["morning", "afternoon", "evening"] },
  ),
  e(
    7,
    "Plot twist",
    "Plot twist: you read this and smiled, even a little. Mission accomplished. Please enjoy the rest of your day.",
    { style: "blush" },
  ),
  e(
    8,
    "Fun fact (unverified)",
    "Fun fact: I have never met a single person who regretted taking a snack break. Source: me, entirely made up, but I stand by it.",
    { style: "lavender", times: ["morning", "afternoon", "evening"] },
  ),
  e(
    9,
    "Tiny awards ceremony",
    "And the award for ‘Still Here, Still Trying’ goes to… you. Please accept it with a small, humble nod. There will be no speech, but there will be tea.",
    { style: "cream" },
  ),
  e(
    10,
    "The dramatic hydration reminder",
    "Your body is mostly water and also mostly feelings, and only one of those can be topped up with a glass from the tap. Go on. Be a plant for a minute.",
    { style: "blush", times: ["morning", "afternoon", "evening"] },
  ),
];
