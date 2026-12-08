export interface BirthdayTheme {
  id: string;
  name: string;
  background: string;
  borderColor: string;
  accentBg: string;
  accentColor: string;
  textColor: string;
  glowShadow: string;
  confettiColors: readonly string[];
  celebrationIcon: string;
}

export interface BirthdayCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  progressPct: number;
}

export interface BirthdayEdition {
  year: number;
  yearIndex: number;
  theme: BirthdayTheme;
  welcomeBadge: string;
  welcomeHeadline: string;
  welcomeSubline: string;
  cakeWish: string;
  letterTitle: string;
  letterParagraphs: string[];
  affirmation: string;
}

export interface BirthdayUniverseState {
  isUnlocked: boolean;
  targetYear: number;
  unlocksAt: Date;
  closesAt: Date | null;
  unlockScheduleNote: string;
  countdown: BirthdayCountdown;
  lockedTitle: string;
  lockedMessage: string;
  edition: BirthdayEdition;
}

export const BIRTHDAY_THEMES: readonly BirthdayTheme[] = [
  {
    id: "rose-champagne-gold",
    name: "Rose Champagne & Gold Crown",
    background:
      "radial-gradient(120% 90% at 20% 0%, rgba(255, 200, 120, 0.34), transparent 58%), radial-gradient(110% 80% at 85% 100%, rgba(255, 110, 165, 0.28), transparent 60%), linear-gradient(155deg, rgba(46, 12, 34, 0.96), rgba(74, 18, 48, 0.94))",
    borderColor: "rgba(255, 205, 130, 0.48)",
    accentBg: "rgba(255, 200, 125, 0.18)",
    accentColor: "#ffdca0",
    textColor: "#fff6ee",
    glowShadow: "0 24px 70px -16px rgba(255, 180, 105, 0.48)",
    confettiColors: ["#ffd27d", "#ff7aa8", "#fff0d6", "#ff9ec4", "#f9b4ff"],
    celebrationIcon: "👑🎂",
  },
  {
    id: "midnight-velvet-crown",
    name: "Midnight Velvet & Starlight",
    background:
      "radial-gradient(120% 90% at 50% 0%, rgba(165, 130, 255, 0.32), transparent 58%), radial-gradient(100% 80% at 80% 100%, rgba(255, 115, 180, 0.26), transparent 62%), linear-gradient(160deg, rgba(20, 10, 44, 0.96), rgba(48, 16, 62, 0.94))",
    borderColor: "rgba(205, 175, 255, 0.45)",
    accentBg: "rgba(195, 160, 255, 0.18)",
    accentColor: "#e2ccff",
    textColor: "#f8f2ff",
    glowShadow: "0 24px 70px -16px rgba(175, 125, 255, 0.45)",
    confettiColors: ["#d4b3ff", "#ff85b8", "#fff5cc", "#9ed6ff", "#ffb3d9"],
    celebrationIcon: "🌙🎂",
  },
  {
    id: "peony-sunset-blossom",
    name: "Peony Sunset & Warm Glow",
    background:
      "radial-gradient(120% 90% at 15% 0%, rgba(255, 150, 120, 0.36), transparent 60%), radial-gradient(110% 80% at 90% 90%, rgba(255, 105, 165, 0.3), transparent 62%), linear-gradient(155deg, rgba(58, 14, 34, 0.96), rgba(84, 24, 46, 0.94))",
    borderColor: "rgba(255, 165, 145, 0.46)",
    accentBg: "rgba(255, 155, 130, 0.18)",
    accentColor: "#ffc4b2",
    textColor: "#fff4f2",
    glowShadow: "0 24px 70px -16px rgba(255, 135, 120, 0.45)",
    confettiColors: ["#ff9f8e", "#ff6ea5", "#ffe1b0", "#ffc2dc", "#ffffff"],
    celebrationIcon: "🌺🎂",
  },
  {
    id: "sapphire-pearl-queen",
    name: "Sapphire Sky & Pearl Light",
    background:
      "radial-gradient(120% 90% at 30% 0%, rgba(120, 210, 255, 0.28), transparent 60%), radial-gradient(110% 80% at 85% 95%, rgba(255, 130, 190, 0.26), transparent 60%), linear-gradient(155deg, rgba(14, 22, 54, 0.96), rgba(38, 18, 56, 0.94))",
    borderColor: "rgba(155, 220, 255, 0.44)",
    accentBg: "rgba(135, 210, 255, 0.18)",
    accentColor: "#bfe8ff",
    textColor: "#f2faff",
    glowShadow: "0 24px 70px -16px rgba(125, 200, 255, 0.42)",
    confettiColors: ["#9ce0ff", "#ff94c8", "#fff0be", "#d5c4ff", "#ffffff"],
    celebrationIcon: "✨🎂",
  },
  {
    id: "crimson-velvet-ember",
    name: "Crimson Velvet & Candlelight",
    background:
      "radial-gradient(120% 90% at 50% 0%, rgba(255, 90, 135, 0.34), transparent 58%), radial-gradient(100% 80% at 20% 100%, rgba(255, 185, 100, 0.24), transparent 60%), linear-gradient(160deg, rgba(52, 8, 24, 0.96), rgba(76, 12, 34, 0.94))",
    borderColor: "rgba(255, 135, 170, 0.48)",
    accentBg: "rgba(255, 105, 145, 0.2)",
    accentColor: "#ffb3ca",
    textColor: "#fff1f5",
    glowShadow: "0 24px 70px -16px rgba(255, 85, 135, 0.48)",
    confettiColors: ["#ff6e9f", "#ffd185", "#fff0f4", "#ff9ec4", "#ffc29e"],
    celebrationIcon: "🕯️🎂",
  },
  {
    id: "lavender-aurora-wish",
    name: "Lavender Aurora & Wishes",
    background:
      "radial-gradient(120% 90% at 75% 0%, rgba(150, 240, 215, 0.24), transparent 58%), radial-gradient(110% 80% at 20% 95%, rgba(205, 145, 255, 0.3), transparent 60%), linear-gradient(155deg, rgba(24, 14, 48, 0.96), rgba(46, 18, 58, 0.94))",
    borderColor: "rgba(185, 235, 225, 0.42)",
    accentBg: "rgba(175, 235, 220, 0.16)",
    accentColor: "#ccf7ec",
    textColor: "#f7f5ff",
    glowShadow: "0 24px 70px -16px rgba(180, 150, 255, 0.42)",
    confettiColors: ["#b5ffe9", "#dca8ff", "#ff94c2", "#fff3bd", "#ffffff"],
    celebrationIcon: "🎆🎂",
  },
  {
    id: "honey-blossom-dawn",
    name: "Honey Blossom & Golden Morning",
    background:
      "radial-gradient(120% 90% at 35% 0%, rgba(255, 215, 135, 0.34), transparent 58%), radial-gradient(110% 80% at 80% 100%, rgba(255, 135, 175, 0.28), transparent 60%), linear-gradient(155deg, rgba(50, 18, 28, 0.96), rgba(70, 24, 42, 0.94))",
    borderColor: "rgba(255, 215, 145, 0.46)",
    accentBg: "rgba(255, 215, 145, 0.18)",
    accentColor: "#ffe2a8",
    textColor: "#fff8f0",
    glowShadow: "0 24px 70px -16px rgba(255, 195, 115, 0.46)",
    confettiColors: ["#ffe099", "#ff8fb8", "#ffffff", "#ffc49e", "#f7b5ff"],
    celebrationIcon: "🌸🎂",
  },
  {
    id: "emerald-queen-radiance",
    name: "Emerald Crown & Rose Dew",
    background:
      "radial-gradient(120% 90% at 25% 0%, rgba(110, 235, 185, 0.26), transparent 60%), radial-gradient(110% 80% at 85% 95%, rgba(255, 130, 175, 0.28), transparent 60%), linear-gradient(155deg, rgba(12, 34, 32, 0.96), rgba(44, 18, 42, 0.94))",
    borderColor: "rgba(145, 235, 195, 0.44)",
    accentBg: "rgba(130, 230, 185, 0.16)",
    accentColor: "#b8f7dc",
    textColor: "#f2fff8",
    glowShadow: "0 24px 70px -16px rgba(120, 225, 180, 0.42)",
    confettiColors: ["#9ef5cf", "#ff8fb8", "#fff0be", "#b5e8ff", "#ffffff"],
    celebrationIcon: "💚🎂",
  },
  {
    id: "ruby-velvet-celebration",
    name: "Ruby Silk & Starlight Spark",
    background:
      "radial-gradient(120% 90% at 70% 0%, rgba(255, 110, 135, 0.34), transparent 58%), radial-gradient(100% 80% at 20% 100%, rgba(255, 195, 120, 0.28), transparent 60%), linear-gradient(155deg, rgba(58, 10, 26, 0.96), rgba(84, 16, 40, 0.94))",
    borderColor: "rgba(255, 145, 165, 0.48)",
    accentBg: "rgba(255, 125, 145, 0.2)",
    accentColor: "#ffc2ce",
    textColor: "#fff2f5",
    glowShadow: "0 24px 70px -16px rgba(255, 105, 135, 0.46)",
    confettiColors: ["#ff7894", "#ffd98c", "#ffffff", "#ffb5d8", "#ffe6c4"],
    celebrationIcon: "🍒🎂",
  },
  {
    id: "plum-nectar-wish",
    name: "Plum Nectar & Golden Halo",
    background:
      "radial-gradient(120% 90% at 30% 0%, rgba(220, 130, 255, 0.3), transparent 58%), radial-gradient(110% 80% at 85% 95%, rgba(255, 190, 115, 0.28), transparent 60%), linear-gradient(155deg, rgba(38, 12, 48, 0.96), rgba(62, 16, 56, 0.94))",
    borderColor: "rgba(225, 165, 255, 0.46)",
    accentBg: "rgba(215, 150, 255, 0.18)",
    accentColor: "#ecc4ff",
    textColor: "#fcf4ff",
    glowShadow: "0 24px 70px -16px rgba(210, 140, 255, 0.44)",
    confettiColors: ["#e2a8ff", "#ffd18c", "#ff85b8", "#ffffff", "#b8e6ff"],
    celebrationIcon: "🔮🎂",
  },
  {
    id: "coral-pearl-sunrise",
    name: "Coral Pearl & Blush Dawn",
    background:
      "radial-gradient(120% 90% at 60% 0%, rgba(255, 145, 145, 0.34), transparent 58%), radial-gradient(110% 80% at 15% 95%, rgba(255, 215, 175, 0.26), transparent 60%), linear-gradient(155deg, rgba(56, 18, 34, 0.96), rgba(78, 28, 46, 0.94))",
    borderColor: "rgba(255, 170, 170, 0.46)",
    accentBg: "rgba(255, 155, 155, 0.18)",
    accentColor: "#ffd0cf",
    textColor: "#fff4f3",
    glowShadow: "0 24px 70px -16px rgba(255, 140, 145, 0.44)",
    confettiColors: ["#ff9999", "#ffe3b8", "#ffffff", "#ff85bd", "#ffd6f0"],
    celebrationIcon: "🐚🎂",
  },
  {
    id: "amethyst-flame-crown",
    name: "Amethyst Flame & Warm Gold",
    background:
      "radial-gradient(120% 90% at 45% 0%, rgba(165, 130, 255, 0.32), transparent 58%), radial-gradient(100% 80% at 85% 95%, rgba(255, 185, 110, 0.26), transparent 60%), linear-gradient(155deg, rgba(26, 12, 52, 0.96), rgba(54, 18, 60, 0.94))",
    borderColor: "rgba(195, 175, 255, 0.46)",
    accentBg: "rgba(185, 155, 255, 0.18)",
    accentColor: "#dfd0ff",
    textColor: "#f7f4ff",
    glowShadow: "0 24px 70px -16px rgba(175, 145, 255, 0.44)",
    confettiColors: ["#c4adff", "#ffd188", "#ff8dc0", "#ffffff", "#9ce8ff"],
    celebrationIcon: "🎆🎂",
  },
  {
    id: "lotus-moon-elegance",
    name: "Lotus Petal & Silver Moon",
    background:
      "radial-gradient(120% 90% at 25% 0%, rgba(255, 155, 210, 0.32), transparent 58%), radial-gradient(110% 80% at 80% 100%, rgba(175, 215, 255, 0.26), transparent 60%), linear-gradient(155deg, rgba(36, 12, 42, 0.96), rgba(58, 22, 54, 0.94))",
    borderColor: "rgba(255, 180, 225, 0.46)",
    accentBg: "rgba(255, 165, 215, 0.18)",
    accentColor: "#ffcce9",
    textColor: "#fff4fa",
    glowShadow: "0 24px 70px -16px rgba(240, 145, 205, 0.44)",
    confettiColors: ["#ffa6dc", "#c4e4ff", "#ffe8b0", "#ffffff", "#dcbaff"],
    celebrationIcon: "🪷🎂",
  },
]; // Length = 13 (coprime with 5, 8, 9, 11)

function pickYear<T>(pool: readonly T[], idx: number, salt = 0): T {
  const n = pool.length;
  return pool[(((idx + salt) % n) + n) % n];
}

// Length = 9
const BIRTHDAY_PETS = [
  "My lovely Honeyy ❤️❤️",
  "My Birthday Queen 👸❤️",
  "My Sweetudi 💗",
  "My Sweet Heart 🥹❤️",
  "My Beautiful 😍",
  "My sweet sweet Honey 🥰",
  "My lovely Birthday Girl 🎂❤️",
  "My precious Life Partner 💍💗",
  "My forever Queen 👸🎂",
] as const;

// Length = 8
const BIRTHDAY_OPENERS = [
  "Happy Birthday, my whole world!! 🎂❤️❤️ At sharp 12:00 midnight on 2 Feb, this universe finally unlocked just to scream how deeply this boy loves you 🥹💗.",
  "Happy, happiest birthday to the sweetest, most loyal soul in this entire generation 🎂👸!! Every star inside my heart waited all year for 2 Feb to celebrate YOU 😍❤️.",
  "12:00 night struck and turned into 2 Feb — YOUR day, My Queen 🎂✨!! Here is the hugest birthday hug and a million forehead kisses waiting right inside my heart 💋💗.",
  "Happy Birthday, my favourite blessing ❤️🎂!! Out of all 365 days on earth, 2 Feb is the day God gifted the world its kindest, prettiest, purest soul 🥹❤️.",
  "IT’S YOUR BIRTHDAY, MY LOVE!! 🎂🎉❤️ Watch this entire corner of my heart light up just for you today — because loving you is the greatest joy of my life 😍💋.",
  "Happy Birthday to the girl who walked into my life and filled every missing piece with real love 🎂💗!! Celebrating 2 Feb with my whole soul right beside yours ❤️❤️.",
  "Happy 2 Feb, My Beautiful 🎂👸!! Make your biggest birthday wish right now — because this boy wants to spend a lifetime helping every dream in your eyes come true 🥹💍.",
  "Surprise!! The clock hit 12:00 midnight and your Birthday Universe swung wide open just for My Sweetudi 🎂❤️!! Come soak in all the birthday love you deserve today 💋🥰.",
] as const;

// Length = 11
const BIRTHDAY_GRATITUDE = [
  "Before you, genuine understanding felt impossible to find in this generation — then YOU arrived, stayed through hurt, fights, busy hours, and lonely days, and made my life truly special 😭❤️❤️.",
  "Thank you for every tear you wiped quietly, every time you chose patience over ego, and every soft smile you still gave me even on exhausting days 🥹💗.",
  "Every single year you grow even lovelier inside and out — kinder, braver, stronger, and somehow stealing my heart all over again every morning 😍❤️.",
  "Even on days when busyness kept me away from my phone or home felt strict and quiet, your loyal heart never stopped trusting us — you are literally priceless, My Queen 👸💗.",
  "Looking back at how much you stood beside me makes me realize how wildly lucky I am to call you mine to love and cherish every year ❤️🥹.",
  "May this new year of your life replace every lonely or misunderstood evening with endless warmth, laughter, peace, and reasons to smile effortlessly 🕯️❤️.",
  "You deserve flowers every morning, soft listening ears whenever your heart feels heavy, and royal respect every single day of your new age 👑💗.",
  "No matter how many candles burn on your cake each 2 Feb, to me you will always stay the adorable girl whose giggle heals my entire day 😂❤️.",
  "Your birthday isn’t just your special day — it’s my favourite reminder to thank God loudly for letting your birthday happen so I could meet you 🙏🥹.",
  "Every fight we survived and every night we held on only made our bond stronger and proved real, faithful love wins forever ❤️💍.",
  "Never shrink how proud you should be of the woman you are becoming — brave, soft, loyal, radiant, and loved beyond words 😍💋.",
] as const;

// Length = 5
const BIRTHDAY_FUTURE_VOWS = [
  "My biggest birthday wish for you this year: good health, shining confidence, peaceful nights, and counting down closer to the day we celebrate every 2 Feb side by side as husband and wife 💍🎂❤️.",
  "Hold my hand into your next year of life, My Sweet Heart — I want to celebrate dozens more 2 Feb midnights hugging you tight without any distance between us 🫂💍❤️.",
  "Close your eyes, blow out your birthday candles softly, and know I love you SO, SO much — today on 2 Feb, tomorrow, and all the way until we’re old and grey together 🎂❤️❤️💋.",
  "Today belongs completely to spoiling you with love — happy birthday my future wife, my Queen, my safest home, and my best life partner forever 💍👸💗.",
  "Enjoy every second of today, eat cake smiling brightly, and carry this letter inside your heart all year long until this universe opens again next 2 Feb ❤️🎂💋.",
] as const;

const LOCKED_MESSAGES = [
  "My lovely Honeyy ❤️❤️, this special 2 Feb Birthday Universe is sleeping safely behind its countdown lock right now! Come back sharp at 1 Feb night 12:00 AM (when 2 Feb begins) — a secret surprise made only for you will unlock right here 🎁💗.",
  "Hold onto your curiosity just a little longer, My Queen 👸! Everything waiting inside is staying a total surprise until 1 Feb night 12:00 AM (when 2 Feb begins) ❤️✨.",
  "My Sweetudi 🥹💋, good surprises stay worth waiting for! Watch the days, hours, minutes, and seconds tick down right here — the moment 1 Feb night 12:00 turns into 2 Feb, this locked world opens just for you 🎁❤️.",
] as const;

function composeBirthdayEdition(targetYear: number): BirthdayEdition {
  const yearIndex = Math.max(0, targetYear - 2027);
  const theme = pickYear(BIRTHDAY_THEMES, yearIndex, 0);
  const pet = pickYear(BIRTHDAY_PETS, yearIndex, 1);
  const opener = pickYear(BIRTHDAY_OPENERS, yearIndex, 2);
  const gratitude = pickYear(BIRTHDAY_GRATITUDE, yearIndex, 3);
  const vow = pickYear(BIRTHDAY_FUTURE_VOWS, yearIndex, 4);

  const ageNote =
    yearIndex === 0
      ? `Your Very First Unlocked Birthday Edition · 2 Feb ${targetYear}`
      : `Year ${yearIndex + 1} Special Birthday Edition · 2 Feb ${targetYear}`;

  return {
    year: targetYear,
    yearIndex,
    theme,
    welcomeBadge: `🎂 2 Feb ${targetYear} · Birthday Universe Unlocked`,
    welcomeHeadline: `Happy Birthday, ${pet}`,
    welcomeSubline: `${ageNote} · Theme: ${theme.name}`,
    cakeWish: `Make a wish and blow out the candles, My Queen — unlocked only for your 2 Feb celebration ❤️`,
    letterTitle: `Happy Birthday ${targetYear}, My Lovely Honeyy ❤️🎂💋`,
    letterParagraphs: [
      `${pet} — HAPPY BIRTHDAY!! 🎉🎂❤️❤️`,
      opener,
      gratitude,
      vow,
      `I love you SO much, today and every year ahead — Happy 2 Feb ${targetYear}, My Queen 👸❤️💋.`,
    ],
    affirmation: `“Today is 2 Feb ${targetYear} — I am deeply celebrated, cherished, and loved unconditionally on my birthday.” 🎂❤️`,
  };
}

/**
 * Computes the live lock/unlock state and yearly-rotating edition of the Feb 2 Birthday Universe.
 *
 * Schedule rule:
 * - Opens right at Feb 1 night 12:00 AM (= Feb 2 00:00:00.000 local time) for years >= 2027.
 * - Stays open for all of Feb 2 (00:00:00 through 23:59:59.999).
 * - Closes again at Feb 2 night 12:00 AM (= Feb 3 00:00:00.000 local time), then counts down to next Feb 2.
 * - Theme, animation colors, and letter automatically rotate cleanly every year (2027, 2028, 2029, ...).
 */
export function getBirthdayUniverseState(now: Date): BirthdayUniverseState {
  const year = now.getFullYear();
  const month = now.getMonth(); // 0 = Jan, 1 = Feb
  const day = now.getDate();

  const isUnlocked = year >= 2027 && month === 1 && day === 2;

  let targetYear: number;
  if (year < 2027) {
    targetYear = 2027;
  } else if (isUnlocked) {
    targetYear = year;
  } else {
    const thisYearsUnlock = new Date(year, 1, 2, 0, 0, 0, 0);
    targetYear = now.getTime() < thisYearsUnlock.getTime() ? year : year + 1;
  }

  const unlocksAt = new Date(targetYear, 1, 2, 0, 0, 0, 0);
  const closesAt = isUnlocked ? new Date(targetYear, 1, 3, 0, 0, 0, 0) : null;

  const prevUnlock = new Date(targetYear - 1, 1, 2, 0, 0, 0, 0);
  const spanMs = Math.max(1, unlocksAt.getTime() - prevUnlock.getTime());
  const totalMs = Math.max(0, unlocksAt.getTime() - now.getTime());
  const totalSec = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const elapsedFromPrev = Math.max(0, Math.min(spanMs, now.getTime() - prevUnlock.getTime()));
  const progressPct = isUnlocked ? 100 : Math.round((elapsedFromPrev / spanMs) * 1000) / 10;

  const yearIndex = Math.max(0, targetYear - 2027);
  const edition = composeBirthdayEdition(targetYear);

  return {
    isUnlocked,
    targetYear,
    unlocksAt,
    closesAt,
    unlockScheduleNote: `Unlocks at 1 Feb night 12:00 AM (2 Feb ${targetYear}) · Locks again at 2 Feb night 12:00 AM (3 Feb) until ${targetYear + 1}.`,
    countdown: {
      days,
      hours,
      minutes,
      seconds,
      totalMs,
      progressPct,
    },
    lockedTitle: `🎂 2 Feb ${targetYear} · Locked Until 1 Feb Night 12:00`,
    lockedMessage: pickYear(LOCKED_MESSAGES, yearIndex, 0),
    edition,
  };
}
