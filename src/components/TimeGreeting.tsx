import { personalization } from "../config/personalization";
import { personalize } from "../logic/personalize";
import { timeSlot } from "../logic/time";
import type { TimeTag } from "../types";

const HERO_LINES: Record<TimeTag, string[]> = {
  morning: [
    "Good morning, My lovely Honeyy ❤️❤️. Even if I’m offline right now, my heart is waking up right beside you 💗.",
    "Morning, My Sweetudi 🥹😍. Hope today wraps you in softness — I’m still right here with you ❤️.",
    "Hey My Queen 👸💗. Taking the morning gently? Remember how loved you are right this second 🥰.",
    "Good morning, My Beautiful ❤️. Even when I can’t text straight away, you’re always my first thought 💋.",
  ],
  afternoon: [
    "Hey My lovely Honeyy ❤️❤️. Having a busy afternoon? Pause for a breath — I’m right here with you 💗.",
    "Afternoon check-in, My Sweetudi 🥹: drank water yet? My Queen 👸 deserves to be looked after ❤️.",
    "Hi My Sweet Heart 😍💗. Even when I’m away from my phone, my heart hasn’t stepped away from you for a second.",
    "Thinking of My sweet sweet Honey ❤️🥰 right now. Hope this afternoon treats my favourite person gently 💋.",
  ],
  evening: [
    "Hey My lovely Honeyy 💗🥹. The day’s winding down — come rest your heart right here with me ❤️.",
    "Evening, My Sweetudi 😍❤️. Even if I’m unavailable right now, I’m sending you the warmest hug 💋.",
    "Hi My Queen 👸💗. Whatever today felt like, you’re still the best part of my whole life 🥰.",
    "Hey My Beautiful ❤️❤️. Ready to set the heavy stuff down? I’m right beside you in spirit tonight 🥹.",
  ],
  night: [
    "It’s getting late, My lovely Honeyy 🌙❤️. Let’s slow everything down — my heart is right here beside you 💗.",
    "Hi My Sweetudi 🥹💗. Let the day loosen its grip now; even offline, I’m holding you close tonight ❤️.",
    "Hey My Sweet Heart 🌙😍. You made it through another day, My Queen 👸 — rest softly knowing you’re deeply loved 💋.",
  ],
  midnight: [
    "Still awake, My lovely Honeyy 🌙🥹? That’s okay, My Sweetudi — even in the quiet hours, I’m right here with you ❤️💗.",
    "Midnight hug for My Queen 👸🌙❤️. You don’t have to solve anything right now, My Sweet Heart 💗.",
    "Hey My sweet sweet Honey 🌙🥹. Let the night be soft on you — my heart never goes offline beside yours ❤️🥰.",
  ],
};

const HEADER_WORD: Record<TimeTag, string> = {
  morning: "Good morning",
  afternoon: "Good afternoon",
  evening: "Good evening",
  night: "It’s getting late",
  midnight: "Still awake",
};

interface Props {
  now: number;
  variant: "header" | "hero";
  cycle?: number;
}

/** Live, time-of-day-aware greeting. The header one is short; the hero one rotates every 45 minutes. */
export function TimeGreeting({ now, variant, cycle = 0 }: Props) {
  const slot = timeSlot(now);

  if (variant === "header") {
    const name = personalization.herName.trim();
    return (
      <p className="text-sm text-muted" aria-live="off">
        {HEADER_WORD[slot]}
        {name ? `, ${name}` : ""}.
      </p>
    );
  }

  const lines = HERO_LINES[slot];
  const idx = ((cycle % lines.length) + lines.length) % lines.length;
  const line = personalize(lines[idx], personalization);
  return <p className="heading text-[1.75rem] sm:text-4xl">{line}</p>;
}
