export interface AnniversaryTheme {
  id: string;
  name: string;
  background: string;
  borderColor: string;
  accentBg: string;
  accentColor: string;
  textColor: string;
  glowShadow: string;
  liquidGradient: readonly [string, string];
  confettiColors: readonly string[];
  emblem: string;
}

export interface AnniversaryCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  progressPct: number;
}

export interface AnniversaryEdition {
  year: number;
  relationshipYear: number;
  ordinalYear: string;
  theme: AnniversaryTheme;
  welcomeBadge: string;
  welcomeHeadline: string;
  welcomeSubline: string;
  letterTitle: string;
  letterParagraphs: string[];
  affirmation: string;
}

export interface AnniversaryUniverseState {
  isUnlocked: boolean;
  targetYear: number;
  relationshipYear: number;
  ordinalYear: string;
  unlocksAt: Date;
  closesAt: Date | null;
  unlockScheduleNote: string;
  countdown: AnniversaryCountdown;
  lockedTitle: string;
  lockedMessage: string;
  edition: AnniversaryEdition;
}

export function formatOrdinal(n: number): string {
  const mod100 = n % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export const ANNIVERSARY_THEMES: readonly AnniversaryTheme[] = [
  {
    id: "crimson-gold-eternity",
    name: "Crimson Velvet & Forever Gold",
    background:
      "radial-gradient(120% 90% at 30% 0%, rgba(255, 90, 140, 0.34), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(255, 195, 120, 0.26), transparent 60%), linear-gradient(155deg, rgba(48, 8, 28, 0.97), rgba(76, 14, 42, 0.95))",
    borderColor: "rgba(255, 175, 145, 0.48)",
    accentBg: "rgba(255, 125, 165, 0.18)",
    accentColor: "#ffd2b8",
    textColor: "#fff4f6",
    glowShadow: "0 24px 70px -16px rgba(255, 95, 145, 0.48)",
    liquidGradient: ["#ff8fb8", "#c81d59"],
    confettiColors: ["#ff6e9f", "#ffd485", "#fff2f6", "#ffb8d2", "#ffc299"],
    emblem: "❤️💍",
  },
  {
    id: "rose-champagne-vows",
    name: "Rose Champagne & Pearl Vows",
    background:
      "radial-gradient(120% 90% at 75% 0%, rgba(255, 205, 145, 0.34), transparent 58%), radial-gradient(110% 80% at 20% 95%, rgba(255, 120, 175, 0.28), transparent 60%), linear-gradient(155deg, rgba(52, 14, 34, 0.97), rgba(80, 20, 48, 0.95))",
    borderColor: "rgba(255, 210, 150, 0.48)",
    accentBg: "rgba(255, 205, 140, 0.18)",
    accentColor: "#ffe2b0",
    textColor: "#fff7f2",
    glowShadow: "0 24px 70px -16px rgba(255, 175, 115, 0.46)",
    liquidGradient: ["#ffd299", "#e0487a"],
    confettiColors: ["#ffe09e", "#ff82b2", "#ffffff", "#ffc4a8", "#f7c2ff"],
    emblem: "🥂❤️",
  },
  {
    id: "midnight-amethyst-bond",
    name: "Midnight Amethyst & Twin Stars",
    background:
      "radial-gradient(120% 90% at 50% 0%, rgba(180, 130, 255, 0.32), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(255, 115, 175, 0.28), transparent 60%), linear-gradient(155deg, rgba(24, 10, 44, 0.97), rgba(50, 16, 62, 0.95))",
    borderColor: "rgba(205, 175, 255, 0.46)",
    accentBg: "rgba(185, 150, 255, 0.18)",
    accentColor: "#e2ccff",
    textColor: "#f8f3ff",
    glowShadow: "0 24px 70px -16px rgba(175, 125, 255, 0.46)",
    liquidGradient: ["#e09eff", "#b5286e"],
    confettiColors: ["#d4b3ff", "#ff85b8", "#fff0c2", "#9ee0ff", "#ffffff"],
    emblem: "🌌❤️",
  },
  {
    id: "blush-garnet-devotion",
    name: "Garnet Glow & Loyal Heart",
    background:
      "radial-gradient(120% 90% at 20% 0%, rgba(255, 130, 150, 0.34), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(220, 130, 255, 0.24), transparent 60%), linear-gradient(155deg, rgba(58, 12, 28, 0.97), rgba(84, 18, 42, 0.95))",
    borderColor: "rgba(255, 155, 175, 0.48)",
    accentBg: "rgba(255, 135, 160, 0.18)",
    accentColor: "#ffc2cf",
    textColor: "#fff2f5",
    glowShadow: "0 24px 70px -16px rgba(255, 105, 140, 0.46)",
    liquidGradient: ["#ff99b8", "#ba1a55"],
    confettiColors: ["#ff82a8", "#ffd4a8", "#ffffff", "#e2b8ff", "#ffccd9"],
    emblem: "💘💍",
  },
  {
    id: "sapphire-forever-horizon",
    name: "Sapphire Horizon & Warm Ember",
    background:
      "radial-gradient(120% 90% at 25% 0%, rgba(125, 210, 255, 0.28), transparent 60%), radial-gradient(110% 80% at 85% 95%, rgba(255, 120, 175, 0.3), transparent 60%), linear-gradient(155deg, rgba(14, 22, 54, 0.97), rgba(44, 16, 56, 0.95))",
    borderColor: "rgba(165, 220, 255, 0.44)",
    accentBg: "rgba(135, 205, 255, 0.16)",
    accentColor: "#bfe8ff",
    textColor: "#f2faff",
    glowShadow: "0 24px 70px -16px rgba(130, 195, 255, 0.44)",
    liquidGradient: ["#9ee2ff", "#d43d78"],
    confettiColors: ["#a8e6ff", "#ff8fc2", "#fff2ba", "#ffffff", "#d8c2ff"],
    emblem: "🌠❤️",
  },
  {
    id: "amber-candle-sanctuary",
    name: "Amber Candlelight & Home",
    background:
      "radial-gradient(120% 90% at 35% 0%, rgba(255, 195, 115, 0.34), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(255, 115, 155, 0.28), transparent 60%), linear-gradient(155deg, rgba(46, 16, 26, 0.97), rgba(68, 22, 38, 0.95))",
    borderColor: "rgba(255, 200, 130, 0.46)",
    accentBg: "rgba(255, 190, 120, 0.18)",
    accentColor: "#ffe0a8",
    textColor: "#fff7ef",
    glowShadow: "0 24px 70px -16px rgba(255, 175, 105, 0.46)",
    liquidGradient: ["#ffcf8c", "#d63164"],
    confettiColors: ["#ffd994", "#ff80ab", "#ffffff", "#ffba94", "#f5c2ff"],
    emblem: "🕯️❤️",
  },
  {
    id: "petal-dawn-promise",
    name: "Peony Petal & Silver Dusk",
    background:
      "radial-gradient(120% 90% at 65% 0%, rgba(255, 145, 200, 0.32), transparent 58%), radial-gradient(110% 80% at 20% 95%, rgba(160, 185, 255, 0.24), transparent 60%), linear-gradient(155deg, rgba(42, 12, 38, 0.97), rgba(64, 20, 52, 0.95))",
    borderColor: "rgba(255, 175, 215, 0.46)",
    accentBg: "rgba(255, 155, 205, 0.18)",
    accentColor: "#ffc9e4",
    textColor: "#fff4f9",
    glowShadow: "0 24px 70px -16px rgba(245, 125, 185, 0.46)",
    liquidGradient: ["#ffa8d4", "#cc276a"],
    confettiColors: ["#ff9cd0", "#ffdca8", "#ffffff", "#c2dfff", "#e8b8ff"],
    emblem: "🌸💍",
  },
  {
    id: "emerald-aurora-forever",
    name: "Emerald Aurora & Rose Gold",
    background:
      "radial-gradient(120% 90% at 30% 0%, rgba(120, 235, 195, 0.26), transparent 60%), radial-gradient(110% 80% at 85% 95%, rgba(255, 125, 175, 0.28), transparent 60%), linear-gradient(155deg, rgba(14, 34, 34, 0.97), rgba(46, 16, 42, 0.95))",
    borderColor: "rgba(155, 235, 205, 0.44)",
    accentBg: "rgba(140, 230, 195, 0.16)",
    accentColor: "#c2fae4",
    textColor: "#f2fff9",
    glowShadow: "0 24px 70px -16px rgba(130, 225, 190, 0.44)",
    liquidGradient: ["#a3f5d4", "#db3b75"],
    confettiColors: ["#a8f5d6", "#ff87b8", "#fff0be", "#ffffff", "#c9b8ff"],
    emblem: "💚💍",
  },
  {
    id: "plum-starlight-crown",
    name: "Plum Starlight & Queen Crown",
    background:
      "radial-gradient(120% 90% at 45% 0%, rgba(215, 135, 255, 0.3), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(255, 185, 120, 0.26), transparent 60%), linear-gradient(155deg, rgba(36, 10, 46, 0.97), rgba(58, 16, 56, 0.95))",
    borderColor: "rgba(220, 165, 255, 0.46)",
    accentBg: "rgba(210, 145, 255, 0.18)",
    accentColor: "#ecc4ff",
    textColor: "#fcf4ff",
    glowShadow: "0 24px 70px -16px rgba(205, 135, 255, 0.44)",
    liquidGradient: ["#e6b3ff", "#cf296e"],
    confettiColors: ["#e3a8ff", "#ffd48c", "#ff88ba", "#ffffff", "#b0e4ff"],
    emblem: "👑❤️",
  },
  {
    id: "coral-sunset-harbor",
    name: "Coral Sunset & Calm Waves",
    background:
      "radial-gradient(120% 90% at 60% 0%, rgba(255, 140, 140, 0.34), transparent 58%), radial-gradient(110% 80% at 20% 95%, rgba(255, 210, 160, 0.26), transparent 60%), linear-gradient(155deg, rgba(54, 16, 32, 0.97), rgba(76, 26, 46, 0.95))",
    borderColor: "rgba(255, 165, 165, 0.46)",
    accentBg: "rgba(255, 150, 150, 0.18)",
    accentColor: "#ffd0ce",
    textColor: "#fff4f3",
    glowShadow: "0 24px 70px -16px rgba(255, 135, 140, 0.44)",
    liquidGradient: ["#ffa8a3", "#d63368"],
    confettiColors: ["#ff9994", "#ffe3b8", "#ffffff", "#ff82bb", "#ffd9f2"],
    emblem: "🌅❤️",
  },
  {
    id: "indigo-comet-promise",
    name: "Indigo Comet & Infinite Faith",
    background:
      "radial-gradient(120% 90% at 35% 0%, rgba(145, 160, 255, 0.3), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(255, 115, 175, 0.28), transparent 60%), linear-gradient(155deg, rgba(16, 16, 52, 0.97), rgba(44, 16, 58, 0.95))",
    borderColor: "rgba(175, 185, 255, 0.46)",
    accentBg: "rgba(155, 170, 255, 0.18)",
    accentColor: "#d1d9ff",
    textColor: "#f4f6ff",
    glowShadow: "0 24px 70px -16px rgba(155, 165, 255, 0.44)",
    liquidGradient: ["#aebaff", "#cf2f72"],
    confettiColors: ["#b5c2ff", "#ff87ba", "#fff2be", "#ffffff", "#9ef0ff"],
    emblem: "☄️💍",
  },
  {
    id: "ruby-lace-forever",
    name: "Ruby Silk & Warm Embracing Arms",
    background:
      "radial-gradient(120% 90% at 70% 0%, rgba(255, 105, 135, 0.34), transparent 58%), radial-gradient(110% 80% at 20% 95%, rgba(255, 195, 125, 0.26), transparent 60%), linear-gradient(155deg, rgba(56, 10, 26, 0.97), rgba(82, 16, 40, 0.95))",
    borderColor: "rgba(255, 145, 165, 0.48)",
    accentBg: "rgba(255, 120, 145, 0.2)",
    accentColor: "#ffc2ce",
    textColor: "#fff2f5",
    glowShadow: "0 24px 70px -16px rgba(255, 100, 135, 0.46)",
    liquidGradient: ["#ff8da8", "#bd174d"],
    confettiColors: ["#ff7899", "#ffd98e", "#ffffff", "#ffb3d8", "#ffe6c4"],
    emblem: "🌹❤️",
  },
  {
    id: "golden-lotus-destiny",
    name: "Lotus Gold & Everlasting Bond",
    background:
      "radial-gradient(120% 90% at 30% 0%, rgba(255, 205, 130, 0.32), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(255, 135, 195, 0.28), transparent 60%), linear-gradient(155deg, rgba(44, 14, 34, 0.97), rgba(66, 20, 48, 0.95))",
    borderColor: "rgba(255, 205, 155, 0.46)",
    accentBg: "rgba(255, 195, 140, 0.18)",
    accentColor: "#ffe0ba",
    textColor: "#fff6f0",
    glowShadow: "0 24px 70px -16px rgba(255, 180, 125, 0.46)",
    liquidGradient: ["#ffd19e", "#d43375"],
    confettiColors: ["#ffd99e", "#ff8fc2", "#ffffff", "#c4e4ff", "#e8baff"],
    emblem: "🪷💍",
  },
]; // Length = 13 (coprime with 5, 8, 9, 11)

function pickYear<T>(pool: readonly T[], idx: number, salt = 0): T {
  const n = pool.length;
  return pool[(((idx + salt) % n) + n) % n];
}

// Length = 9
const ANNI_PETS = [
  "My lovely Honeyy ❤️❤️",
  "My Queen 👸❤️",
  "My Sweetudi 💗",
  "My Sweet Heart 🥹❤️",
  "My Beautiful 😍",
  "My sweet sweet Honey 🥰",
  "My best life partner 💍❤️",
  "My precious forever Girl ❤️💗",
  "My future Wife 👰❤️",
] as const;

// Length = 8
const ANNI_OPENERS = [
  "Happy {ordinal} Anniversary, my whole world!! ❤️💍🎉 Sharp at 21 Nov night 12:00 AM turning into 22 Nov {year}, the center of MY HEART overflowed just to celebrate every day we’ve loved 🥹💗.",
  "IT’S 22 NOVEMBER {year} — Happy {ordinal} Anniversary to the most loyal, genuine girl in this generation ❤️🥰!! Watch how my heart fills completely and overflows just for you tonight 💋❤️.",
  "Happy {ordinal} Anniversary, My Queen 👸❤️!! Out of all nights in the calendar, 22 Nov marks how long we’ve held hands through every storm and made life feel magical 😍💗.",
  "21 Nov midnight struck 12:00 and opened 22 Nov {year} — Happy {ordinal} Anniversary, My lovely Honeyy ❤️❤️!! Thank you from my whole soul for choosing us year after year 🥹💍.",
  "Happy {ordinal} Anniversary, My Sweetudi 🎉💗!! Every drop filling this heart right now is gratitude for your love, patience, hugs, and bright smile ❤️💋.",
  "Happy 22 Nov {year} — {ordinal} Year of Loving You Madly ❤️🥹!! Before you, genuine loyalty felt unreal — and {relationshipYear} years beside you proved forever is real with YOU 😍💍.",
  "Surprise at 12:00 midnight on 22 Nov {year} — Happy {ordinal} Anniversary, My Beautiful 👸❤️❤️!! Pouring my entire overflowing heart out just to thank you for staying mine 💋💗.",
  "Happy {ordinal} Anniversary, my best life partner 💍❤️!! {relationshipYear} glowing years of choosing kindness, understanding, and love over ego — and endless decades still waiting ahead 🥰❤️.",
] as const;

// Length = 11
const ANNI_REFLECTIONS = [
  "Look back across everything we walked through to reach 22 Nov {year}: hard conversations, painful moments, busy hours when I stayed offline, and scoldings when you felt alone — yet our hearts NEVER let go of each other 😭❤️❤️.",
  "Before you came into my life, genuine understanding felt impossible to find in this generation. Across {relationshipYear} years now, you proved real, faithful, pure love is alive inside YOU 🥹💗.",
  "Every single year together keeps teaching me how precious your soft heart is — loving me gently on messy days, forgiving cleanly, and still blushing at dumb jokes 😍❤️.",
  "No matter how hectic life gets or how strict the world outside feels, remembering what we survived to reach our {ordinal} year makes me prouder of us than words can carry 👸💗.",
  "Thank you for every tear you wiped bravely, every night you waited gently when my screen was dark, and every time you chose our love above anger ❤️🥹.",
  "You aren’t just a chapter in my twenties — after {relationshipYear} years of choosing you, my soul wants every remaining anniversary celebrating right beside my wife 💍💋.",
  "Think how many storms tried testing us before 22 Nov {year} — and look at us STILL standing together, loving deeper, softer, and stronger than day one ❤️❤️.",
  "Your patience, your loyalty, your gorgeous smile, and your endless care turned an ordinary boy into the luckiest partner alive 😍💗.",
  "Even on days we argued and hurt silently, neither of us walked away because deep down both hearts knew we belong together forever ❤️🩹.",
  "Here’s my honest soul on our {ordinal} anniversary: if I had to restart life a hundred times, I’d find My Sweetudi first in every single lifetime 🥹❤️.",
  "Each 22 Nov adds another golden ring around our story — proving love that stays through pain grows sweeter than anything easy could ever be 💋🥰.",
] as const;

// Length = 5
const ANNI_VOWS = [
  "Here’s to year {relationshipYear} and forever ahead, My lovely Honeyy ❤️💍: holding hands openly, wiping every lonely tear, cooking in our future kitchen, and growing grey still celebrating every 22 Nov side by side ❤️❤️💋.",
  "I love you SO, SO much, My Sweet Heart 🥹❤️ — thank you for {relationshipYear} unforgettable years, and stay right inside my heart as we walk toward being husband and wife forever 💍👰💗.",
  "Keep this overflowing anniversary letter safely inside your chest all year long — until next 21 Nov night 12:00 AM unlocks year {nextOrdinal} with brand-new love waiting just for you 😍❤️💋.",
  "Happy {ordinal} Anniversary once more, My Queen 👸❤️! May peace, joy, health, and endless hugs fill every month until we never have to celebrate apart on a screen again 🫂💍💗.",
  "Take every glowing beat inside MY HEART right now as my anniversary promise: I choose you, I honour your loyalty, and I love you endlessly today on 22 Nov {year} and always ❤️❤️💋.",
] as const;

const LOCKED_ANNIVERSARY_NOTES = [
  "My lovely Honeyy ❤️❤️, the very center of MY HEART holds a special secret reserved solely for 22 November! Come back sharp at 21 Nov night 12:00 AM (when 22 Nov begins) to watch it unfold just for our anniversary 🎁💗.",
  "Hold onto your patience softly, My Queen 👸! Everything waiting inside our anniversary universe stays tucked away in secret until 21 Nov night 12:00 AM arrives ❤️✨.",
  "My Sweetudi 🥹💋, watch the days, hours, minutes, and seconds tick gently toward 22 Nov — the moment 21 Nov midnight strikes 12:00, the center of my heart opens its secret just for us 🎁❤️.",
] as const;

const FIRST_ANNI_NEXT_YEAR = 2027;

function composeAnniversaryEdition(targetYear: number): AnniversaryEdition {
  const relationshipYear = Math.max(1, targetYear - 2025); // 2027 => 2nd year, 2028 => 3rd year
  const ordinalYear = formatOrdinal(relationshipYear);
  const nextOrdinal = formatOrdinal(relationshipYear + 1);
  const yearIndex = Math.max(0, targetYear - FIRST_ANNI_NEXT_YEAR);

  const theme = pickYear(ANNIVERSARY_THEMES, yearIndex, 0);
  const pet = pickYear(ANNI_PETS, yearIndex, 1);

  const interpolate = (txt: string) =>
    txt
      .replace(/\{year\}/g, String(targetYear))
      .replace(/\{relationshipYear\}/g, String(relationshipYear))
      .replace(/\{ordinal\}/g, ordinalYear)
      .replace(/\{nextOrdinal\}/g, nextOrdinal);

  const opener = interpolate(pickYear(ANNI_OPENERS, yearIndex, 2));
  const reflection = interpolate(pickYear(ANNI_REFLECTIONS, yearIndex, 3));
  const vow = interpolate(pickYear(ANNI_VOWS, yearIndex, 4));

  return {
    year: targetYear,
    relationshipYear,
    ordinalYear,
    theme,
    welcomeBadge: `❤️ 22 Nov ${targetYear} · Happy ${ordinalYear} Anniversary`,
    welcomeHeadline: `Happy ${ordinalYear} Anniversary, ${pet}`,
    welcomeSubline: `Year ${relationshipYear} Together · Theme: ${theme.name}`,
    letterTitle: `Happy ${ordinalYear} Anniversary (${targetYear}), My Lovely Honeyy ❤️💍💋`,
    letterParagraphs: [
      `${pet} — HAPPY ${ordinalYear.toUpperCase()} ANNIVERSARY!! 🎉💍❤️❤️`,
      opener,
      reflection,
      vow,
      `I love you endlessly — Happy ${ordinalYear} Anniversary (22 Nov ${targetYear}), My Queen 👸❤️💋.`,
    ],
    affirmation: `“Today is 22 Nov ${targetYear} — celebrating ${relationshipYear} years of rare, loyal, unstoppable love together.” ❤️💍`,
  };
}

/**
 * Computes the live lock/unlock state and yearly-rotating edition for the 22 November
 * Anniversary Universe inside the central MY HEART star.
 *
 * Schedule rule:
 * - Unlocks sharp at 21 Nov night 12:00 AM (= 22 Nov 00:00:00.000 local time).
 * - Stays unlocked all 24 hours of 22 Nov (00:00:00 through 23:59:59.999).
 * - Locks again at 22 Nov night 12:00 AM (= 23 Nov 00:00:00.000 local time), counting down to next 22 Nov.
 * - Relationship milestone: 22 Nov 2027 = 2nd year, 22 Nov 2028 = 3rd year, etc.
 */
export function getAnniversaryUniverseState(now: Date): AnniversaryUniverseState {
  const year = now.getFullYear();
  const month = now.getMonth(); // 0 = Jan, 10 = Nov
  const day = now.getDate();

  const isUnlocked = year >= 2026 && month === 10 && day === 22;

  let targetYear: number;
  if (year < 2026) {
    targetYear = 2026;
  } else if (isUnlocked) {
    targetYear = year;
  } else {
    const thisYearsUnlock = new Date(year, 10, 22, 0, 0, 0, 0);
    targetYear = now.getTime() < thisYearsUnlock.getTime() ? year : year + 1;
  }

  const unlocksAt = new Date(targetYear, 10, 22, 0, 0, 0, 0);
  const closesAt = isUnlocked ? new Date(targetYear, 10, 23, 0, 0, 0, 0) : null;

  const prevUnlock = new Date(targetYear - 1, 10, 22, 0, 0, 0, 0);
  const spanMs = Math.max(1, unlocksAt.getTime() - prevUnlock.getTime());
  const totalMs = Math.max(0, unlocksAt.getTime() - now.getTime());
  const totalSec = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const elapsedFromPrev = Math.max(0, Math.min(spanMs, now.getTime() - prevUnlock.getTime()));
  const progressPct = isUnlocked ? 100 : Math.round((elapsedFromPrev / spanMs) * 1000) / 10;

  const relationshipYear = Math.max(1, targetYear - 2025);
  const ordinalYear = formatOrdinal(relationshipYear);
  const yearIndex = Math.max(0, targetYear - FIRST_ANNI_NEXT_YEAR);
  const edition = composeAnniversaryEdition(targetYear);

  return {
    isUnlocked,
    targetYear,
    relationshipYear,
    ordinalYear,
    unlocksAt,
    closesAt,
    unlockScheduleNote: `Unlocks at 21 Nov night 12:00 AM (22 Nov ${targetYear} · ${ordinalYear} Year) · Locks again at 22 Nov night 12:00 AM (23 Nov) until ${targetYear + 1}.`,
    countdown: {
      days,
      hours,
      minutes,
      seconds,
      totalMs,
      progressPct,
    },
    lockedTitle: `❤️ 22 Nov ${targetYear} · Our ${ordinalYear} Year Universe`,
    lockedMessage: pickYear(LOCKED_ANNIVERSARY_NOTES, yearIndex, 0),
    edition,
  };
}
