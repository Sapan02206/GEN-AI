import { factory, goTo } from "./helpers";

const e = factory("rs", "surprises", "blush");

export const randomSurprises = [
  e(
    1,
    "A compliment is waiting",
    "There’s a compliment in the Surprises section with your name on it. Go and collect it. It’s free and there’s no catch.",
    { action: goTo("Collect it", "surprises") },
  ),
  e(
    2,
    "Plant a flower",
    "Go and plant a little flower in the garden over in Surprises. It doesn’t need watering and it won’t ever wilt, so it’s the lowest-maintenance gift imaginable.",
    { style: "cream", action: goTo("Plant one", "surprises") },
  ),
  e(
    3,
    "Shake the jar",
    "There’s a jar of little reminders waiting in Surprises. Give it a shake and see which one falls out. It’s usually the one you needed.",
    { style: "lavender", action: goTo("Shake the jar", "surprises") },
  ),
  e(
    4,
    "A tiny dare",
    "I have a very small, very doable challenge for you. It takes less than two minutes and nobody has to know you did it.",
    { style: "cream", action: goTo("See the challenge", "surprises") },
  ),
  e(
    5,
    "A hug, delivered digitally",
    "I can’t be there in person, but you can still collect a hug. It lasts exactly as long as you hold on.",
    { action: goTo("Take a hug", "surprises") },
  ),
];
