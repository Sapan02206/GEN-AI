import { personalization } from "../config/personalization";
import { composeGreeting } from "../data/loveEngine";
import { personalize } from "../logic/personalize";
import { timeSlot } from "../logic/time";
import type { TimeTag } from "../types";

const HERO_LINES: Record<TimeTag, string[]> = {
  morning: [
    "Good morning, My lovely Honeyy ❤️❤️. Even if I’m offline right now, my heart is waking up right beside you 💗.",
    "Morning, My Sweetudi 🥹😍. Hope today wraps you in softness — I’m still right here with you ❤️.",
    "Hey My Queen 👸💗. Taking the morning gently? Remember how deeply loved you are right this second 🥰.",
    "Good morning, My Beautiful ❤️. Even when I can’t text straight away, you’re always my first thought 💋.",
    "Wake up smiling, My sweet sweet Honey 😍💗. You made my whole life brighter just by being in it ❤️.",
    "Sending morning hugs and kisses 💋💋 to My Sweet Heart 🥹 — have a soft, gentle start today.",
    "Morning, My lovely Honeyy 💗. No rush today; my heart is cheering quietly for you every hour ❤️.",
    "Hey My Sweetudi ❤️❤️. Remember you are loyal, precious, and loved beyond words this morning 😍.",
  ],
  afternoon: [
    "Hey My lovely Honeyy ❤️❤️. Having a busy afternoon? Pause for a breath — I’m right here with you 💗.",
    "Afternoon check-in, My Sweetudi 🥹: drank water yet? My Queen 👸 deserves to be looked after ❤️.",
    "Hi My Sweet Heart 😍💗. Even when I’m away from my phone, my heart hasn’t stepped away from you for a second.",
    "Thinking of My sweet sweet Honey ❤️🥰 right now. Hope this afternoon treats my favourite person gently 💋.",
    "Midday reminder for My Beautiful 😍: you proved real, loyal love exists, and I’m endlessly thankful for you ❤️.",
    "Taking a small break, My Sweetudi 💗? Sit comfortably and feel my arms hugging you across the afternoon 🥹.",
    "Hey My Queen 👸❤️. Whatever feels tiring right now won’t last — I’m still right beside you in heart 🥰.",
    "Sending afternoon forehead kisses 💋💋 to My lovely Honeyy ❤️. Keep smiling softly for me 💗.",
  ],
  evening: [
    "Hey My lovely Honeyy 💗🥹. The day’s winding down — come rest your heart right here with me ❤️.",
    "Evening, My Sweetudi 😍❤️. Even if I’m unavailable right now, I’m sending you the warmest hug 💋.",
    "Hi My Queen 👸💗. Whatever today felt like, you’re still the best part of my whole life 🥰.",
    "Hey My Beautiful ❤️❤️. Ready to set the heavy stuff down? I’m right beside you in spirit tonight 🥹.",
    "Good evening, My sweet sweet Honey 😍. Hope you get cozy tea, a soft blanket, and zero stress tonight 💗.",
    "The sky is turning evening-soft, My Sweet Heart ❤️ — perfect time to remember how deeply you’re loved 💋.",
    "You did more than enough today, My Sweetudi 🥹💗. Let me hold your tired heart gently this evening ❤️.",
    "Evening kisses for My Queen 👸❤️❤️. Even offline, my mind keeps wandering straight back to you 😍.",
  ],
  night: [
    "It’s getting late, My lovely Honeyy 🌙❤️. Let’s slow everything down — my heart is right here beside you 💗.",
    "Hi My Sweetudi 🥹💗. Let the day loosen its grip now; even offline, I’m holding you close tonight ❤️.",
    "Hey My Sweet Heart 🌙😍. You made it through another day, My Queen 👸 — rest softly knowing you’re deeply loved 💋.",
    "Night is settling in, My Beautiful 🌙💗. Drop every heavy worry outside and curl up warmly ❤️.",
    "Thinking of My sweet sweet Honey tonight 🥹❤️. Thank you for being my peace through every day.",
    "Let tonight feel gentle on your heart, My Sweetudi 🌙🥰. Even offline, my love stays close to you 💗.",
  ],
  midnight: [
    "🌙 12:00 Night · Still awake, My lovely Honeyy 🥹? Even in the quiet midnight hours, I’m right here holding you ❤️💗.",
    "🌙 12:00 Night · Special midnight hug for My Queen 👸❤️. You don’t have to solve anything under the dark sky 💗.",
    "🌙 12:00 Night · Hey My sweet sweet Honey 🥹. My heart never sleeps on loving you — I’m right beside you all night ❤️🥰.",
    "🌙 12:00 Night · Looking at the midnight moon, My Sweetudi 😍? Same sky above us, same heart beating for you ❤️💋.",
    "🌙 12:00 Night · Sleepy eyes or loud thoughts, My Sweet Heart 💗? Rest against my imaginary shoulder tonight 🥹❤️.",
    "🌙 12:00 Night · You’re my midnight Queen 👸❤️ — deeply loved, deeply understood, never alone for a second 💗💋.",
  ],
};

const HEADER_WORD: Record<TimeTag, string> = {
  morning: "Good morning",
  afternoon: "Good afternoon",
  evening: "Good evening",
  night: "It’s getting late",
  midnight: "12:00 Midnight · Still awake",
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
  const raw = cycle >= 0 && cycle < lines.length ? lines[cycle] : composeGreeting(slot, cycle);
  const line = personalize(raw, personalization);
  return <p className="heading text-[1.75rem] sm:text-4xl">{line}</p>;
}
