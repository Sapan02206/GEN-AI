import type { CategoryId, Experience } from "../../types";
import { beforeYouSleep } from "./beforeYouSleep";
import { breathe } from "./breathe";
import { futureMemories } from "./futureMemories";
import { littleReminders } from "./littleReminders";
import { midnightThoughts } from "./midnightThoughts";
import { missMe } from "./missMe";
import { noteForYourself } from "./noteForYourself";
import { openWhen } from "./openWhen";
import { overthinking } from "./overthinking";
import { randomSurprises } from "./randomSurprises";
import { smileALittle } from "./smileALittle";
import { thingsIWantYouToKnow } from "./thingsIWantYouToKnow";

export const experiences: Experience[] = [
  ...littleReminders,
  ...missMe,
  ...midnightThoughts,
  ...overthinking,
  ...breathe,
  ...thingsIWantYouToKnow,
  ...smileALittle,
  ...futureMemories,
  ...noteForYourself,
  ...openWhen,
  ...randomSurprises,
  ...beforeYouSleep,
];

export const categoryLabels: Record<CategoryId, string> = {
  "little-reminders": "Little Reminders",
  "miss-me": "When You Miss Me",
  "midnight-thoughts": "Midnight Thoughts",
  overthinking: "Overthinking? Read This.",
  breathe: "Breathe, Everything Is Okay.",
  "things-i-want-you-to-know": "Things I Want You To Know",
  smile: "Smile A Little",
  "future-memories": "Future Memories",
  "note-for-yourself": "A Note For Yourself",
  "open-when": "Open When…",
  surprises: "Random Little Surprises",
  "before-sleep": "Before You Sleep",
};
