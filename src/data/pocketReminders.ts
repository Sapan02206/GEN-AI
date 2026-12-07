/**
 * Short, pocket-sized reminders in a warm, loving voice. These power the
 * "I need a little reminder." button on Home and the Jar of Little Reminders in
 * Surprises, rotating fresh batches every 45 minutes alongside the rest of the app.
 */
export const pocketReminders: string[] = [
  // Cycle 0
  "My lovely Honeyy ❤️, even if I’m offline right now, my heart is sitting right beside you.",
  "Unclench your jaw, My Sweetudi 💗. Drop your shoulders. You’re deeply loved.",
  "You don’t have to carry everything alone, My Sweet Heart 🥹 — I’m still right here with you.",
  "Drink some water, My Beautiful 😍. Taking care of yourself is taking care of my favourite person.",
  "Even when my phone is quiet, My Queen 👸, you have never left my thoughts for a second.",
  "A scary thought is just a guess, My sweet Honeyy 💗. Wait for what’s real between us.",
  "You’re the girl who understood me when nothing was easy ❤️❤️ — never doubt how precious you are.",
  "Rest is allowed right now, My Sweetudi 🥰. You don’t have to earn my love.",

  // Cycle 1
  "Hey My Sweet Heart ❤️❤️, pause for one slow breath — feel my hand holding yours even from afar.",
  "My lovely Honeyy 🥹, you made my life special just by being your sweet, genuine self.",
  "When I’m not available to reply fast, My Queen 👸💗, it’s only life keeping me busy — never my heart.",
  "Be as gentle with yourself today as you always are with me, My Sweetudi 😍.",
  "Nothing needs to be solved in the next five minutes, My Beautiful ❤️.",
  "You proved to me that real loyalty exists in this generation 🥹💗. Never forget your worth.",
  "Grab a cozy blanket or a glass of water, My sweet sweet Honey 🥰 — I’m rooting for your smile.",
  "Even on the quietest offline hours, My Sweet Heart 💋, you are on my mind and in my prayers.",

  // Cycle 2
  "My Queen 👸❤️❤️, whatever felt heavy today, you don’t have to hold it all by yourself.",
  "Every single day I’m thankful for your patience and your sweet heart, My Sweetudi 🥹💗.",
  "If your mind gets loud while I’m away, My lovely Honeyy 😍, remember how real our bond is.",
  "Soften your forehead, take one deep breath, and accept this forehead kiss from me 💋❤️.",
  "You’re my best life partner, My Beautiful 🥰 — messy days and tired days included.",
  "One tiny step at a time, My Sweet Heart 💗. Even resting counts today.",
  "Look at one warm thing in the room and know I’m wishing I could hug you right now 🥹❤️.",
  "No distance or busy schedule switches off what I feel for you, My sweet Honeyy ❤️❤️.",

  // Cycle 3
  "My Sweetudi 💗🥹, you are loved on your brightest mornings and your quietest nights.",
  "Don’t let an anxious minute make you forget how loyal and special you are, My Queen 👸❤️.",
  "Even when I can’t pick up right away, My lovely Honeyy 😍, my heart is always tuned to you.",
  "Say something kind to yourself right now, My Sweet Heart 🥰 — you deserve the world.",
  "Thank you for staying and understanding even through hard days, My Beautiful 💗❤️.",
  "Put your phone down for a minute after this and just breathe, My sweet sweet Honey 🥹.",
  "You’re not too much, you’re never an inconvenience, and you’re always my Sweetudi ❤️💋.",
  "I’m still right there with you in spirit, holding you close, My Queen 👸💗.",
];

const BATCH_SIZE = 8;

export function getPocketRemindersForCycle(cycle: number): string[] {
  const batches = Math.max(1, Math.floor(pocketReminders.length / BATCH_SIZE));
  const idx = ((cycle % batches) + batches) % batches;
  return pocketReminders.slice(idx * BATCH_SIZE, (idx + 1) * BATCH_SIZE);
}
