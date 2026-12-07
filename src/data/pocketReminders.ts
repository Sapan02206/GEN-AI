import type { Phase } from "../logic/time";
import { composePocketReminders } from "./loveEngine";

/**
 * Short, pocket-sized reminders in a warm, loving voice.
 * - Daytime / evening cycles across 8 distinct batches (48 reminders) so repeats stay rare.
 * - At 12:00 night (`phase === "midnight"`), serves special midnight love reminders (18 total).
 */
export const pocketReminders: string[] = [
  // Batch 0
  "My lovely Honeyy ❤️, even if I’m offline right now, my heart is sitting right beside you.",
  "Unclench your jaw, My Sweetudi 💗. Drop your shoulders. You’re deeply loved.",
  "You don’t have to carry everything alone, My Sweet Heart 🥹 — I’m still right here with you.",
  "Drink some water, My Beautiful 😍. Taking care of yourself is taking care of my favourite person.",
  "Even when my phone is quiet, My Queen 👸, you never leave my thoughts for a second.",
  "A scary thought is just a guess, My sweet Honeyy 💗. Wait for what’s real between us.",

  // Batch 1
  "Hey My Sweet Heart ❤️❤️, pause for one slow breath — feel my hand holding yours even from afar.",
  "My lovely Honeyy 🥹, you made my life special just by being your sweet, genuine self.",
  "When I’m not available to reply fast, My Queen 👸💗, it’s only life keeping me busy — never my heart.",
  "Be as gentle with yourself today as you always are with me, My Sweetudi 😍.",
  "Nothing needs to be solved in the next five minutes, My Beautiful ❤️.",
  "You proved to me that real loyalty exists in this generation 🥹💗. Never forget your worth.",

  // Batch 2
  "My Queen 👸❤️❤️, whatever felt heavy today, you don’t have to hold it all by yourself.",
  "Every single day I’m thankful for your patience and your sweet heart, My Sweetudi 🥹💗.",
  "If your mind gets loud while I’m away, My lovely Honeyy 😍, remember how real our bond is.",
  "Soften your forehead, take one deep breath, and accept this forehead kiss from me 💋❤️.",
  "You’re my best life partner, My Beautiful 🥰 — messy days and tired days included.",
  "One tiny step at a time, My Sweet Heart 💗. Even resting counts today.",

  // Batch 3
  "My Sweetudi 💗🥹, you are loved on your brightest mornings and your quietest nights.",
  "Don’t let an anxious minute make you forget how loyal and special you are, My Queen 👸❤️.",
  "Even when I can’t pick up right away, My lovely Honeyy 😍, my heart is always tuned to you.",
  "Say something kind to yourself right now, My Sweet Heart 🥰 — you deserve the world.",
  "Thank you for staying and understanding even through hard days, My Beautiful 💗❤️.",
  "I’m still right there with you in spirit, holding you close, My sweet sweet Honey 👸💗.",

  // Batch 4
  "Hey My Beautiful 😍❤️, did you smile even a little today? If not, here’s three kisses 💋💋💋.",
  "You’re the rarest, sweetest soul I’ve ever met in my life, My Sweetudi 🥹💗.",
  "Even if my screen is offline for hours, My lovely Honeyy ❤️, my love never drops a single percent.",
  "Stop being harsh on yourself, My Queen 👸 — you’re doing way better than you think🥰.",
  "Whenever you miss me, close your eyes for five seconds and feel me hugging you tight, My Sweet Heart ❤️.",
  "Thank you for proving me wrong and showing me what true understanding feels like 🥹💗.",

  // Batch 5
  "My sweet sweet Honey ❤️❤️, you don’t have to earn my care by having a perfect day.",
  "Grab a cozy snack or a glass of water, My Sweetudi 😍 — look after my favourite girl!",
  "No fight or hard day ever erased how thankful I am to have My Queen 👸💗.",
  "Let go of whatever made you frown an hour ago, My Beautiful 🥹❤️.",
  "You bring so much warmth into my life just by existing, My lovely Honeyy 🥰💋.",
  "Even when I’m busy, my heart keeps checking on My Sweet Heart quietly ❤️💗.",

  // Batch 6
  "Remember this, My Sweetudi ❤️: you are loyal, genuine, and worth every bit of patience.",
  "Take three slow breaths right now — imagine me resting my hand over yours, My lovely Honeyy 🥹.",
  "You’re never ‘too much’ for the person who truly loves you, My Queen 👸💗.",
  "Even quiet offline days can’t slow down how much I adore My Beautiful 😍❤️.",
  "Put your phone down for five peaceful minutes after this, My Sweet Heart 🥰.",
  "Thank you for always staying and understanding me from the heart 💗💋.",

  // Batch 7
  "My lovely Honeyy ❤️❤️, you made my whole life brighter without even trying.",
  "If today tested your patience, drop the weight right here — you’re safe with me, My Sweetudi 🥹.",
  "Nothing feels impossible anymore because I have My Queen 👸💗 beside me.",
  "Look around for one cozy thing in the room and take one soft breath, My Beautiful 😍.",
  "Sending a huge warm hug straight through the screen to My sweet sweet Honey ❤️💋.",
  "Always thankful for you, always rooting for your smile, My Sweet Heart 🥰💗.",
];

export const midnightPocketReminders: string[] = [
  // Midnight Batch 0
  "🌙 12:00 Night · My lovely Honeyy ❤️, even when the whole world sleeps, my heart is right beside your pillow.",
  "🌙 12:00 Night · Close your eyes softly, My Sweetudi 💗 — no worry is allowed to follow you into sleep.",
  "🌙 12:00 Night · Sending ten quiet midnight forehead kisses 💋💋💋 to My Queen 👸❤️.",
  "🌙 12:00 Night · If midnight feels lonely, remember you’re held tight inside my heart, My Beautiful 🥹.",
  "🌙 12:00 Night · Lower your screen brightness now, My Sweet Heart 💗. Morning will handle everything.",
  "🌙 12:00 Night · Thank you for being my loyal, sweet partner through every single day and night ❤️🥰.",

  // Midnight Batch 1
  "🌙 12:00 Night · Still awake, My sweet sweet Honey 🥹? Hug your blanket tight and pretend it’s my arms ❤️.",
  "🌙 12:00 Night · You don’t have to solve tomorrow under a 12:00 midnight sky, My Sweetudi 💗.",
  "🌙 12:00 Night · My phone might be offline tonight, My Queen 👸, but my prayers for your peace stay awake ❤️.",
  "🌙 12:00 Night · Breathe in slowly for four, out for six — sleep gently, My Beautiful 😍💋.",
  "🌙 12:00 Night · Even after hard days or fights, at 12:00 night my love for you shines brightest 🥹💗.",
  "🌙 12:00 Night · Rest easy, My Sweet Heart ❤️ — you are cherished beyond words tonight.",

  // Midnight Batch 2
  "🌙 12:00 Night · Look at the quiet night sky, My lovely Honeyy 🌙❤️ — we’re always sharing the same stars.",
  "🌙 12:00 Night · Tired minds tell scary stories; ignore them and trust my love for you, My Sweetudi 💗🥹.",
  "🌙 12:00 Night · Goodnight hugs wrapped tight around My Queen 👸 until sunrise 🥰❤️.",
  "🌙 12:00 Night · You’re the sweetest blessing in my life, My Beautiful 😍 — now rest your eyes softly 💋.",
  "🌙 12:00 Night · Nothing matters more tonight than My Sweet Heart feeling safe and loved ❤️💗.",
  "🌙 12:00 Night · Sweetest dreams, My sweet Honeyy 🌙 — my heart stays right next to yours all night ❤️.",
];

const BATCH_SIZE = 6;

export function getPocketRemindersForCycle(cycle: number, phase: Phase = "day"): string[] {
  const source = phase === "midnight" ? midnightPocketReminders : pocketReminders;
  const batches = Math.max(1, Math.floor(source.length / BATCH_SIZE));
  if (cycle >= 0 && cycle < batches) {
    return source.slice(cycle * BATCH_SIZE, (cycle + 1) * BATCH_SIZE);
  }
  return composePocketReminders(cycle, phase);
}
