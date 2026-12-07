import { factory, goTo } from "./helpers";

const e = factory("rs", "surprises", "blush");

export const randomSurprises = [
  e(
    1,
    "A sweet compliment is waiting",
    "I left a warm compliment inside Surprises just for My lovely Honeyy ❤️😍. Go claim it — freshly rotated and straight from my heart 💗.",
    { action: goTo("Collect it", "surprises") },
  ),
  e(
    2,
    "Plant a little flower",
    "Go plant a flower in your garden inside Surprises, My Sweetudi 🌸❤️. It never wilts and keeps growing even while I’m offline 💗.",
    { style: "cream", action: goTo("Plant one", "surprises") },
  ),
  e(
    3,
    "Shake the love jar",
    "There’s a jar packed with sweet reminders waiting for My Queen 👸🥹. Give it a shake and see which loving note pops out ❤️.",
    { style: "lavender", action: goTo("Shake the jar", "surprises") },
  ),
  e(
    4,
    "A cute tiny challenge",
    "I tucked a sweet two-minute challenge inside Surprises for My Beautiful 😍. Something tiny and cozy just to brighten your hour 💗.",
    { style: "cream", action: goTo("See the challenge", "surprises") },
  ),
  e(
    5,
    "A long hug from me",
    "Even when I’m unavailable in person, My Sweet Heart 🥹💋, you can hold onto a warm hug in Surprises for as long as you want ❤️.",
    { action: goTo("Take a hug", "surprises") },
  ),
];
