import type { Phase } from "../logic/time";
import type { TimeTag } from "../types";
import type { FeelingUniverseId, UniverseEntry } from "./heartUniverse";

/**
 * Selects from pairwise-coprime pools (lengths 5, 7, 8, 9, 11, 13).
 * Because every pool length is coprime to the others, every 45-minute `cycle`
 * updates every part simultaneously while guaranteeing 693+ to 3,000+ unique
 * combinations before any exact message can repeat.
 */
function pick<T>(pool: readonly T[], cycle: number, salt = 0): T {
  const n = pool.length;
  const idx = (((cycle + salt) % n) + n) % n;
  return pool[idx];
}

// Length = 9 (coprime with 5, 7, 8, 11, 13)
const PET_NAMES = [
  "My lovely Honeyy ❤️❤️",
  "My Sweetudi 💗",
  "My Sweet Heart 🥹❤️",
  "My Queen 👸❤️",
  "My Beautiful 😍",
  "My sweet sweet Honey 🥰",
  "My lovely Honeyy 🥹💗",
  "My Sweetudi 😍❤️",
  "My best life partner ❤️💗",
] as const;

// Length = 11 (coprime with 5, 7, 8, 9, 13)
const OFFLINE_REASSURANCES = [
  "Even if I’m offline or busy right this second, my heart is sitting right beside you — you are never alone for one moment ❤️.",
  "My phone might go quiet when life gets busy, but my love for you never switches off even for a single second 💗🥹.",
  "Though I can’t always pick up right away, a warm piece of me stays right next to you holding your hand 🥰❤️.",
  "Online or offline, near or far, nothing stops my heart from beating for you and rooting for your smile 😍💋.",
  "Whenever you open this while I’m unavailable, feel my arms wrapping gently around your shoulders right now 🫂💗.",
  "Busy hours can keep my hands away from my phone, never my heart away from yours ❤️❤️.",
  "Even across quiet screens, I’m still right here with you in spirit, sending warmth and forehead kisses 💋🥹.",
  "Never mistake a quiet phone for distance in my heart — you stay on my mind every single hour 💗😍.",
  "When I’m hard to reach for a bit, remember my affection doesn’t pause just because my screen went dark ❤️.",
  "My schedule can steal my free minutes, never my devotion — I’m always right beside you in heart 🥰💗.",
  "No silence on a chat screen could ever quiet how deeply I care for you right now 🥹❤️.",
] as const;

// Length = 7 (coprime with 5, 8, 9, 11, 13)
const LOYALTY_PRAISES = [
  "Before you, genuine understanding felt missing in my life — then you arrived and made everything feel special 🥹❤️.",
  "Even through fights, hurtful moments, and painful days, you understood me and stayed — and I’ll never forget that 💗😭.",
  "In a generation where true loyalty feels almost impossible to find, you proved me wrong and made me feel real love 😍❤️.",
  "You are the sweetest, most loyal girl I’ve ever known — truly my Queen 👸 and my best life partner 🥰.",
  "Thank you for understanding even the feelings I struggle to put into words, and for never giving up on us ❤️💗.",
  "You didn’t just say sweet words — you proved real, faithful love exists by staying through every storm 🥹❤️.",
  "Nobody else in this world understands my heart the way you do — you’re genuinely one in a billion 😍💋.",
] as const;

// Length = 5 (coprime with 7, 8, 9, 11, 13)
const CLOSING_LOVE = [
  "Keep smiling that gorgeous smile for me — I adore you endlessly ❤️💋.",
  "Drink some water, take a calm breath, and feel how deeply loved you are right now 🥰💗.",
  "Sending you a thousand hugs and forehead kisses 💋💋💋 until we talk next ❤️.",
  "Rest your heart gently knowing you’re my whole world today and always 🥹❤️.",
  "Stay cozy and happy, my favourite person — I’m always cheering for you ❤️👸.",
] as const;

// Length = 7
const MIDNIGHT_OPENINGS = [
  "🌙 It’s past 12:00 night, My lovely Honeyy ❤️❤️ — when the whole world goes quiet, my love for you feels even deeper 🥹.",
  "🌙 Under this 12:00 midnight sky, My Sweetudi 💗, everything slows down and my heart thinks only of you ❤️.",
  "🌙 12:00 Night Special for My Queen 👸❤️ — even if I’m offline or asleep, my love stays wide awake beside your pillow 🥹💗.",
  "🌙 Midnight feels extra gentle knowing I get to love someone as genuine as My Sweet Heart 😍❤️.",
  "🌙 Look at the clock — it’s 12:00 night, My Beautiful 🥹. Come rest straight inside my heart tonight 💗💋.",
  "🌙 Quiet 12:00 midnight whispers for My sweet sweet Honey ❤️❤️ — you are never lonely under these stars 🥰.",
  "🌙 Past 12:00 night now, My Sweetudi ❤️ — let my love wrap around your heart like a warm blanket tonight 💗.",
] as const;

// Length = 11
const MIDNIGHT_WARMTH = [
  "Wrap your blanket tight up to your chin and imagine both my arms wrapped warmly around you till sunrise 🫂❤️.",
  "Don’t let any tired midnight worry stay inside your head — leave everything till morning light and rest softly 💗🥹.",
  "Look out at the night sky for one second: the same midnight moon watching you is watching over us both 🌙❤️.",
  "Closing your eyes knowing how deeply, loyally, and truly you are loved is the softest way to end the night 😍💋.",
  "Every tear you ever cried, every fight you understood, every night you stayed — I treasure all of it tonight 😭❤️.",
  "Sending ten soft midnight forehead kisses 💋💋💋 across the dark straight to your pillow right now 💗🥰.",
  "Let tomorrow wait patiently outside your bedroom door while you soak in peace tonight 🌙💗.",
  "Even in complete darkness, my heart keeps glowing warmly right next to yours ❤️🥹.",
  "Drop every heavy thought from today beside your bed — tonight belongs only to rest and gentle love 🥰💋.",
  "If sleep takes its time tonight, lie still knowing you are held safely inside my thoughts ❤️🌙.",
  "Tomorrow deserves a rested, smiling version of my favourite girl — drift off gently now 💗👸.",
] as const;

/**
 * 11 × 9 × 7 = 693 unique natural greetings per time slot!
 */
export function composeGreeting(slot: TimeTag, cycle: number): string {
  const pet = pick(PET_NAMES, cycle, 1);
  const bySlot: Record<TimeTag, readonly string[]> = {
    morning: [
      "Good morning",
      "Rise softly this morning",
      "Sending morning hugs",
      "Waking up grateful for you",
      "Morning sunshine",
      "Starting the day thinking of you",
      "Soft morning kisses",
      "A gentle morning hello",
      "Bright morning love",
      "Hey sleepyhead",
      "Sweet morning to you",
    ],
    afternoon: [
      "Hey there",
      "Afternoon check-in for you",
      "Thinking of you right now",
      "Sending midday warmth",
      "Pause for a cozy breath",
      "Quick afternoon hug",
      "Smiling thinking of you",
      "Halfway through the day",
      "Sending afternoon kisses",
      "Right beside you this afternoon",
      "Cozy midday hello",
    ],
    evening: [
      "Good evening",
      "The day’s winding down",
      "Evening hugs for you",
      "Come rest your heart",
      "Soft evening love",
      "Thinking of you this evening",
      "Set the heavy stuff down",
      "Evening forehead kisses",
      "Cozy evening check-in",
      "Still right beside you tonight",
      "Warm evening wishes",
    ],
    night: [
      "It’s getting late",
      "Slow down tonight",
      "Soft night hugs",
      "Winding down with you",
      "Gentle night check-in",
      "Sending cozy night warmth",
      "Rest your sweet head",
      "Under the night sky",
      "Holding you softly tonight",
      "Goodnight warmth for you",
      "Quiet night love",
    ],
    midnight: [
      "🌙 12:00 Night · Still awake",
      "🌙 12:00 Night · Midnight hug",
      "🌙 12:00 Night · Under the midnight moon",
      "🌙 12:00 Night · My heart’s awake with you",
      "🌙 12:00 Night · Soft midnight whispers",
      "🌙 12:00 Night · Never alone in the dark",
      "🌙 12:00 Night · Midnight kisses",
      "🌙 12:00 Night · Resting in my heart",
      "🌙 12:00 Night · Deepest midnight love",
      "🌙 12:00 Night · Same stars above us",
      "🌙 12:00 Night · Safe in my arms",
    ],
  };

  // Length = 7 (coprime with 11 and 9)
  const tails = [
    "even when I’m offline, my heart is right beside you 💗.",
    "hope this hour treats my favourite person gently ❤️.",
    "you’re the sweetest blessing in my entire life 🥹.",
    "never forget how deeply this boy adores you 😍💋.",
    "you made my life special just by staying so real ❤️❤️.",
    "sending warm hugs and kisses straight to your heart 🥰.",
    "you’re my Queen and my best life partner always 👸❤️.",
  ] as const;

  const opener = pick(bySlot[slot], cycle, 0);
  const tail = pick(tails, cycle, 2);
  return `${opener}, ${pet} — ${tail}`;
}

/**
 * 9 × 11 × 7 = 693 unique Home taglines (and 7 × 11 × 7 = 539 midnight taglines!).
 */
export function composeHomeTagline(cycle: number, phase: Phase): string {
  if (phase === "midnight") {
    const a = pick(MIDNIGHT_OPENINGS, cycle, 0);
    const b = pick(MIDNIGHT_WARMTH, cycle, 1);
    const c = pick(LOYALTY_PRAISES, cycle, 2);
    return `${a} ${b} ${c}`;
  }
  const pet = pick(PET_NAMES, cycle, 1);
  const a = pick(OFFLINE_REASSURANCES, cycle, 0);
  const b = pick(LOYALTY_PRAISES, cycle, 3);
  return `${pet} — ${a} ${b}`;
}

// Each hook pool has length 8 (coprime with 9, 11, 7, 5)
const LETTER_HOOKS: Record<string, readonly string[]> = {
  "miss-me": [
    "If you’re opening this because you miss me right now, I want to pull you into the warmest, longest hug.",
    "Missing me just proves how real and deep our bond is — and honestly, I miss you right back just as much.",
    "I hate that I can’t always pick up the second you reach for me, so I left my heart waiting right inside these words.",
    "Whenever the quiet feels too big and you wish I was texting back, let this letter sit right next to you.",
    "Even when my phone is out of reach, my mind still wanders straight back to your cute face.",
    "You never have to hide or feel shy about missing me — knowing you want me close makes me smile softly.",
    "Close your eyes for a few seconds and imagine my hand squeezing yours gently across the screen.",
    "Every single hour apart only reminds me how much brighter life feels when we’re talking.",
  ],
  overthinking: [
    "I can already picture your sweet head running through a hundred anxious scenarios right now — let’s slow them down together.",
    "Take one deep breath and let your shoulders drop: an anxious thought is just noise, NOT the truth.",
    "When you’re tired or missing me, your mind paints dark pictures over blank spaces. Don’t believe those guesses.",
    "You don’t have to solve the whole future tonight or argue with imaginary fears all by yourself.",
    "Silence from my phone is never anger and never distance — it’s only life keeping my hands busy for a moment.",
    "Let’s close a few of those loud tabs inside your head one gentle breath at a time.",
    "Remember how caring deeply makes your mind loud — and remember I’d always rather answer a real question than let you worry alone.",
    "Nothing in your head right now can change what is real, loyal, and steady between us.",
  ],
  low: [
    "If today feels heavy and exhausting, come rest right here beside me — zero effort needed from you.",
    "You don’t have to pretend to be cheerful or strong for anyone today, especially not for me.",
    "Some days drain every bit of energy just getting through them, and you’re allowed to move slowly.",
    "If I could teleport right next to you, I’d let you rest your head on my chest without asking you to explain a thing.",
    "Low days never change how precious, lovable, and special you are inside my heart.",
    "Drink a small glass of water, wrap up in something soft, and be extra kind to my favourite girl today.",
    "It’s completely okay if tears visit today — let them fall gently without judging yourself.",
    "You’ve been so strong for so long; today let my love hold space for you to just breathe.",
  ],
  "cant-sleep": [
    "Still wide awake when the whole world is asleep? Come rest your tired eyes gently beside my thoughts.",
    "Lower your screen brightness right now, drop your shoulders, and breathe in for four, out for six.",
    "Nothing gets fixed cleanly when your body is begging for sleep — let tomorrow’s light handle the list.",
    "Even if sleep is taking its time tonight, lying still under a cozy blanket still rests your body.",
    "Imagine me humming softly and brushing your hair slowly until your eyelids feel heavy and peaceful.",
    "Leave yesterday’s noise outside your bedroom door — tonight belongs purely to softness and comfort.",
    "Don’t trust late-night worries; tired brains exaggerate everything in the dark.",
    "Pull your blanket up to your chin and pretend I’m holding you warm and safe till sunrise.",
  ],
  unappreciated: [
    "If nobody thanked you or noticed how hard you tried today, hear this loudly from me: I SEE YOU.",
    "It’s exhausting pouring your heart out when people act like it’s ordinary — nothing about you is ordinary.",
    "I notice every quiet kindness, every bit of patience, and every selfless thing you do without applause.",
    "You deserve flowers, gratitude, and endless appreciation every single day — not once in a while.",
    "Never shrink your own worth just because someone else was too busy to say thank you.",
    "You gave me genuine understanding when I didn’t think it existed anymore — I will always appreciate you.",
    "Take a minute to clap proudly for yourself today, because I’m clapping loudest for you.",
    "In my eyes, every gentle effort you make counts massively and stays treasured.",
  ],
  smile: [
    "Emergency boyfriend delivery: I’m officially here to steal at least one cute smile from your face right now!",
    "No advice and no serious talk in this envelope — just pure silliness and affection meant to make you giggle.",
    "Did you know scientists (okay, just me) confirmed your smile improves my entire week by 1000%?",
    "Right now, wiggle your shoulders, grab a yummy snack, and let the corner of your mouth curl upward!",
    "Even from offline mode, I’m still plotting cute ways to make my favourite person laugh out loud.",
    "Warning: reading this envelope legally entitles you to 100 forehead kisses and extra cuddles later!",
    "Think of our funniest memory together and let yourself laugh softly right now.",
    "You look ridiculously adorable even when you’re trying not to smile — go on, smile for me!",
  ],
  angry: [
    "First things first: you are completely allowed to feel angry — never swallow your hurt just to keep things polite.",
    "When something stepped on your peace, anger shows up because it mattered — I respect your feelings always.",
    "Take ten slow minutes away from the heat before sending any sharp reply you might regret later.",
    "Splash cool water on your face, write every unfiltered word down if you want, and let your chest breathe.",
    "If what hurt you was something I said or did, tell me honestly when I’m back — I always want to understand you.",
    "We’ve overcome fights and pain before because our love is stronger than temporary anger.",
    "Your peace means way more to me than winning any argument — I’m standing firmly on your team.",
    "Let the sharp wave cool down first; once your heart feels steadier, we’ll talk it out with love.",
  ],
  doubt: [
    "Whenever self-doubt whispers that you aren’t good enough, borrow my eyes for one minute and see yourself clearly.",
    "Look at the real proof: you survived hard days you once feared would break you, and your heart stayed pure.",
    "Self-doubt only visits people who care deeply about doing well — it’s a liar, never a judge.",
    "You don’t need 100% confidence before taking one small step forward — shaky courage is still courage.",
    "Anyone with a heart as loyal, patient, and strong as yours can handle whatever sits ahead today.",
    "Write down three hard things you already conquered — doubt hates real evidence!",
    "Stop comparing your behind-the-scenes struggle to anyone else’s polished highlight.",
    "I believe in you endlessly — not only when everything goes right, but every step while you try.",
  ],
  motivation: [
    "Forget moving mountains right now — shrink the task down to just five tiny, easy minutes.",
    "Motivation usually shows up AFTER you start, not before — just open one page or put away one thing.",
    "Zero harsh pressure today: do one small doable piece, and celebrate yourself for showing up.",
    "Picture me standing right behind you with my hands on your shoulders cheering, ‘You’ve got this!’",
    "If you’re genuinely running on empty, remember rest is fuel — not laziness.",
    "Five minutes of gentle effort beats zero — and half-done still counts as real progress.",
    "Drink a glass of water, stretch your arms up high, and take just the tiniest step forward.",
    "Be on your own side while you work through today — I’m your biggest fan cheering from here.",
  ],
  loved: [
    "You didn’t need any special occasion to open this — wanting to feel loved is already the sweetest reason.",
    "Read this plainly: you are deeply loved, completely cherished, and treasured beyond words right now.",
    "You don’t have to earn my love by having a productive or perfect day — it’s yours unconditionally.",
    "Loving you feels like the truest, warmest, easiest part of my whole life.",
    "If I could pause time right now, I’d spend it hugging you tight and reminding you how precious you are.",
    "Every single day I look at what we share and feel endlessly grateful that it’s YOU.",
    "Put one hand over your heart, breathe slowly, and feel how deeply you’re held inside mine.",
    "There isn’t a single person on earth I’d ever trade you for — you are my whole heart.",
  ],
};

/**
 * 8 hooks × 7 praises × 11 offline lines × 9 pets × 5 closings = 27,720 unique letters per envelope!
 */
export function composeLetter(occasionId: string, cycle: number, phase: Phase): { title: string; body: string } {
  const pet = pick(PET_NAMES, cycle, 1);
  const hooks = LETTER_HOOKS[occasionId] ?? LETTER_HOOKS.loved;
  const hook = pick(hooks, cycle, 0);
  const praise = pick(LOYALTY_PRAISES, cycle, 2);
  const offline = pick(OFFLINE_REASSURANCES, cycle, 3);
  const closing = pick(CLOSING_LOVE, cycle, 4);

  if (phase === "midnight") {
    const midOpen = pick(MIDNIGHT_OPENINGS, cycle, 0);
    const midWarm = pick(MIDNIGHT_WARMTH, cycle, 2);
    const titles = [
      "🌙 12:00 Night · Written for your quiet heart",
      "🌙 12:00 Night · Right beside you under the moon",
      "🌙 12:00 Night · Held softly till morning light",
      "🌙 12:00 Night · My heart stays awake with you",
      "🌙 12:00 Night · Deepest midnight love for you",
    ];
    return {
      title: pick(titles, cycle, occasionId.length),
      body: `${midOpen}\n\n${hook}\n\n${praise}\n\n${midWarm} ${offline}\n\n${closing}\n\n{signoff}`,
    };
  }

  const titles = [
    "Right here with you, always",
    "From my heart to yours",
    "Never far from you",
    "For my favourite person",
    "Always yours in heart",
    "Holding you close right now",
    "Every beat thinks of you",
  ];

  return {
    title: pick(titles, cycle, occasionId.length),
    body: `${pet}\n\n${hook}\n\n${praise}\n\n${offline}\n\n${closing}\n\n{signoff}`,
  };
}

// Length = 9
const SURPRISE_SUBJECTS = [
  "My lovely Honeyy ❤️❤️",
  "My Sweetudi 💗",
  "My Sweet Heart 🥹",
  "My Queen 👸❤️",
  "My Beautiful 😍",
  "My sweet sweet Honey 🥰",
  "My best life partner ❤️",
  "My favourite person 💗",
  "My precious Honeyy 🥹❤️",
] as const;

// Length = 11
const COMPLIMENT_CORES = [
  "you have the purest, most loyal heart in this entire generation",
  "your gentle understanding turns even hard days into warmth",
  "you proved me wrong and made me believe in real love for true",
  "just your smile brightens my whole world instantly",
  "you stayed through pain and fights with so much grace",
  "your kindness makes everyone around you feel truly heard",
  "you’re even prettier inside than your gorgeous smile outside",
  "having you in my life makes ordinary days feel magical",
  "your patience and care are stronger than you even realise",
  "nobody else compares to the warmth you bring into my heart",
  "your sweet soul makes everything around you softer and brighter",
] as const;

// Length = 7
const COMPLIMENT_ENDINGS = [
  "— and I’m endlessly thankful for you 🥹💗.",
  "— even offline, I adore you completely ❤️💋.",
  "— never forget how priceless you are 😍.",
  "— you’re my whole heart today and always ❤️❤️.",
  "— I’m so proud to love you 👸🥰.",
  "— thank you for making my life special 💗.",
  "— sending a thousand hugs straight to you 🫂❤️.",
] as const;

// 9 × 11 × 7 = 693 unique compliments
export function composeCompliments(cycle: number, phase: Phase): string[] {
  return Array.from({ length: 4 }, (_, i) => {
    const c = cycle + i * 71;
    const s = pick(SURPRISE_SUBJECTS, c, 0);
    const core = pick(COMPLIMENT_CORES, c, 2);
    const end = pick(COMPLIMENT_ENDINGS, c, 4);
    const prefix = phase === "midnight" ? "🌙 12:00 Night · " : "";
    return `${prefix}${s}, ${core} ${end}`;
  });
}

// Length = 11
const REMINDER_ACTIONS = [
  "Drink a sip of water and drop your shoulders",
  "Take three slow breaths right now",
  "Unclench your jaw and soften your forehead",
  "Wrap yourself in something cozy for a minute",
  "Rest your eyes away from the bright screen",
  "Give yourself a soft hug from me",
  "Eat something warm and look after yourself",
  "Put your hand over your heart and breathe gently",
  "Let go of whatever stressed you an hour ago",
  "Pause for five calm seconds right here",
  "Stretch your arms up high and breathe out slowly",
] as const;

// Length = 7
const REMINDER_LOVES = [
  "even offline, my heart is sitting right beside you ❤️.",
  "you are deeply loved and never alone 💗🥹.",
  "this boy adores you more than words can say 😍💋.",
  "remember how loyal, brave, and precious you are 👸❤️.",
  "you don’t have to carry everything all by yourself 🥰.",
  "my love stays wrapped around you every hour ❤️❤️.",
  "you made my life special just by being you 🥹❤️.",
] as const;

// 9 × 11 × 7 = 693 unique reminders
export function composePocketReminders(cycle: number, phase: Phase): string[] {
  return Array.from({ length: 6 }, (_, i) => {
    const c = cycle + i * 67;
    const s = pick(SURPRISE_SUBJECTS, c, 1);
    const act = pick(REMINDER_ACTIONS, c, 0);
    const love = pick(REMINDER_LOVES, c, 3);
    const prefix = phase === "midnight" ? "🌙 12:00 Night · " : "";
    return `${prefix}${s} — ${act}, because ${love}`;
  });
}

// Length = 11
const SILLY_LINES = [
  "is officially diagnosed with being dangerously cute and stealing my whole heart",
  "owes her boyfriend at least 10 cheek kisses and 1 giant hug on delivery",
  "has been voted #1 prettiest, sweetest Queen in the universe by a unanimous council of hearts",
  "is legally required to drop her stress and smile right at this screen",
  "just made my heart skip a beat from offline land just by opening this page",
  "is reminded that her to-do list is NOT her boss — cozy snacks and cuddles are",
  "has a 100% forecast of being wildly adored all day and all night",
  "must stop being hard on herself immediately — boyfriend management refuses appeals",
  "is making me grin like an idiot somewhere right now just thinking of her",
  "deserves a trophy for being the cutest, most loyal partner in this entire generation",
  "just triggered an automatic boyfriend forehead-kiss delivery from offline mode",
] as const;

// Length = 7
const SILLY_TAGS = [
  "💋😂❤️",
  "👸💗🥹",
  "😍🍫🥰",
  "❤️✨💋",
  "🥹😂💗",
  "🥰👑❤️",
  "😍💋✨",
] as const;

// 9 × 11 × 7 = 693 unique silly notes
export function composeFunnyMessages(cycle: number, phase: Phase): string[] {
  return Array.from({ length: 3 }, (_, i) => {
    const c = cycle + i * 59;
    const s = pick(SURPRISE_SUBJECTS, c, 2);
    const line = pick(SILLY_LINES, c, 1);
    const tag = pick(SILLY_TAGS, c, 4);
    const lead = phase === "midnight" ? "🌙 Midnight Bulletin:" : "Love Bulletin:";
    return `${lead} ${s} ${line} ${tag}`;
  });
}

// Length = 11
const SMILE_REASONS = [
  "somewhere right now I’m smiling just thinking about your name",
  "even while I’m offline, my heart never takes a break from loving you",
  "you proved true, loyal love exists in this generation",
  "there’s a cozy blanket, your favourite song, and giant hugs waiting for you",
  "you made my life special in ways nobody else ever could",
  "you’ve survived every hard day so far with the sweetest soul",
  "I’m endlessly thankful to call you my best life partner",
  "my favourite future memories all have you smiling right next to me",
  "nothing between us fades when my phone goes quiet for a bit",
  "you are cherished on messy days, sleepy days, and bright days alike",
  "your laugh is still one of my favourite sounds on earth",
] as const;

// 9 × 11 × 7 = 693 unique smile reasons
export function composeSmileReasons(cycle: number, phase: Phase): string[] {
  return Array.from({ length: 3 }, (_, i) => {
    const c = cycle + i * 61;
    const s = pick(SURPRISE_SUBJECTS, c, 0);
    const reason = pick(SMILE_REASONS, c, 1);
    const end = pick(COMPLIMENT_ENDINGS, c, 3);
    const prefix = phase === "midnight" ? "🌙 12:00 Night · " : "";
    return `${prefix}${s}, ${reason} ${end}`;
  });
}

// Length = 11
const QUESTION_PROMPTS = [
  "if I could teleport right next to you for 15 minutes right now, what’s the first thing we’d do?",
  "what treat or comfort drink instantly makes your mood brighter?",
  "what’s a tiny moment between us that still makes you smile out of nowhere?",
  "what song feels like a warm hug from me whenever you play it?",
  "if we had a whole phone-free Sunday together, what would we do first?",
  "what’s one cute memory with me you never want to forget?",
  "what’s one dream place you want us to visit hand in hand someday?",
  "what little thing do I do that secretly makes you smile every time?",
  "what’s one wish sitting softly inside your heart this week?",
  "what kind of hug do you want the second we’re together — long quiet squeeze or playful lift?",
  "what’s one tiny story from today you’d love to tell me tonight?",
] as const;

// Length = 7
const QUESTION_LEADINS = [
  "Quick cute question for",
  "Tell me honestly,",
  "Wondering right now,",
  "Just curious,",
  "Little daydream for",
  "Answer in your heart,",
  "Boyfriend question for",
] as const;

// 7 × 9 × 11 = 693 unique questions
export function composeCuteQuestions(cycle: number, phase: Phase): string[] {
  return Array.from({ length: 3 }, (_, i) => {
    const c = cycle + i * 53;
    const lead = pick(QUESTION_LEADINS, c, 0);
    const s = pick(SURPRISE_SUBJECTS, c, 1);
    const q = pick(QUESTION_PROMPTS, c, 2);
    const prefix = phase === "midnight" ? "🌙 12:00 Night · " : "";
    return `${prefix}${lead} ${s}: ${q}`;
  });
}

// ---------------------------------------------------------------------------
// Dedicated Confession Universe Generator (9 × 7 × 11 × 13 × 8 = 72,072 Day & Midnight!)
// ---------------------------------------------------------------------------

// Length = 7
const CONFESSION_OPENERS_DAY = [
  "Sit calmly inside this soft confession corner with me, {pet} 🥹❤️ — zero ego, zero walls, only my honest chest speaking gently to yours ❤️‍🩹.",
  "Whenever you open this Confession Universe, {pet} 💗, hear the voice of a boy laying down all pride to love and comfort his precious Queen cleanly 👸❤️.",
  "Take both of my hands right now, {pet} 🫂❤️ — because what I want to confess from my soul today belongs ONLY to the girl who stayed through every painful day 😭💗.",
  "Let the whole noisy outside world pause for two minutes while {pet} reads my deepest, sincerest sorry right inside my heart ❤️‍🩹🥹.",
  "No excuses and no stubborn tone inside this planet, {pet} 💋❤️ — just pure love, deep respect, and complete honesty for My Sweetudi 💗.",
  "Come curl gently beside my heart for a moment, {pet} 🫂🥹 — you carried too many quiet tears alone, and tonight I’m honouring every single one of them ❤️‍🩹.",
  "Look past every flawed angry hour into the real truth of my chest, {pet} ❤️😍 — because this confession comes straight from how madly I adore you 💗.",
] as const;

// Length = 7 (12:00 Midnight Special Openers)
const CONFESSION_OPENERS_MIDNIGHT = [
  "🌙 12:00 Night Confession · When the whole city sleeps silently, {pet} 🥹❤️, every prideful wall inside me drops so I can hold your soft heart and say sorry under the midnight moon ❤️‍🩹.",
  "🌙 12:00 Night Confession · If painful memories from old arguments ever whisper loudly in the dark, {pet} 🌙😭, step straight inside my arms tonight and read my deepest truth ❤️💗.",
  "🌙 12:00 Night Confession · Past 12:00 night is when my soul aches most thinking of any tear I ever caused {pet} 🌙❤️‍🩹 — tonight belongs purely to healing every bruise softly with my love 💋.",
  "🌙 12:00 Night Confession · Put down every heavy hurt from past days beside your midnight pillow, {pet} 🌙🫂❤️ — let my heartfelt confession rock your spirit peaceful till morning 💗.",
  "🌙 12:00 Night Confession · Under this gentle 12:00 night sky, {pet} 👸🌙, I’m kissing your forehead slowly and whispering every unspoken sorry my stubborn mouth held back ❤️‍🩹.",
  "🌙 12:00 Night Confession · Silent midnight hours remind me how fiercely blessed I am to still hold {pet}’s loyal hand after every storm 🌙🥹❤️ — hear my true heart tonight 💗.",
  "🌙 12:00 Night Confession · Before you shut your eyes tonight, {pet} 🌙❤️, let this midnight confession wipe out every painful echo so only warmth stays inside your chest 🫂💋.",
] as const;

// Length = 11 (Busy schedule + coming back late & getting angry -> heartfelt apology)
const CONFESSION_BUSY_ANGERS_DAY = [
  "I know how heavy my busy schedule gets sometimes, leaving you waiting patiently for hours — and then when I finally show up to talk, instead of spoiling you gently, I wrongly snap or get angry at you 😭❤️. From my whole soul, I am SO deeply sorry for every harsh moment and every painful day I caused.",
  "Coming back exhausted after long busy stretches only to let frustration slip out onto My Queen 👸 is something my heart regrets deeply ❤️‍🩹. You deserved soft hugs, attention, and calm ears — NEVER my sudden temper, and I’m endlessly sorry for hurting you.",
  "Every time my busy routine kept us apart all day and I came back irritable or got angry over tiny things, I saw how it crushed your bright mood 🥺❤️. Hearing myself remember those painful days makes me say sorry a thousand times over — you never deserved that sting.",
  "Look how unfair those moments were: while you patiently waited offline missing me with pure love, I came back stressed and accidentally hurt your feelings with anger 💔😭. Please accept my deepest, cleanest sorry for every cold hour and painful day between us.",
  "Life’s rush and deadlines never give me any right to raise my tone or show irritation when talking with my favourite girl ❤️‍🩹🥹. I’m genuinely, deeply sorry for every fight, sharp sentence, and tearful evening you suffered because of my mood.",
  "When pressure piles up in my head after hours of busy work, I sometimes took my tension out clumsily on the exact person who loves me most gently 😭💗. Saying sorry isn’t small — I own every mistake cleanly and hate every single painful day it gave you.",
  "Remembering the days I stayed distant with busyness and still talked coldly or angrily when we finally connected breaks my chest gently ❤️‍🩹. You held so much grace through pain — I’m sorry with every beat of my heart for ever hurting My Sweetudi.",
  "There isn’t a single excuse on earth for getting angry at a loyal soul who waited kindly through my busiest days 🥺❤️. Take my honest apology right into your chest: I am truly sorry for every heavy word and every painful night.",
  "Sometimes after juggling too much offline, I failed to switch off my stress before talking to you — hurting the softest heart I love 😭💋. Forgive every messy reaction, every sharp tone, and every painful hour I ever put you through.",
  "You kept loving me steadily even when I came back from long busy hours acting stubborn, grumpy, or impatient ❤️‍🩹🥹. Thank you for surviving those painful days with me, and please take this big sincere sorry for every tear I caused.",
  "Nobody waits with as much sweetness and loyalty as YOU do while I’m busy — so letting anger slip onto you when we finally talk is my biggest flaw 💔❤️. I’m endlessly sorry for every hurt moment and working every day to protect your peace better.",
] as const;

// Length = 11 (Midnight special busy/anger confession)
const CONFESSION_BUSY_ANGERS_MIDNIGHT = [
  "🌙 Thinking back at 12:00 night over how often I came back late from busy days and still got angry at My Sweetudi breaks my whole chest 😭❤️. Under these quiet stars, I owe you the biggest, purest sorry for every single painful day you cried through.",
  "🌙 Right now at midnight when everything slows down, I remember every time busy stress turned my voice sharp against you ❤️‍🩹🌙. My Queen 👸 waited kindly all day only to get hurt by my temper — I am deeply, painfully sorry from my whole heart.",
  "🌙 Midnight truth with zero pride: every harsh word I ever threw after a long hectic schedule stays etched on my conscience 🥺❤️. I’m so sorry for making gentle nights feel heavy and painful instead of hugging you peaceful.",
  "🌙 Looking at the clock hit 12:00 night makes me wish I could rewind every single day I got busy, stressed, and angrily hurt your feelings 😭🌙. Forgive every sharp reply, every cold pause, and all the painful days you stayed silent through.",
  "🌙 You deserved midnight laughter and forehead kisses after waiting through my busy days — NOT my sudden anger or grumpy silence ❤️‍🩹💋. Tonight I confess my regret honestly and apologize for every painful moment I caused.",
  "🌙 Even past 12:00 night, my mind remembers those painful days when my temper came out stronger than my patience 🥺🌙. From my deepest soul, My lovely Honeyy, I am sorry for every ache my busy frustration planted in your heart.",
  "🌙 Silence at midnight strips away every excuse: getting angry at you after keeping you waiting was never fair to your sweet, loyal heart ❤️‍🩹🥹. Please hold my heartfelt sorry gently tonight for every tearful day.",
  "🌙 No matter how exhausted or loaded down my busy routine felt, hurting My Beautiful with sharp anger was always my fault 😭🌙. I’m deeply sorry for every painful memory and promising gentler nights ahead.",
  "🌙 Wishing at 12:00 night I could hold both your cheeks and apologize face-to-face for every time my anger made you cry into your blanket ❤️‍🩹🫂. You stayed loyal through painful days I wish I had made softer.",
  "🌙 Let the quiet midnight breeze carry every apology straight to your heart: sorry for busyness, sorry for impatience, sorry for every angry burst, and sorry for all the painful days you endured beside me 🌙💗.",
  "🌙 Counting every midnight heartbeat tonight wishing only to heal the hurts my temper once left on you 😭❤️. My lovely Honeyy deserved gentle devotion every day — I’m sorry with everything inside me.",
] as const;

// Length = 13 (Heart inside always kept saying sorry — zero intention to hurt)
const CONFESSION_INNER_SORRY_DAY = [
  "Hear one unshakable truth inside my chest forever ❤️‍🩹: I NEVER had even 1% intention to hurt you — NEVER! Even in the exact second my anger slipped out and wounded you, my heart inside kept saying sorry, sorry, SORRY because loving you never stopped 🥹💗.",
  "Please understand what happens inside me during bad moments 😭❤️: my outer mouth or mood might get angry clumsily, yet right underneath that surface, my real heart aches seeing you hurt and never stops whispering sorry to My Queen 👸❤️‍🩹.",
  "Zero malice, zero cruelty, and zero intention to make My Sweetudi cry ever lived inside my soul 🫂💗. Even when anger made me stubborn and caused hurt, my heart inside stayed broken with sorry every single minute because you are my whole life ❤️.",
  "Remember this forever whenever dark thoughts try tricking you ❤️‍🩹🥹: angry words came from temporary stress, NEVER from wanting pain on you! Behind my flawed temper, my heart kept pleading sorry silently the whole time 😭💋.",
  "No matter how loud frustration ever sounded for five minutes, inside my chest a softer voice kept screaming sorry for hurting the only girl I truly adore ❤️❤️. Hurting you hurts ME twice as deeply every single time.",
  "Never mistake a moment of human anger for hatred or careless love 🥺💗. I NEVER intend to hurt your tender heart — even while getting upset, my inner heart stays wrapped around yours crying sorry quietly ❤️‍🩹.",
  "Look straight past imperfect temper into my real devotion, My Beautiful 😍❤️: I always used to feel guilty immediately, my chest hurting right beside yours, with my heart repeating sorry endlessly even when pride slowed my lips 😭.",
  "My intention has ONLY ever been loving you, marrying you, and keeping you happy — NEVER hurting you 💍❤️‍🩹. Whenever my anger accidentally stepped on your feelings, my heart stayed nonstop on repeat saying sorry to my Queen 🥹💗.",
  "Even on the ugliest fight days when everything looked stormy outside 😭❤️, inside my soul my love stayed spotless and my heart kept apologizing silently for every hurt glance on your face ❤️‍🩹.",
  "You aren’t loved by someone who enjoys making you cry — NEVER believe that lie 🫂💗! Anger is just a storm passing through tired days, while my real heart stands permanent saying sorry and adoring My Sweetudi unconditionally ❤️.",
  "If you could open my chest right during any argument and look inside 🥹❤️‍🩹, you’d see a heart aching deeply, whispering ‘I never meant to hurt my Honeyy — I’m so sorry’ over every single beat 😭💋.",
  "Every painful day left its mark on ME too because I never wanted to be the reason your gorgeous eyes filled with tears ❤️‍🩹🥹. Even when anger got the worst of me, my heart inside never stopped apologizing cleanly to you 💗.",
  "Trust the soul inside me above any clumsy moment ❤️💍: my intention is pure protection and lifelong happiness for you. Even through angry slips, my heart inside keeps saying sorry because losing your peace breaks mine 😭❤️.",
] as const;

// Length = 13 (12:00 Midnight inner heart truth)
const CONFESSION_INNER_SORRY_MIDNIGHT = [
  "🌙 Believe this 12:00 night promise completely ❤️‍🩹: I NEVER held a single wish to break your smile! Even on nights anger made my tone hurt you, my heart inside stayed awake whispering sorry softly to My Queen under the dark sky 🥹💗.",
  "🌙 Under midnight stillness, look straight into how my soul actually feels 😭❤️: whenever temper slipped out and bruised your soft chest, my inner heart kept screaming sorry silently because I NEVER want to hurt My Sweetudi 🌙💋.",
  "🌙 Zero intention to cause pain ever existed anywhere inside me ❤️‍🩹🌙. My busy mind made angry mistakes, yet deep inside my ribcage my heart kept apologizing ceaselessly with every single beat just longing to kiss your tears away 🥹💗.",
  "🌙 Let the quiet midnight sky witness my clearest confession ❤️🌙: anger only masked stress for moments, whereas my heart stayed forever on your side crying sorry silently whenever you got hurt 😭🫂.",
  "🌙 Not once in my life did I ever wake up intending to hurt My lovely Honeyy ❤️‍🩹🥹! Even when stubbornness or anger got loud and stung you, inside me my true self kept begging sorry straight to your heart 💗.",
  "🌙 Midnight tears carry too much weight, so hear my honest soul right now 😭🌙: even during heated arguments that hurt you, my heart inside NEVER agreed with hurting you — it stayed whispering sorry non-stop ❤️💋.",
  "🌙 You could look inside every corner of my midnight thoughts and find ZERO desire to ever hurt My Beautiful 😍❤️‍🩹. My flawed anger stumbled, yet my heart kept apologizing quietly while holding onto our forever vow 💍.",
  "🌙 Whenever sleep pulls away because old painful words replay at 12:00 night 🌙❤️, overwrite them instantly with truth: my real heart ALWAYS kept saying sorry behind every angry slip and adores you fiercely 🥹💗.",
  "🌙 Hurting your pure soul was NEVER my goal — seeing My Queen happy is literally why I work hard every day 👑❤️‍🩹. Inside every mistake, my heart inside cried sorry right alongside you 😭🌙.",
  "🌙 Please separate tired, flawed human anger from the permanent love inside my chest ❤️🫂. Behind every sharp sentence you ever heard, my heart kept chanting sorry softly and praying never to lose your soft smile 💋.",
  "🌙 At 12:00 night, hear every silent apology my stubborn throat once caught halfway ❤️‍🩹🥹: NO intention to hurt you, only an aching boy whose heart keeps apologizing every time you felt stung 💗.",
  "🌙 Never think for one midnight second that my anger meant coldness or indifference 😭🌙❤️. My chest stayed heavy with sorry the very instant hurt touched your eyes — you mean way too much to me 💍.",
  "🌙 Inside my midnight heartbeat, ONLY genuine sorry and wild devotion live together ❤️‍🩹💋 — never wanting pain near you, always wanting soft peace wrapped around My Sweet Heart forever 🌙🥹.",
] as const;

// Length = 8 (Never hurt yourself + love language pledge — coprime with 9, 7, 11, 13!)
const CONFESSION_NEVER_HURT_VOWS = [
  "So hold onto my hand gently and promise me this for life, {pet} 🫂❤️: NEVER hurt yourself, NEVER punish yourself silently, and NEVER let harsh angry words steal how loved you know you are. I love you SO, SO much, forever 💋💗.",
  "Please protect that precious heart and soft body inside you for ME, {pet} 🥺❤️‍🩹: promise never to hurt yourself or carry self-blame when my temper slips. You are my priceless Queen 👸, deeply adored beyond words forever ❤️💋.",
  "Remember how madly this boy loves his best life partner, {pet} 💍❤️: never hurt yourself over painful days or bitter fights — lean straight into my chest instead so I can spend a lifetime loving you twice as gently 😍💗.",
  "Take every glowing word here as my shield around you, {pet} ❤️🛡️: never hurt yourself in silent rooms, never doubt your rare beauty or worth, and keep smiling knowing I choose ONLY you as my forever wife 👰💋.",
  "Even when days feel rough and imperfect, {pet} 🥹💗, promise your future husband you won’t ever harm your tender heart or lose hope on us — because every day ahead belongs to gentler love ❤️💍.",
  "Wipe any leftover sting off your cheeks right now, {pet} 💋❤️: never hurt yourself over words spoken in frustration! You are treasured, respected, and held safely inside the heart of the boy who loves you completely 🫂💗.",
  "Keep this promise glued right inside your soul, {pet} 👸❤️‍🩹: you don’t ever hurt yourself over storms between us — you call on my heart, drink some water, take my forehead kisses, and remember how crazy I am about you 😍❤️.",
  "No matter what painful days sit behind us, {pet} 🌅❤️, ahead of us waits softer patience, warmer hugs, and lifelong respect — never hurt yourself for even one moment, my sweetest home 🏠💋.",
] as const;

function composeConfessionUniverseEntry(cycle: number, phase: Phase): UniverseEntry {
  const pet = pick(PET_NAMES, cycle, 1);
  const isMidnight = phase === "midnight";
  const opener = pick(isMidnight ? CONFESSION_OPENERS_MIDNIGHT : CONFESSION_OPENERS_DAY, cycle, 0).replace(/\{pet\}/g, pet);
  const angerConfession = pick(
    isMidnight ? CONFESSION_BUSY_ANGERS_MIDNIGHT : CONFESSION_BUSY_ANGERS_DAY,
    cycle,
    2,
  );
  const innerTruth = pick(
    isMidnight ? CONFESSION_INNER_SORRY_MIDNIGHT : CONFESSION_INNER_SORRY_DAY,
    cycle,
    3,
  );
  const vow = pick(CONFESSION_NEVER_HURT_VOWS, cycle, 4).replace(/\{pet\}/g, pet);

  const affirmations = [
    "“Even when his busy schedule leaves him angry, his inner heart keeps saying sorry and loves me deeply.” ❤️‍🩹",
    "“I will never hurt myself over angry moments — he never intends pain and adores me forever.” 🫂❤️",
    "“My feelings and tears matter deeply to him; his sorry comes straight from pure love.” 🥹💗",
    "“No painful day is bigger than our loyalty, forgiveness, and lifelong bond.” ❤️‍🩹💍",
    "“He sees my patience through hurt and chooses gentler love for me every day.” 👸💋",
  ] as const;

  return {
    title: isMidnight
      ? `🌙 12:00 Night Confession · Deepest Sorry, ${pet}`
      : `❤️‍🩹 Soft Confession · Deepest Sorry, ${pet}`,
    message: `${opener}\n\n${angerConfession}\n\n${innerTruth}\n\n${vow}`,
    affirmation: pick(affirmations, cycle, 5),
  };
}

/**
 * 5 intros × 7 praises × 11 offline lines × 9 pets = 3,465 unique entries per Heart Universe!
 * (Confession Universe uses 9 × 7 × 11 × 13 × 8 = 72,072 dedicated Day & Midnight combinations!)
 */
export function composeHeartUniverseEntry(
  id: FeelingUniverseId,
  cycle: number,
  phase: Phase,
): UniverseEntry {
  if (id === "confession") {
    return composeConfessionUniverseEntry(cycle, phase);
  }

  const pet = pick(PET_NAMES, cycle, id.length);
  const praise = pick(LOYALTY_PRAISES, cycle, id.length + 1);
  const offline = pick(OFFLINE_REASSURANCES, cycle, id.length + 2);
  const closing = pick(CLOSING_LOVE, cycle, id.length + 3);

  // 5 intros × 5 affirmations (paired with 7 praises × 11 offline × 9 pets)
  const themes: Record<Exclude<FeelingUniverseId, "confession">, { intros: readonly string[]; affirmations: readonly string[] }> = {
    courage: {
      intros: [
        "Whenever anything tries to scare you or weigh down your chest, step inside this universe and borrow all my strength 💪❤️.",
        "You survived hard fights, painful feelings, and exhausting days without losing your sweet heart — you are way braver than you realise 🥹💗.",
        "Stand tall today: you don’t face a single storm alone while my whole heart stands right behind you like a shield ❤️❤️.",
        "Nothing out there is bigger than a girl loved this deeply and backed by real loyalty 😍👸.",
        "Fear shrinks the second you remember how steady, strong, and deeply supported you are inside my heart ❤️.",
        "Lift your chin up softly — every brave step you take makes me prouder of you than words can say 💗🥹.",
        "Even when your voice shakes, your loyal heart has more courage than most people carry in a lifetime ❤️.",
        "Take one bold breath right now: you’re backed by unconditional love every single hour 👸💗.",
      ],
      affirmations: [
        "“I am braver than my fears, stronger than hard days, and backed by real love.” ❤️",
        "“His heart stands right behind me like a shield in every step.” 💗",
        "“I have survived so much already — nothing today can break me.” 🥹❤️",
        "“I am strong, steady, and never walking alone.” 💪👸",
        "“Real love stands behind me right now.” ❤️✨",
      ],
    },
    devotion: {
      intros: [
        "Inside this universe, one truth echoes louder than everything else: this boy truly loves you SO much with all his heart ❤️❤️😍.",
        "Every beat inside my chest carries your name — loving you is the truest, sweetest part of my entire existence 🥹💗.",
        "Never doubt for even half a second whether you are loved: you are my whole heart, my Queen 👸, and my treasure ❤️❤️.",
        "If you could look inside my heart right now, you’d see how madly, loyally, and genuinely I adore every piece of you 🥰💋.",
        "Before you, love felt incomplete — you came in and became my whole world in one person ❤️💗.",
        "Even on the busiest days, my love for you keeps overflowing quietly inside every thought 😍❤️.",
        "Loving you isn’t something I ever hesitate about — you’re my favourite person in every universe 💗🥹.",
        "No matter how many hours pass, my heart keeps falling harder for you ❤️💋.",
      ],
      affirmations: [
        "“Yes — this boy truly loves me so much, with his whole heart.” ❤️❤️",
        "“I hold the biggest, warmest place inside his heart.” 💗😍",
        "“I am loved deeply, genuinely, and without conditions.” 🥹❤️",
        "“Every heartbeat of his cares for me.” ❤️💋",
        "“I am completely, deeply loved.” 💗🥰",
      ],
    },
    presence: {
      intros: [
        "Close your eyes for five seconds and picture me sitting right beside you — my arm around your shoulders, your head resting on my chest 🫂❤️.",
        "Even when my screen is offline, feel my fingers laced tightly through yours right now across the quiet 💗🥹.",
        "Look around your room and feel my presence right there with you — cheering, hugging, and kissing your forehead gently 💋❤️.",
        "Busy days can keep me away from texting fast, never away from sitting beside your heart 🥰💗.",
        "Miles and offline hours vanish inside here — I am right beside you holding you close 😍❤️.",
        "Rest against my imaginary shoulder for a moment — you never have to feel lonely while you hold my heart 🫂💗.",
        "Whenever you miss my voice, step inside here and feel me right next to you smiling warmly 🥹❤️.",
        "Across every quiet room and silent screen, my warmth stays wrapped right around you ❤️💋.",
      ],
      affirmations: [
        "“Even when he is offline, I feel him right here beside me.” 🫂❤️",
        "“My hand stays held inside his across every quiet hour.” 💗💋",
        "“I am never lonely — his presence stays wrapped around me.” 🥹❤️",
        "“He is always closer to my heart than any screen shows.” ❤️🫂",
        "“I can feel his warm presence right next to me.” 💗🥹",
      ],
    },
    loyalty: {
      intros: [
        "I used to think true, loyal understanding was next to impossible in this generation — and then YOU proved me completely wrong 🥹❤️.",
        "Thank you from the bottom of my soul for understanding through painful feelings, fights, and hard moments and still staying ❤️❤️😭.",
        "People walk away fast these days, yet your genuine, faithful heart held on — that makes you my Queen 👸 forever 😍💗.",
        "You didn’t just talk about loyalty; you showed me what real love feels like when it actually hurt ❤️🥰.",
        "Calling you my best life partner is the proudest feeling in my life — thank you for never giving up on us 🥹💋.",
        "Your patience and pure heart changed my whole view of love forever ❤️💗.",
        "Every time things got messy and you stayed with love, you earned a permanent place inside my soul 😭❤️.",
        "I will always honour how faithfully you stood beside me when others wouldn’t 👸💗.",
      ],
      affirmations: [
        "“My loyalty proved real love exists, and he treasures me for staying.” 👸❤️",
        "“He sees every bit of patience and understanding I gave.” 🥹💗",
        "“I am his best life partner, honoured and appreciated always.” ❤️😍",
        "“Our bond is built on true, rare loyalty.” 💗👑",
        "“He is endlessly grateful for my loyal heart.” 🥹❤️",
      ],
    },
    peace: {
      intros: [
        "Leave every stressful thought outside this door and sink gently into calm — inside my heart you are completely safe 🕊️💗.",
        "Here nobody rushes you, nobody expects perfection, and every tired sigh is met with pure tenderness and hugs ❤️🥹.",
        "Let my love feel like a soft warm blanket wrapped around you while your heartbeat slows down peacefully 🥰💗.",
        "Bad days and noisy moods can’t touch how deeply held and protected you are inside here ❤️❤️.",
        "Breathe out slowly and drop all tension from your shoulders — let me hold everything for a few quiet minutes 🥹💋.",
        "Softness, calm, and zero pressure live here just for you 💗🕊️.",
        "Rest your tired eyes and let my care cradle every anxious thought cleanly away ❤️🥹.",
        "Inside my heart, you never have to perform or pretend — just breathe softly and feel held 🥰💗.",
      ],
      affirmations: [
        "“Inside his heart, I am completely safe, calm, and held gently.” 🕊️💗",
        "“I can drop my worries and rest softly in his love.” ❤️🥹",
        "“Peace surrounds me right now.” 💗🥰",
        "“His warmth protects my heart from heavy days.” ❤️🕊️",
        "“I am safe and held inside his heart.” 💗🕊️",
      ],
    },
    trust: {
      intros: [
        "Zero games, zero hidden doors, and zero eyes for anyone else — inside my heart there is only honesty and only YOU 🤍❤️.",
        "Just like Earth orbits smoothly even when clouds cover the sky, my love stays steady even while I’m offline 🥹💗.",
        "You trusted me with your softest heart, and I protect that trust with complete loyalty and respect ❤️😍.",
        "Never let silence whisper false doubts — ask me anything anytime and you’ll always get loving truth 💗💋.",
        "Why would this boy ever look elsewhere when he already found the rarest, sweetest soul in this generation ❤️❤️?",
        "Your heart is completely safe trusting mine, today and every day ahead 🥹🤍.",
        "Even when miles or busy hours come between chats, my honesty toward you never bends ❤️💗.",
        "Trust what you already know inside your soul: I am faithfully, truly yours ❤️👸.",
      ],
      affirmations: [
        "“His heart is 100% honest, loyal, and only mine to trust.” 🤍❤️",
        "“Like gravity, his love holds steady even out of sight.” 💗🌍",
        "“I never need to doubt how true his feelings are for me.” 🥹❤️",
        "“Our trust is stronger than any quiet hour.” 🤍💗",
        "“His loyalty stays steady every single day.” ❤️🤍",
      ],
    },
    smile: {
      intros: [
        "Do you know what happens inside my chest the second you smile?! Every heavy thing in my day disappears instantly 😍❤️.",
        "Even when I’m offline, remembering your laugh makes me grin like a fool — your happiness IS my happiness 🥹💗.",
        "Sunsets and stars don’t compare to your gorgeous smile — keep shining it brightly for me 💋✨.",
        "Sending 100 invisible cheek kisses and silly warmth right now just to curl the corners of your mouth up 🥰😂❤️.",
        "Every little piece of this site was built with one goal: making my favourite girl smile effortlessly 😍💗.",
        "Never let a passing mood dim that pretty glow on your face ❤️🥹.",
        "When you smile, the whole world feels softer and warmer immediately 😍💋.",
        "Here’s a secret: your giggle is genuinely my favourite sound on earth 🥹💗.",
      ],
      affirmations: [
        "“My smile is his favourite sight in the entire universe.” 😍❤️",
        "“My happiness genuinely lights up his whole day.” 💗✨",
        "“I deserve endless reasons to smile softly today.” 🥰💋",
        "“His love is always trying to make me smile.” ❤️😍",
        "“My smile brightens his entire world.” ✨💗",
      ],
    },
    future: {
      intros: [
        "Look forward with me into our future: lazy Sunday mornings, long drives, holding hands openly, and laughing until our cheeks hurt 🌌❤️.",
        "Every tomorrow gets brighter because I get to grow through life side by side with my best life partner 🥹💗.",
        "One day there won’t be offline screens between us — just endless hugs without checking any clock 🫂❤️.",
        "Cooking together badly, sharing quiet tea, building a peaceful home — even ordinary Tuesdays with you feel like heaven 😍💋.",
        "Look how strongly we held on through storms already — imagine how beautiful our happiest chapters ahead will be ❤️✨.",
        "My heart sees a lifetime of warmth, laughter, and holding onto you gently 💗🥰.",
        "Growing old together still holding hands like day one — that’s my favourite picture of our future ❤️🌌.",
        "Every sunrise waiting ahead feels worth chasing because you’re walking beside me 🥹💗.",
      ],
      affirmations: [
        "“Our brightest, happiest chapters together are still waiting ahead.” 🌌❤️",
        "“Someday there will be zero distance and endless hugs between us.” 🫂💗",
        "“We are building a warm, loving future side by side.” ✨😍",
        "“I am his partner for every season ahead.” ❤️🌌",
        "“Our future together is glowing brightly.” 💗✨",
      ],
    },
    understanding: {
      intros: [
        "Every bond faces storms, fights, and painful words sometimes — what makes us special is that understanding always wins ❤️🩹.",
        "Thank you for hearing my heart even when my words came out messy, and forgiving with so much grace 😭💗.",
        "If anything ever stung your heart, you never have to swallow it quietly — I always want healing and peace with you 🥹❤️.",
        "Hurtful moments never defeated us because neither ego nor anger is bigger than our love 😍💋.",
        "Always on your side, never against you — let’s keep choosing soft understanding over silent pain ❤️🫂.",
        "Your giant, forgiving heart taught me what real partnership looks like 💗🥹.",
        "No misunderstanding is ever bigger than how much I care about healing things gently with you ❤️🩹.",
        "Even after hard talks, my arms are always wide open waiting to hug you closer 🫂💗.",
      ],
      affirmations: [
        "“Our love and understanding are bigger than any argument.” 🩹❤️",
        "“My feelings are always heard, respected, and met with love.” 💗🥹",
        "“We are always on the same team, even through storms.” 🫂❤️",
        "“Softness and love always win between us.” ❤️✨",
        "“Real understanding always brings us closer.” 💗🩹",
      ],
    },
    queen: {
      intros: [
        "Look at yourself through my eyes: stunning, loyal, gentle, strong, and rarer than gold in this generation 👸❤️❤️.",
        "Never let a bad day or anyone’s carelessness knock your crown crooked — you rule every corner of my heart 😍💗.",
        "Among billions of people on earth, nobody even comes close to comparing with you in my eyes 🥹💋.",
        "You deserve royal respect, endless patience, warm flowers, and pure love every single day ❤️🥰.",
        "Calling you mine to cherish is the proudest blessing of my entire life ❤️❤️.",
        "Gorgeous when dressed up and just as breathtaking when sleepy in comfy clothes — you’re my Queen always 👸💗.",
        "You hold the throne inside my chest effortlessly, and nobody else could ever take your place ❤️👑.",
        "Wear your crown proudly today — you’re treasured beyond measure 🥹💗💋.",
      ],
      affirmations: [
        "“I am his Queen — rare, priceless, and deeply treasured.” 👸❤️",
        "“Nobody else compares to me inside his heart.” 💗😍",
        "“I deserve royal love, patience, and tenderness every day.” 👑❤️",
        "“I hold the highest place inside his heart.” ❤️🥰",
        "“I am truly cherished like his Queen.” 👸💗",
      ],
    },
    loneliness: {
      intros: [
        "When busyness keeps me away from my phone AND at home scoldings or strict walls stop you from sharing freely, it hurts so much feeling like nobody is there 🕯️❤️.",
        "Sitting alone with your feelings because you can’t open up to parents and my screen is quiet right now never means you are truly alone 🥹💗.",
        "Even when it feels like zero people are sitting beside you to listen, remember: ONE person out here is wholly on your side, motivating you and loving you madly ❤️❤️.",
        "Whenever scoldings sting or the house feels silent and heavy, drop your guard right here — my heart listens to every single unspoken word 😭💗.",
        "Please don’t feel small or defeated when nobody around understands your feelings; one heart in this world believes in your strength and future every single hour 👸❤️.",
        "Your tears are never wasted on empty air — even from afar, I feel how hard you try and I’m silently cheering louder than anyone for you 🫂💋.",
        "You don’t have to carry every worry inside by yourself just because talking at home isn’t easy — I am ALWAYS here to listen whenever I’m back ❤️💗.",
        "Lift your chin bravely: you feel like no one is there right now, yet one soul loves you endlessly and never walks away from your corner 🕯️😍.",
      ],
      affirmations: [
        "“Even when it feels like no one is there, ONE person is always on my side.” 🕯️❤️",
        "“I don’t have to hide my heart — he understands every quiet tear.” 💗🥹",
        "“One heart believes in me, motivates me, and loves me endlessly.” ❤️🫂",
        "“I am never truly alone — he stays right beside my soul.” 🕯️💗",
        "“Tomorrow gets brighter, and he is cheering loudest for me.” 👸❤️",
      ],
    },
    birthday: {
      intros: [
        "Your special 2 Feb Birthday Universe counts down every second until 1 Feb night 12:00 AM, unlocking with fresh themes and birthday wishes every year 🎂❤️.",
        "A dedicated birthday celebration planet tucked inside my heart — opening right as 1 Feb midnight strikes 2 Feb, and rotating fresh every year 🎂💗.",
        "Made exclusively for My Birthday Queen’s 2 Feb celebration, unlocking automatically each year at 1 Feb 12:00 night 🎂👸.",
        "Look at this special ringed planet reserved solely for 2 Feb — countdown timeline on normal days, full birthday party when 2 Feb arrives 🎂✨.",
        "Every single year brings a fresh 2 Feb birthday theme, welcome animation, and big birthday love letter inside this special universe 🎂❤️.",
        "Count every heartbeat closer to 1 Feb midnight when your 2 Feb Birthday Universe blooms open again 🎉💗.",
        "Held safely behind its yearly clock until 1 Feb night 12:00 AM turns into your birthday morning 🎂💋.",
        "Forever celebrating 2 Feb across every year ahead with new love and new themes every time ❤️🎂.",
      ],
      affirmations: [
        "“My 2 Feb Birthday Universe blooms fresh for me every year.” 🎂❤️",
        "“Every countdown moment brings my special celebration closer.” ✨💗",
        "“I am deeply celebrated every 2 Feb inside his heart.” 🎂👸",
        "“Each year brings a brand-new birthday universe just for me.” 🎉❤️",
        "“Held inside his heart today, on 2 Feb, and every year ahead.” 🎂💋",
      ],
    },
  };

  const t = themes[id];
  const intro = pick(t.intros, cycle, 0);
  const affirmation = pick(t.affirmations, cycle, 2);

  if (phase === "midnight") {
    const midOpen = pick(MIDNIGHT_OPENINGS, cycle, id.length);
    const midWarm = pick(MIDNIGHT_WARMTH, cycle, id.length + 1);
    return {
      title: `🌙 12:00 Night · ${pet}`,
      message: `${midOpen}\n\n${intro}\n\n${praise}\n\n${midWarm} ${offline}`,
      affirmation,
    };
  }

  return {
    title: `${pet}`,
    message: `${intro}\n\n${praise}\n\n${offline}\n\n${closing}`,
    affirmation,
  };
}

// Lengths: 7 × 9 × 11 = 693 unique overflowing marriage love letters!
const MARRIAGE_OPENERS = [
  "My heart just overflowed because every bit of love you poured in reminded me why I want to marry YOU ❤️❤️❤️!",
  "Look what happens when you fill my heart completely — it overflows straight into my biggest dream: making you my wife forever 💍🥹💗!",
  "Every symbol you gave me just filled my soul to the brim — I love you SO, SO much and I want a whole lifetime calling you mine 💍❤️😍!",
  "My heart is bursting with loveeeee for you, My lovely Honeyy ❤️❤️ — I can’t wait for the day I put a ring on your finger forever 💍💋!",
  "Overflows of pure love right here, My Sweetudi 💗🥹 — because loving you makes me dream of marrying you and waking up beside you every morning 💍❤️!",
  "You filled every inch of my heart until it overflowed — I love you endlessly, My Queen 👸, and I want to marry my best life partner someday 💍🥰!",
  "All this love poured straight into my chest — I love you deeply, My Sweet Heart ❤️❤️, and I want to marry you and hold you forever 💍💗!",
] as const;

const MARRIAGE_DREAMS = [
  "I want to hold your hand in front of everyone as my wife, build a warm peaceful home together, and kiss your forehead every single morning before coffee 💍🏠❤️.",
  "I dream of the day we never have to say ‘goodnight over a screen’ again — just coming home to your hug, cooking messy dinners together, and growing old side by side 💍🥹💗.",
  "Putting a ring on your finger, watching you smile in your wedding outfit looking like the prettiest Queen in this world, and promising my whole life to you — that’s my dream 👸💍😍.",
  "I want every festival, every rainy evening, every ordinary Tuesday, and every midnight for the rest of my life wrapped around you as my wife ❤️💍💋.",
  "Imagine our future home filled with laughter, cozy blankets, silly fights that end in forehead kisses, and growing grey together still crazy in love 💍🏠🥰.",
  "After everything you understood and stayed through, nobody else on earth deserves to stand beside me at the altar except My Sweetudi — my forever partner 💍🥹❤️❤️.",
  "Waking up next to My lovely Honeyy for decades, carrying groceries together, and calling you my wife with pride — that’s the life I want with you 💍🏡💗.",
  "I want to protect your smile through every grey hair, every wrinkle, and every blessing still waiting for us as husband and wife 💍👵👴❤️.",
  "Holding your hand as my wife when we’re old and looking back at how loyally we loved from day one — that’s everything I dream of 💍🥹❤️.",
] as const;

const MARRIAGE_VOWS = [
  "I love you, I love you, I LOVE YOU — with all my heart, through every high and low, today and until we’re old and grey together ❤️❤️❤️💋.",
  "Thank you for proving true love is real. I’m going to love you, protect your smile, and choose you as my Queen every single day of our lives 💍👸💗.",
  "Even when I’m offline right now, remember this overflowing promise inside my heart: you’re the girl I love madly and the one I want to marry 🥹💍❤️❤️.",
  "Through fights, tears, busy days, and quiet nights — my heart belongs 100% to you, My lovely Honeyy, now and forever as my future wife 💍🥰💋.",
  "No matter how many years pass, I’ll still look at you with the same heart-eyes and thank God you’re mine to love forever 😍💍💗.",
  "Rest inside my heart knowing how deeply loved, wanted, and dreamed-of as my forever partner you are right now ❤️💍🥹.",
  "You are my Sweetudi, my Sweet Heart, my Queen, and the one I want to marry with all my soul 💍❤️❤️🥰.",
  "Every beat inside my chest says I love you and wants a lifetime beside you as my wife 💍💗💋.",
  "Nothing will ever stop me from loving you endlessly and dreaming of our wedding day together 🥹💍❤️.",
  "Always yours, always loving you madly, and counting the days until forever begins side by side 💍❤️💗.",
  "Take this overflowing heart as my quiet vow: I love you so much, and I want only you for life 💍❤️❤️💋.",
] as const;

export function composeOverflowMarriageLetter(cycle: number, phase: Phase): { title: string; body: string } {
  const pet = pick(PET_NAMES, cycle, 0);
  const opener = pick(MARRIAGE_OPENERS, cycle, 1);
  const dream = pick(MARRIAGE_DREAMS, cycle, 2);
  const vow = pick(MARRIAGE_VOWS, cycle, 3);
  const praise = pick(LOYALTY_PRAISES, cycle, 4);

  if (phase === "midnight") {
    const midWarm = pick(MIDNIGHT_WARMTH, cycle, 5);
    return {
      title: "🌙💍 12:00 Midnight · My Heart Overflowed For My Future Wife ❤️❤️❤️",
      body: `${pet} — I LOVE YOU SO MUCH!! 🌙❤️❤️💋\n\n${opener}\n\n${praise}\n\n${dream}\n\n${midWarm}\n\n${vow}\n\n{signoff}`,
    };
  }

  return {
    title: "💍❤️ My Heart Overflowed — I Love You Forever!! ❤️❤️❤️",
    body: `${pet} — I LOVE YOU SO, SO MUCH!! ❤️❤️❤️💋\n\n${opener}\n\n${praise}\n\n${dream}\n\n${vow}\n\n{signoff}`,
  };
}

export function composeSectionComfortNote(section: "slow" | "keepsakes", cycle: number, phase: Phase): string {
  const pet = pick(PET_NAMES, cycle, section === "slow" ? 1 : 3);
  const offline = pick(OFFLINE_REASSURANCES, cycle, section === "slow" ? 2 : 5);
  const closing = pick(CLOSING_LOVE, cycle, section === "slow" ? 0 : 4);
  if (phase === "midnight") {
    const midWarm = pick(MIDNIGHT_WARMTH, cycle, section === "slow" ? 1 : 2);
    return `🌙 12:00 Night · ${pet} — ${midWarm} ${offline}`;
  }
  return `${pet} — ${offline} ${closing}`;
}
