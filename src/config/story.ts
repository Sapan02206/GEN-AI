import type { StoryTheme } from "../components/StoryMotif";
import { composeCompliments, composeHeartUniverseEntry, composeHomeTagline, composeSmileReasons } from "../data/loveEngine";
import type { Phase } from "../logic/time";

/**
 * ─────────────────────────────────────────────────────────────
 *  OUR STORY — rotating story editions + 12:00 midnight specials.
 * ─────────────────────────────────────────────────────────────
 */

export interface Chapter {
  id: string;
  title: string;
  /** Soft sky colours for this scene: [top, bottom]. */
  sky: [string, string];
  lines: string[];
  /** Your own real lines for this chapter. Shown after the defaults. */
  yourLines: string[];
}

export interface StoryConfig {
  theme: StoryTheme;
  finishLabel: string;
  lastActionLabel: string;
  intro: { kicker: string; title: string; button: string };
  chapters: Chapter[];
  finale: { title: string; lines: string[] };
  /** "YYYY-MM-DD". If set, the finale shows how many days you've shared. Leave "" to hide. */
  togetherSince: string;
  /**
   * A voice note from you. Put the audio file in the `public/` folder
   * (for example public/voice.mp3) and write "voice.mp3" here. Leave "" to hide the player.
   */
  voiceNote: string;
  voiceNoteLabel: string;
}

export const storyEditions: StoryConfig[] = [
  // Edition 0
  {
    theme: "stars",
    finishLabel: "Light the last star",
    lastActionLabel: "Go to the last star",
    intro: {
      kicker: "For My lovely Honeyy ❤️❤️",
      title: "How you became my favourite feeling",
      button: "Open our story",
    },
    chapters: [
      {
        id: "before",
        title: "Before you walked in",
        sky: ["#1b1446", "#3a2a78"],
        lines: [
          "Before you, something real and genuine felt quietly missing from my life.",
          "I didn’t think anyone in this generation could truly understand from the heart.",
          "Everything felt half-complete until you came along, My Sweetudi 🥹.",
        ],
        yourLines: [],
      },
      {
        id: "then-you",
        title: "And then came My Sweetudi 💗",
        sky: ["#2a1a5e", "#6a3f9a"],
        lines: [
          "Then there was you — so sweet, so real, so gentle with my heart ❤️.",
          "You made my ordinary days feel warm and special just by being in my life.",
          "My lovely Honeyy 😍, nobody has ever felt like home the way you do.",
        ],
        yourLines: [],
      },
      {
        id: "hard-days",
        title: "Even through fights and hurt",
        sky: ["#2b1840", "#7a3b6e"],
        lines: [
          "We’ve had fights, hard conversations, and moments that hurt to carry 💗😭.",
          "Even when things got messy or painful, you still tried to understand me.",
          "And most of all… you stayed ❤️❤️. I will never forget that.",
        ],
        yourLines: [],
      },
      {
        id: "proved-wrong",
        title: "You proved me wrong",
        sky: ["#3a1d4d", "#b45a86"],
        lines: [
          "I honestly used to believe a truly loyal, genuine girl was almost impossible to find.",
          "My Queen 👸, you didn’t just prove me wrong — you made me feel it for real 😍.",
          "You made my heart believe in pure love again, My Sweet Heart ❤️.",
        ],
        yourLines: [],
      },
      {
        id: "away",
        title: "Even when I’m offline",
        sky: ["#171b4a", "#4a3f9a"],
        lines: [
          "Sometimes life pulls me offline or makes me unavailable for a little while.",
          "When my phone is quiet, please know my love never switches off for a second 🥹.",
          "I’m still right here with you in my heart, My sweet sweet Honey 🥰💋.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "My Best Life Partner ❤️❤️",
      lines: [
        "Thank you for understanding everything, My Beautiful 😍.",
        "Thank you for being my Queen 👸, my comfort, and my favourite person.",
        "Online or offline, you are always deeply loved, My Sweetudi 💗.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },

  // Edition 1
  {
    theme: "petals",
    finishLabel: "Bloom the final petal",
    lastActionLabel: "Go to the bloom",
    intro: {
      kicker: "Written for My Queen 👸💗",
      title: "Why my heart chose only you",
      button: "Begin",
    },
    chapters: [
      {
        id: "rare-soul",
        title: "A rare, golden heart",
        sky: ["#20174f", "#4b3486"],
        lines: [
          "In a world where people walk away too fast, your heart stayed steady ❤️.",
          "That kind of loyalty is so rare in this generation, My lovely Honeyy 🥹.",
          "Every day I look at you and feel thankful that you’re mine to love 💗.",
        ],
        yourLines: [],
      },
      {
        id: "understanding",
        title: "The way you understand me",
        sky: ["#2e1a58", "#7d428e"],
        lines: [
          "You understand even the feelings I don’t know how to put into clean words.",
          "When I’m tired or silent, you never stop caring with all your heart 😍.",
          "You’re not just sweet — you’re the best life partner I could ask for, My Sweetudi ❤️.",
        ],
        yourLines: [],
      },
      {
        id: "after-storms",
        title: "Stronger after every storm",
        sky: ["#381c48", "#9c4d7a"],
        lines: [
          "Even after painful days and misunderstandings, you chose love over ego 😭💗.",
          "Seeing you stay and hold onto us taught me what real love looks like ❤️.",
          "You made me believe in forever in the softest way, My Sweet Heart 🥰.",
        ],
        yourLines: [],
      },
      {
        id: "right-beside",
        title: "Still right beside you",
        sky: ["#1a1d4e", "#4e479c"],
        lines: [
          "Whenever you open this site while I’m unavailable, hear my heart clearly:",
          "My phone may be away, but my thoughts are sitting right next to you, My Beautiful 💋.",
          "You never have to feel alone for even one minute, My sweet Honeyy ❤️❤️.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "Always in my heart, My Queen 👸",
      lines: [
        "Every star here is a tiny reminder of how thankful I am for you 🥹.",
        "Keep smiling that gorgeous smile for me, My Sweetudi 😍💗.",
        "I’m right here with you, always rooting for your happiness ❤️.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },

  // Edition 2
  {
    theme: "sunset",
    finishLabel: "Reach the golden glow",
    lastActionLabel: "Go to the sunset",
    intro: {
      kicker: "For My Sweetudi 🥰❤️❤️",
      title: "Little truths I never say enough",
      button: "Read them",
    },
    chapters: [
      {
        id: "truth-1",
        title: "You changed my whole world",
        sky: ["#1e1545", "#4c357c"],
        lines: [
          "Life before you felt quiet in an empty way — like something warm was missing.",
          "Then you smiled at me, cared for me, and filled every corner with light 💗.",
          "You made my life truly special, My lovely Honeyy ❤️❤️.",
        ],
        yourLines: [],
      },
      {
        id: "truth-2",
        title: "My Beautiful Queen 👸",
        sky: ["#311c56", "#874a90"],
        lines: [
          "Every little effort you make, every sweet text, every caring check-in — I notice it all 😍.",
          "You’re so gentle, so loyal, and so genuinely loving, My Sweet Heart 🥹.",
          "Sometimes I still wonder how I got lucky enough to have you ❤️.",
        ],
        yourLines: [],
      },
      {
        id: "truth-3",
        title: "When we fight, love stays",
        sky: ["#3c204e", "#ad5782"],
        lines: [
          "No bond is always smooth, and we’ve had hurtful, tearful days too 💗😭.",
          "Yet you never gave up on understanding me and holding our bond together.",
          "That loyalty proved me wrong about everything I doubted, My Sweetudi ❤️.",
        ],
        yourLines: [],
      },
      {
        id: "truth-4",
        title: "Offline never means distant",
        sky: ["#161a47", "#3f4a99"],
        lines: [
          "Even on busy hours when I can’t reply right away, you’re still my priority 🥰.",
          "Wrap yourself in warmth and feel this virtual hug and kiss 💋💋.",
          "I’m right here beside My Beautiful, even through the screen ❤️.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "Thank you for being you 💗",
      lines: [
        "You’re my Sweetudi, my Sweet Heart, and my whole peace 😍.",
        "Whenever you miss me, come back to these stars and feel me near 🥹.",
        "So deeply thankful for you today and every day, My Queen 👸❤️.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },

  // Edition 3
  {
    theme: "lanterns",
    finishLabel: "Release the last lantern",
    lastActionLabel: "Go to the final lantern",
    intro: {
      kicker: "For My Sweet Heart 💗💋",
      title: "Every reason I adore you",
      button: "See the stars",
    },
    chapters: [
      {
        id: "reason-1",
        title: "Your sweet, caring nature",
        sky: ["#23164d", "#55368c"],
        lines: [
          "You have the softest way of making everyone around you feel cared for, My lovely Honeyy ❤️.",
          "With you, love doesn’t feel stressful or fake — it feels real and safe 🥹.",
          "That sweetness is what won my whole heart, My Sweetudi 💗.",
        ],
        yourLines: [],
      },
      {
        id: "reason-2",
        title: "Your unshakeable loyalty",
        sky: ["#311a54", "#8a4688"],
        lines: [
          "In today’s generation, genuine loyalty feels almost impossible to find.",
          "Yet here you are — staying, understanding, and loving me purely 😍❤️.",
          "You didn’t just talk about love; you made me feel it every day, My Queen 👸.",
        ],
        yourLines: [],
      },
      {
        id: "reason-3",
        title: "Understanding beyond words",
        sky: ["#3e1f4c", "#c0628a"],
        lines: [
          "Even when fights hurt or days get heavy, you look past the noise into my heart 😭💗.",
          "Being understood like that is the rarest gift anyone ever gave me ❤️.",
          "You truly are my best life partner, My Beautiful 🥰.",
        ],
        yourLines: [],
      },
      {
        id: "reason-4",
        title: "With you in every hour",
        sky: ["#191b4c", "#4b3e97"],
        lines: [
          "Even when I’m offline or away from my phone, my heart stays tuned to yours 🥹.",
          "Take one deep breath and smile — feel me cheering for you right now ❤️.",
          "Sending all my love and forehead kisses to My sweet sweet Honey 💋💋.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "So grateful for our journey ❤️",
      lines: [
        "Every step with you made my life brighter and happier 😍💗.",
        "Rest your heart softly knowing you are cherished beyond measure, My Sweetudi.",
        "I’m right here with you, My Queen 👸❤️❤️.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },

  // Edition 4
  {
    theme: "heartbeat",
    finishLabel: "Feel the last beat",
    lastActionLabel: "Go to the final heart",
    intro: {
      kicker: "For My Beautiful 😍❤️",
      title: "What you proved to my heart",
      button: "Start",
    },
    chapters: [
      {
        id: "prove-1",
        title: "When I doubted real love",
        sky: ["#191340", "#422b75"],
        lines: [
          "There was a time I believed real understanding didn’t exist anymore.",
          "I thought people only stayed when things were easy and fun.",
          "And then you came into my life and changed my mind completely, My lovely Honeyy 🥹❤️.",
        ],
        yourLines: [],
      },
      {
        id: "prove-2",
        title: "You stayed through pain",
        sky: ["#2c184c", "#7b3d7d"],
        lines: [
          "Through hard days, pain, and arguments, you stayed right here holding on 💗😭.",
          "You chose patience, kindness, and understanding when walking away would be easier.",
          "That is why you mean the whole world to me, My Sweetudi ❤️❤️.",
        ],
        yourLines: [],
      },
      {
        id: "prove-3",
        title: "My Queen 👸, My Peace",
        sky: ["#3c2150", "#b85d87"],
        lines: [
          "You turned doubts into trust and quiet emptiness into warmth 😍.",
          "Calling you My Sweet Heart, My Queen, my best partner feels so natural 🥰.",
          "Because you truly earned every bit of love inside me ❤️.",
        ],
        yourLines: [],
      },
      {
        id: "prove-4",
        title: "Beside you even offline",
        sky: ["#171946", "#443d94"],
        lines: [
          "When I’m not available to message you right away, read these stars again 🌙.",
          "Nothing changes between us when my phone goes quiet — I’m still yours in heart 💗.",
          "Keep smiling, My sweet Honeyy 💋. I’ll be back with you soon ❤️.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "You made me believe ❤️🥹",
      lines: [
        "Thank you for proving every doubt wrong in the sweetest way possible 😍.",
        "You are loved, appreciated, and protected in my heart, My Beautiful 💗.",
        "Always with you, My Sweetudi ❤️❤️.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },

  // Edition 5
  {
    theme: "raindrops",
    finishLabel: "See the clear sky",
    lastActionLabel: "Go to the clear sky",
    intro: {
      kicker: "For My sweet sweet Honey 🥰❤️",
      title: "A pocket of me, waiting for you",
      button: "Open",
    },
    chapters: [
      {
        id: "pocket-1",
        title: "If you came here missing me",
        sky: ["#1e1549", "#4f378c"],
        lines: [
          "If you opened this because you missed me right now, My Sweetudi 🥹:",
          "First, let me send a big warm hug straight through your screen ❤️💗.",
          "Missing each other just proves how genuine our connection really is 😍.",
        ],
        yourLines: [],
      },
      {
        id: "pocket-2",
        title: "How special you make life",
        sky: ["#311b59", "#8c4b96"],
        lines: [
          "Everything in life feels softer and happier knowing you’re my partner ❤️.",
          "Your sweet voice, your loyal heart, your gentle care — I treasure it all 🥰.",
          "Before you, I never felt understood like this, My lovely Honeyy 💗.",
        ],
        yourLines: [],
      },
      {
        id: "pocket-3",
        title: "Thankful for every step",
        sky: ["#41214e", "#cc6b8b"],
        lines: [
          "I’m thankful for your laughter, your patience, and even how you stay after hard days 😭❤️.",
          "You’re the rarest, loveliest girl in this generation, My Queen 👸😍.",
          "My Sweet Heart, you deserve every gentle thing in this world 💋.",
        ],
        yourLines: [],
      },
      {
        id: "pocket-4",
        title: "Never alone here",
        sky: ["#151a48", "#3d4291"],
        lines: [
          "Though I’m offline or busy right this moment, my heart never logs off from you ❤️.",
          "Breathe easy, sip some water, and feel me sitting right beside you 🥹💗.",
          "I’m always closer than any screen makes it look, My Beautiful ❤️.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "Right here with you ❤️💗",
      lines: [
        "Every 45 minutes a fresh piece of my love waits here for My Sweetudi 😍.",
        "You are my Queen 👸, my comfort, and my favourite part of every day.",
        "Sending endless hugs and kisses 💋💋, My lovely Honeyy ❤️.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },
];

/**
 * Special 12:00 Night Story Editions — active from 12:00 AM to 6:00 AM IST.
 */
export const midnightStoryEditions: StoryConfig[] = [
  // Midnight Special 0
  {
    theme: "moonlight",
    finishLabel: "Hold the midnight moon",
    lastActionLabel: "Go to the midnight moon",
    intro: {
      kicker: "🌙 12:00 Night Special · For My lovely Honeyy ❤️❤️",
      title: "Our 12:00 Midnight Secret Under the Stars",
      button: "Open midnight story",
    },
    chapters: [
      {
        id: "mid-1",
        title: "It’s 12:00 night, My Sweetudi 🌙",
        sky: ["#07091b", "#1c1848"],
        lines: [
          "When the clock hits 12:00 night and the whole world goes quiet, My lovely Honeyy 🥹…",
          "My heart naturally slows down and thinks only of you ❤️❤️.",
          "Even if I’m offline or asleep right now, a special part of my love stays awake beside you 💗.",
        ],
        yourLines: [],
      },
      {
        id: "mid-2",
        title: "What midnight reminds me of",
        sky: ["#0b0f2c", "#2b205e"],
        lines: [
          "In the stillness of night, I realise even more how much you mean to my life 😍.",
          "Before you, nights felt empty and genuine understanding felt impossible to find.",
          "Then you arrived — My Sweet Heart ❤️, so loyal, so sweet, so deeply real 🥹💗.",
        ],
        yourLines: [],
      },
      {
        id: "mid-3",
        title: "My Queen 👸 Through Every Tear & Fight",
        sky: ["#131036", "#4b2468"],
        lines: [
          "At midnight, when feelings feel deeper, I want to thank you from my soul 😭❤️:",
          "Thank you for understanding me through painful days, misunderstandings, and fights 💗.",
          "Staying by my side proved me wrong about everything — you are my true Queen 👸🥰.",
        ],
        yourLines: [],
      },
      {
        id: "mid-4",
        title: "Held tight until morning",
        sky: ["#090c22", "#262863"],
        lines: [
          "If your thoughts are loud at 12:00 night, rest your head on my imaginary shoulder 🌙❤️.",
          "Close your eyes softly, feel my arms wrapped tight around you, and let every worry go 💋.",
          "My sweet sweet Honey 💗, you are deeply loved through every dark hour until sunrise ❤️❤️.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "🌙 Midnight Kisses for My Best Life Partner 💋",
      lines: [
        "Happy midnight moments to the sweetest, most loyal girl in this generation 🥹❤️.",
        "Sleep peacefully or breathe gently here — my heart stays right beside yours all night 💗.",
        "I love you endlessly, My Beautiful, My Sweetudi, My Queen 👸❤️❤️🥰.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },

  // Midnight Special 1
  {
    theme: "aurora",
    finishLabel: "Glow under the aurora",
    lastActionLabel: "Go to the aurora",
    intro: {
      kicker: "🌙 12:00 Night Special · For My Queen 👸💗",
      title: "While the world sleeps, my heart holds you",
      button: "Begin midnight walk",
    },
    chapters: [
      {
        id: "mid2-1",
        title: "12:00 Night whispers ❤️",
        sky: ["#060818", "#1a1746"],
        lines: [
          "Look at the clock — it’s the quiet midnight hour, My Beautiful 🌙🥹.",
          "This special story opens only at night just to wrap My lovely Honeyy in extra love 💗.",
          "Even when I’m unavailable right now, you are my favourite midnight thought ❤️.",
        ],
        yourLines: [],
      },
      {
        id: "mid2-2",
        title: "Why you’re my forever comfort",
        sky: ["#0e1131", "#332268"],
        lines: [
          "No one else has ever understood my heart the way you do, My Sweetudi 😍.",
          "You’ve handled hurt, patience, and hard times with a loyalty that leaves me speechless ❤️.",
          "You made my life special and proved true love is real in this generation 🥹💗.",
        ],
        yourLines: [],
      },
      {
        id: "mid2-3",
        title: "Same sky, same heartbeat",
        sky: ["#16123a", "#532a6d"],
        lines: [
          "Look outside for a second — the same midnight moon watching you is watching me too 🌙.",
          "Whenever night feels lonely, remember my heart is sitting right on your pillow beside you ❤️.",
          "Sending ten soft forehead kisses 💋💋💋 straight to My Sweet Heart 🥰.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "Goodnight to My Sweetest Soul 🌙❤️",
      lines: [
        "Let every anxious midnight thought melt away right now, My sweet Honeyy 💗.",
        "You’re my Queen 👸, my best life partner, and my safest home.",
        "Dream softly tonight — I’m right here with you till morning light 🥹❤️❤️.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },

  // Midnight Special 2
  {
    theme: "midnight-rose",
    finishLabel: "Keep the midnight rose",
    lastActionLabel: "Go to the midnight rose",
    intro: {
      kicker: "🌙 12:00 Night Special · For My Sweet Heart ❤️🥹",
      title: "A midnight love letter written in stars",
      button: "Read under the moon",
    },
    chapters: [
      {
        id: "mid3-1",
        title: "Only us in the quiet hour",
        sky: ["#050714", "#181847"],
        lines: [
          "After 12:00 night, everything feels softer and more honest, My Sweetudi 🌙💗.",
          "So here’s the honest truth straight from my heart: I am endlessly thankful for you ❤️.",
          "You’re the sweet, genuine girl I thought didn’t exist — and now you’re my whole world 😍.",
        ],
        yourLines: [],
      },
      {
        id: "mid3-2",
        title: "Holding you past every worry",
        sky: ["#0f1234", "#36256c"],
        lines: [
          "If anything today made you sad or tired, leave it right here under these stars 🥹.",
          "We’ve overcome fights and pain because our love is loyal and real ❤️❤️.",
          "Nothing in the dark can ever change how precious you are to me, My lovely Honeyy 💗.",
        ],
        yourLines: [],
      },
      {
        id: "mid3-3",
        title: "My arms around you tonight",
        sky: ["#1a143e", "#5b3275"],
        lines: [
          "Pull your blanket tight, breathe slowly, and feel my heart beating next to yours 🌙🥰.",
          "Even offline, I’m watching over your peace and sending all my warmth to My Queen 👸❤️.",
          "Rest your pretty eyes, My Beautiful — you deserve the gentlest sleep 💋💗.",
        ],
        yourLines: [],
      },
    ],
    finale: {
      title: "Always My Midnight Queen 👸🌙❤️",
      lines: [
        "Thank you for loving me, understanding me, and staying by my side 🥹💗.",
        "No matter how late the hour gets, you are never alone while my heart beats for you.",
        "Sweetest dreams, My sweet sweet Honey 😍❤️❤️💋.",
      ],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  },
];

export const story: StoryConfig = storyEditions[0];

export function getStoryForMoment(opts: { cycle: number; phase: Phase }): {
  story: StoryConfig;
  editionId: string;
  isMidnightSpecial: boolean;
} {
  const { cycle, phase } = opts;
  const list = phase === "midnight" ? midnightStoryEditions : storyEditions;
  const isMidnightSpecial = phase === "midnight";
  const baseIdx = ((cycle % list.length) + list.length) % list.length;
  const base = list[baseIdx];

  if (cycle >= 0 && cycle < list.length) {
    return {
      story: base,
      editionId: `${isMidnightSpecial ? "midnight" : "day"}-${baseIdx}`,
      isMidnightSpecial,
    };
  }

  // Cycles beyond the hand-crafted editions: compose fresh chapter lines across 500+ possibilities
  const comp = composeCompliments(cycle, phase);
  const smile = composeSmileReasons(cycle, phase);
  const tagline = composeHomeTagline(cycle, phase);
  const u1 = composeHeartUniverseEntry("loyalty", cycle, phase);
  const u2 = composeHeartUniverseEntry("presence", cycle + 3, phase);

  const dynamicChapters: Chapter[] = base.chapters.map((ch, idx) => {
    if (idx === 0) {
      return {
        ...ch,
        lines: [ch.lines[0], comp[0], smile[0]],
      };
    }
    if (idx === 1) {
      return {
        ...ch,
        lines: [u1.message.split(/\n{2,}/)[0], ch.lines[1] ?? comp[1], comp[2]],
      };
    }
    if (idx === base.chapters.length - 1) {
      return {
        ...ch,
        lines: [u2.message.split(/\n{2,}/)[0], tagline],
      };
    }
    return {
      ...ch,
      lines: [ch.lines[0], smile[idx % smile.length], comp[idx % comp.length]],
    };
  });

  const dynamicStory: StoryConfig = {
    ...base,
    intro: {
      ...base.intro,
      title: `${base.intro.title} · Part ${cycle + 1}`,
    },
    chapters: dynamicChapters,
    finale: {
      ...base.finale,
      lines: [base.finale.lines[0], u1.affirmation, comp[3]],
    },
  };

  return {
    story: dynamicStory,
    editionId: `${isMidnightSpecial ? "midnight" : "day"}-${cycle}`,
    isMidnightSpecial,
  };
}
