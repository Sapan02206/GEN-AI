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

type NewSpecialUniverseId = "baby" | "care" | "mirror" | "prayers" | "spark";

interface BigUniversePools {
  titleDay: string;
  titleMidnight: string;
  openersDay: readonly string[];      // 7
  openersMidnight: readonly string[]; // 7
  coreDay: readonly string[];         // 11
  coreMidnight: readonly string[];    // 11
  deepDay: readonly string[];         // 13
  deepMidnight: readonly string[];    // 13
  closings: readonly string[];        // 8
  affirmations: readonly string[];    // 5
}

// Each new universe yields 9 × 7 × 11 × 13 × 8 = 72,072 non-repeating big Daytime AND 72,072 Midnight letters!
const BIG_UNIVERSE_POOLS: Record<NewSpecialUniverseId, BigUniversePools> = {
  baby: {
    titleDay: "🧸 Baby Side",
    titleMidnight: "🌙 12:00 Night · Sleepy Baby",
    openersDay: [
      "Come straight inside this soft teddy corner right now, {pet} 🧸💗 — zero grown-up strength required here today!",
      "Drop every heavy expectation outside this door, {pet} 🥹❤️ — right here you get to be my tiniest, spoiled little baby.",
      "Hey sleepy pouty cutie, {pet} 😍🧸 — come sit right in my lap inside my heart and let me baby you properly today!",
      "Whenever the whole world pushes {pet} to act strong after tough scoldings or exhaustion 💗😭, shrink softly right into my arms here.",
      "Open wide for invisible spoonfuls of love and pampering today, {pet} 🧸❤️ — your boyfriend is officially on baby-spoiling duty!",
      "No rules about acting mature or hiding tears inside here, {pet} 🥹💋 — you’re my sweet little princess waiting to be cuddled.",
      "Pause everything annoying around you right now, {pet} 🫂💗 — come let me fuss over my adorable baby side shamelessly.",
    ],
    openersMidnight: [
      "🌙 It’s 12:00 night, {pet} 🧸❤️ — curl up like my tiniest sleepy baby under the warmest midnight blanket right now.",
      "🌙 Past 12:00 midnight, {pet} 🥹💗 — drop all daytime bravery beside your slippers and come get spoiled softly inside my arms.",
      "🌙 Clock says 12:00 night, {pet} 😍🌙 — my clingy little angel gets unlimited forehead kisses, head pats, and soft midnight baby talk!",
      "🌙 Quiet bedroom hours at 12:00 night belong only to pampering {pet} 🧸💋 until her pretty sleepy eyes close happily.",
      "🌙 Come tuck your cold toes gently beside mine under the 12:00 night sheets, {pet} 🫂❤️ — zero scary thoughts allowed while I baby you.",
      "🌙 Whenever 12:00 midnight makes {pet} miss being held gently like a tiny child 🥹💗, step right here into my chest and melt.",
      "🌙 Sleepyhead hour has arrived for {pet} 🧸🌙 — no stressing tonight, only soft baby cuddles and soothing whispers till sunrise.",
    ],
    coreDay: [
      "The world expects My Sweetudi to swallow hurt quietly, stay calm when parents scold, and keep smiling like nothing happened 😭💗. Inside my love, you NEVER have to keep your guard up — pout, whine softly, cry on my shirt, and act as tiny as you want.",
      "First strict baby-care check right now, My Queen 👸❤️: did you drink a full glass of water and eat something proper today? No skipping meals just because you felt low or cranky! Let me feed you sweet imaginary bites until your cheeks look cozy and round 😍🧸.",
      "Whenever you had one of those draining mornings where everything annoyed you, picture me opening both arms wide saying ‘come here my little baby, sit right here and complain about every single person to me’ 🫂💗.",
      "You are allowed to demand attention, demand extra cheek kisses, and cling stubbornly to my neck whenever you miss me, My Beautiful 😍💋 — spoiling your cute baby side literally makes my whole day brighter.",
      "Let me fix your stray hair gently behind your ear, wipe any grumpy tears cleanly off your cheeks, and cover both closed eyelids with soft gentle kisses until My lovely Honeyy sighs happily ❤️❤️.",
      "Wait — are you wrapping your shoulders up tightly pretending you don’t need hugs right now?! Catching you red-handed, My Sweet Heart 🥹🧸! Accept twenty rapid forehead kisses and one massive bear squeeze right across this screen.",
      "Even tough girls who survive lonely days and harsh fights deserve somebody soft who pets their hair tenderly, calls them ‘my sweet little kid’, and fetches their favourite treat without complaining ❤️💗.",
      "If anyone gave you harsh words earlier today, shake them straight off onto the floor right now 🧸💋. Inside my arms, only gentle baby voices, warm giggles, and cozy pampering touch My Queen.",
      "You look SO ridiculously adorable when you turn moody, tuck your chin in, and wait silently to be coaxed back into smiling 😂❤️ — honestly I could spend forever pampering My Sweetudi’s little pouts.",
      "Put your phone down softly for ten seconds after reading this, grab your fluffiest pillow, squeeze it tight like it’s me sitting beside you, and breathe calmly while I rub tiny circles over your back 🫂💗.",
      "Calling you ‘My Queen’ outside never stops me from spoiling you like my tiniest little princess inside, My lovely Honeyy 👸🧸 — both sides of you belong safest inside my heart forever.",
    ],
    coreMidnight: [
      "🌙 Midnight truth for My Sweetudi 🧸❤️: after acting grown-up and holding tears in all afternoon, your little baby self deserves gentle cradling under warm sheets tonight with zero judgment.",
      "🌙 Picture my thumb sweeping slow calm strokes right across your forehead while my fingers comb softly through your hair at 12:00 night 🥹💗 — feel your tight shoulders dropping down nicely?",
      "🌙 Before dreaming off at 12:00 midnight, let me scold you in the sweetest baby voice possible: drink two sips of water right now, tuck the blanket neatly around your neck, and quit overthinking till morning ❤️💋.",
      "🌙 Whenever 12:00 night makes your pillow feel too cold because I’m stuck offline, pretend I tucked myself right behind you keeping my chin rested neatly on My Queen’s shoulder all night 🫂🌙.",
      "🌙 If tears randomly leak out in the dark after thinking of exhausting home moments, cry softly straight against my chest here, My Beautiful 😭💗 — I’ll hold you steady until every sniffle quiets down.",
      "🌙 Sleepy pouts at midnight are strictly illegal unless paid for with fifty baby forehead kisses from yours truly 😂💋 — paying the entire balance gently onto My lovely Honeyy right now!",
      "🌙 No scary deadlines, no family expectations, and no strict voices exist inside this midnight blanket fort 🧸🌙 — only My Sweet Heart resting warm like my spoiled little angel.",
      "🌙 Look how soft your breathing gets when you stop fighting tiredness at 12:00 night 🥹❤️ — relax every tiny finger, melt deeply into your bed, and let me watch gently over my baby girl.",
      "🌙 You can whisper every silly secret, small complaint, or clingy wish inside this midnight universe without feeling childish even once, My Sweetudi 💗🧸 — loving your soft baby side is my favourite duty.",
      "🌙 Wrapping imaginary soft mittens and cozy socks around your sleepy self tonight 🌙❤️ so nothing chilly touches My Queen while she sleeps peacefully beside my heart.",
      "🌙 Even in offline silence past midnight, imagine my soft voice humming right near your ear ‘shhh my sweet baby, I’m right here with you, sleep nicely’ until you drift deeply off 🫂💋.",
    ],
    deepDay: [
      "Sometimes girls don’t want heavy lectures or serious advice — they just want their boy to pull them softly under his chin, call them precious baby names, and handle everything calmly ❤️🧸.",
      "I’ll always guard this safe little space inside our relationship where My Queen can throw away her armor and melt like butter without ever feeling weak 😍💗.",
      "Every tear you cried silently before knowing you could lean cleanly on me hurts my heart — from now on, come bring your cranky sleepy baby self straight to me every time 🥹🫂.",
      "You make even simple days feel magical when you smile softly like a delighted little kid getting her favourite chocolate 🍫❤️.",
      "Even when my schedule gets ridiculously packed and messages arrive late, my heart keeps wrapping My Sweetudi up like my tiniest, most treasured blessing ❤️❤️.",
      "Rest your soft cheeks safely against my warmth today — nobody makes you grow cold or lonely inside my world 💋🧸.",
      "No matter how old both of us become decades from now, you’ll still be my cutest spoiled baby sitting right beside me 😍💗.",
      "Every time you feel shy asking for extra sweetness or comfort, remember: I built this whole planet purely hoping you’d let me pamper you wildly 🥹❤️.",
      "Take care of your water, your tummy, and your precious sleep today like a sweet girl so your boy stays proud and peaceful ❤️🫂.",
      "One day I’ll spoil your sleepy pouts in person every morning with warm forehead kisses and zero rushing clocks 💋💗.",
      "Your soft heart doesn’t have to harden just to survive hard days — let MY heart absorb the roughness for you 🧸❤️.",
      "My eyes light up the second you stop pretending to be fine and just let yourself be held warmly like my baby 😍🥹.",
      "Forever your safe lap, warm blanket, and sweetest caretaker whenever life tires My lovely Honeyy out 💗👑.",
    ],
    deepMidnight: [
      "🌙 Let tomorrow’s messy problems sleep outside the bedroom door tonight — right now only my sleepy baby rests inside my heart ❤️🧸.",
      "🌙 Under these quiet 12:00 night stars, nobody expects a single bit of effort from you — just shut your eyes cleanly and feel loved 🥹💗.",
      "🌙 Whenever bad dreams or cold lonely thoughts sneak near your pillow, my arms tighten immediately around My Sweetudi like a shield 🫂🌙.",
      "🌙 Keeping My Beautiful warm, fed, hydrated, and softly kissed is my favourite promise for this life and beyond 💋❤️.",
      "🌙 May tonight’s sleep wipe every last trace of daytime fatigue straight off your pretty eyelashes, My lovely baby 🧸💗.",
      "🌙 Even in silent midnight rooms, one boy’s soul whispers soft lullabies of love straight over your blanket 🌙🥹.",
      "🌙 Drop the brave mask completely in the dark — my heart cherishes your vulnerable baby tears just as fiercely as your smiles ❤️🫂.",
      "🌙 Dream of cosy mornings where nobody rushes us awake and forehead kisses greet you before you open your eyes 😍🌙.",
      "🌙 You are safe, tiny inside my protective chest, and endlessly loved throughout all twelve midnight hours 💗🧸.",
      "🌙 Sleep heavily and warmly knowing tomorrow wakes up to the boy who adores spoiling My Queen shamelessly ❤️💋.",
      "🌙 Every heartbeat inside my chest stands guard softly beside your bed while you sleep calmly tonight 🌙🥹.",
      "🌙 No strictness, no hurt, only warm teddy hugs holding My Sweet Heart safely till morning sunshine 🧸❤️.",
      "🌙 Rest cleanly, my sweetest little blessing — I’m kissing your forehead one more long gentle time goodnight 💋🌙.",
    ],
    closings: [
      "So wipe your tiny pout gently and smile softly for me, {pet} 🧸💋 — I’m always holding my spoiled baby tight!",
      "Go drink water now and hug your pillow pretending it’s my chest, {pet} 🫂❤️ — I love you so, SO much!",
      "Always my adorable little sweetheart to baby shamelessly forever, {pet} 🥹💗 — never change your soft heart!",
      "Sending fifty tiny cheek kisses straight to my cutest princess right now, {pet} 💋🧸 — rest smoothly!",
      "Keep staying safe, cozy, and sweetly spoiled inside my heart every day, {pet} 😍❤️!",
      "Whenever the world feels too big and sharp, shrink straight back into my arms, {pet} 🫂💗!",
      "You’re my softest little blessing in this whole generation, {pet} 👸🧸 — cherished endlessly!",
      "Rest your pretty head lightly against my shoulder and breathe gently, {pet} 💋❤️ — forever yours!",
    ],
    affirmations: [
      "“Inside his arms, I can drop all tough armor and be his softly spoiled little baby.” 🧸💗",
      "“I am allowed to rest, pout, cry softly, and be pampered completely.” 🥹❤️",
      "“He loves taking warm, patient care of my sensitive baby side every day.” 🫂💋",
      "“I don’t have to act grown-up and strong every single minute — I am safe with him.” 🧸❤️",
      "“Cuddled softly inside his heart, I am always held like his precious little princess.” 💗👸",
    ],
  },

  care: {
    titleDay: "🌸 Cozy Care",
    titleMidnight: "🌙 12:00 Night · Cozy Care",
    openersDay: [
      "Step gently inside this warm pink blanket fort, {pet} 🌸💗 — zero chores, zero expectations, pure soft care right now!",
      "Hey {pet} 🥹🌸 — if your tummy hurts, your back feels heavy, or your body is whispering ‘slow down today’, I’m right here cradling you.",
      "Stop pushing yourself on an exhausted body today, {pet} 🫖❤️ — let me pour warmth, dark chocolate love, and soft patience all over you!",
      "Sending hot heating-pad magic and gentle circular back rubs straight across your screen to {pet} 🌸🫂 right this second!",
      "Whenever monthly pain, puffy soreness, or hormonal mood swings crash down on {pet} 😭💗, remember my chest stays warm and open for you.",
      "Put your legs up under a fluffy quilt right now, {pet} 🌸🍫 — doctor boyfriend officially prescribes comfort, chocolate, and endless kisses!",
      "Even if today feels heavy, irritable, or weirdly tearful for no clear reason, {pet} 🥹❤️, come sink peacefully into my gentle care.",
    ],
    openersMidnight: [
      "🌙 Clock hit 12:00 night, {pet} 🌸❤️ — if cramps or body aches are keeping you tossing around in bed, crawl gently straight into my warm midnight hug.",
      "🌙 Past 12:00 midnight, {pet} 🥹💗 — let me press my warm palms softly over your hurting tummy until every sharp wave softens down.",
      "🌙 Heavy night cramps feel ten times lonelier at 12:00 midnight, {pet} 🌸🫂 — thank goodness my heart stays curled closely beside yours tonight!",
      "🌙 Tuck a warm water bottle gently against your lower belly right now, {pet} 🫖🌙 — imaginary back rubs and forehead kisses are running nonstop for you.",
      "🌙 Don’t fight restless midnight tears if hormones feel overwhelming at 12:00 night, {pet} 😭💋 — let them roll softly while I wrap you warm.",
      "🌙 Under quiet 12:00 night blankets, {pet} 🌸❤️ gets zero pressure to sleep fast — just warm safety, soft sighs, and gentle comforting warmth.",
      "🌙 Holding {pet} snugly spooned tight under warm sheets tonight 🌙💗 so every muscle ache dissolves peacefully into gentle rest.",
    ],
    coreDay: [
      "You carry monthly aches, lower-back throbs, fatigue, and emotional waves with SO much grace while still loving everyone around you 🌸❤️. Today, stop acting superhuman — lie flat calmly and let yourself be softly looked after!",
      "Sudden mood swings, tears over tiny commercials, craving sweets, or feeling oddly snappy — ZERO apology needed from My Queen 👸💗! Hormones pull hard on your body, and I’ll stay twice as patient through every wave.",
      "Wish I could walk straight into your room holding warm ginger tea or hot chocolate, one big dairy chocolate bar, a steaming heating pad, and twenty quiet back massages just for My Sweetudi 🍫🫖🫂.",
      "Check softly right now, My lovely Honeyy ❤️🥹: have you changed into your softest oversized pajamas, propped a cozy pillow behind your hips, and sipped something warm yet? Please do that gently for me!",
      "Sometimes cramps steal every bit of energy out of your legs and leave you wanting quiet darkness and silence 🌸💗. Take that full rest cleanly without feeling lazy or guilty for even one second!",
      "Even if your tummy feels bloated and uncomfortable right now, listen clearly to My Queen’s boyfriend 😍💋: you stay ridiculously lovely to me on cozy bleeding days just like every glowing day.",
      "Picture my warm hand resting gently right across your lower belly while my other arm pulls your back snugly against my chest until every sharp knot unclenches smoothly 🫂❤️.",
      "Don’t force yourself to study hard or smile cheerfully through terrible physical pain unless needed — gentle slow steps count brilliantly today, My Beautiful 🌸🥹.",
      "Whenever sudden anger or heavy sadness washes unexpectedly over you during heavy days, blame the temporary storm inside your body — never blame yourself or think you’re broken ❤️💗.",
      "Craving spicy chips at one minute and chocolate ten seconds later? Perfectly valid Queen physics 😂🍫❤️ — wish I could fetch every weird cozy craving straight to your bed!",
      "Even when I’m busy away from texts, imagine ten tiny warm heartbeats tucked inside your blanket reminding My Sweet Heart how gently and attentively she deserves to be cared for 💋🌸.",
    ],
    coreMidnight: [
      "🌙 Midnight tummy throbs feel unfair when the whole house sleeps quietly 🌸😭 — so press your pillow softly against your belly and picture my warm chest warming up your back right behind you.",
      "🌙 Let’s breathe smoothly together under this 12:00 night blanket, My Sweetudi 🥹💗: slow deep inhale into your ribs, long soft sigh letting tension roll off your hips.",
      "🌙 If pain wakes you up around 12:00 or 2:00 night needing warm water or readjusting pads, move softly and kindly toward yourself without cursing the clock, My lovely Honeyy ❤️🫖.",
      "🌙 Midnight hormones sometimes turn tiny memories into giant tidal waves of tears 😭🌙 — wipe your face gently with my imaginary sleeve, My Queen, tomorrow’s morning light softens everything.",
      "🌙 No awkward shyness around me EVER about cramps, pads, stains, or moody cravings 🌸💋 — caring calmly for your body’s toughest week every month is pure privilege to me.",
      "🌙 Imagine gentle fingertip strokes running slowly down your spine from shoulders to lower back under quiet midnight sheets until every cramp sighs into calm 🫂💗.",
      "🌙 Keep cozy warm socks on tonight if your feet feel icy during cramps, My Sweet Heart 🥹🧦❤️ — staying warm everywhere eases tummy tension so nicely!",
      "🌙 Even curled tight into a sleepy ball under heavy blankets, you look hopelessly adorable and endlessly loved inside my eyes tonight, My Beautiful 🌸🌙.",
      "🌙 Don’t punish yourself lying awake worried about tomorrow’s tasks when your body needs healing rest right now ❤️💗 — grace first, tasks second, always.",
      "🌙 Every sharp pulse inside your belly has to pass through my imaginary shield of warmth first tonight 🌸🫂 — holding My Queen softly right till sleep catches her!",
      "🌙 Tomorrow morning when cramps finally lighten slightly, promise you’ll eat something comforting and smile fondly remembering how tenderly you’re held tonight 🍫💋.",
    ],
    deepDay: [
      "Loving a girl for real means cherishing her through cozy heating-pad days and heavy low afternoons just as passionately as bright date nights 🌸❤️.",
      "Never feel embarrassed mentioning aches, mood waves, or drained energy to me — sharing your soft discomfort only pulls my heart closer to yours 🥹💗.",
      "Wait until the day we stay together for life and I can prepare warm meals, run heating pads, and spoil you in bed during every hard week 🫂🫖.",
      "Your body does miraculous quiet work every month — treat it like precious glass with kindness, patience, and warm treats today 🌸🍫.",
      "Zero patience limits around here: snap playfully, cry cleanly, nap endlessly, and know My Queen stays deeply treasured throughout ❤️❤️.",
      "Even small gentle wins on heavy days — drinking water, showering warm, eating softly — make me SO proud of My Sweetudi 🥹💋.",
      "May soft comfort wrap around your belly and soothing calm wash smoothly behind your eyes all afternoon today 🌸💗.",
      "You deserve a boyfriend whose love doubles immediately the second your energy drops low — and that’s always me ❤️🫂.",
      "Keep chocolate nearby, worries far away, and forehead kisses pressed lovingly into your soft skin all day 🍫💋.",
      "Nothing about painful monthly days weakens how gorgeous, lovable, and radiant you stay inside my heart 😍🌸.",
      "Relax your jaw, drop your tight fists, and breathe ease right into every tired corner of your sweet body 🥹💗.",
      "Softness wins every time during aching hours — wrap cozy love tightly around yourself for me today ❤️🫖.",
      "My gentle care stays glowing quietly beside your bed every single month without ever tiring out 🌸👑.",
    ],
    deepMidnight: [
      "🌙 Tonight under calm 12:00 night stars, may deep soothing sleep wash gently over every sore muscle in your body 🌸🌙.",
      "🌙 Wrapped closely inside warm covers and loving thoughts, let cramps loosen smoothly while morning comfort approaches ❤️🥹.",
      "🌙 Nobody expects perfection out of an aching body at midnight — just quiet rest inside soft safe love 💗🫂.",
      "🌙 My imaginary warm palms stay placed gently over your lower tummy until you drift smoothly into dreamland 🌸💋.",
      "🌙 Even if pain stirs you briefly past midnight, whisper inside yourself ‘he loves me warmly even now’ and rest right back down 🌙❤️.",
      "🌙 Warm water nearby, soft cloth around you, endless patience cheering quietly behind your pillow tonight 🫖💗.",
      "🌙 Every tough night passes cleanly by sunrise — stay cradled warmly inside my midnight care till then 🌸🥹.",
      "🌙 Sending extra soft kisses along your shoulders and neck tonight to coax away every stubborn backache 💋🌙.",
      "🌙 My Beautiful deserves painless nights and cozy mornings waiting happily just ahead ❤️🍫.",
      "🌙 Close your heavy lids gently without fighting your mood — you’re held kindly in every heavy wave 🫂💗.",
      "🌙 May dreams bring zero discomfort and warm sweet hugs all night long, My Queen 🌸👑.",
      "🌙 Quiet healing stillness settles warmly over your room right beside my love tonight 🌙❤️.",
      "🌙 Goodnight gently to every aching nerve — wrapped warmly inside my heart till dawn 🥹💋.",
    ],
    closings: [
      "Go grab your heating pad and chocolate right now, {pet} 🌸🍫 — resting warmly makes me happiest!",
      "Zero guilt for moving slow today, {pet} 🫖❤️ — receive a hundred gentle forehead kisses from me!",
      "Always cheering softly and pampering you warmly through every hard wave, {pet} 🥹💗!",
      "Eat something sweet, drink warm water, and feel my big soft hug around you, {pet} 🫂💋!",
      "Look after that precious cozy body tenderly today for BOTH of us, {pet} 🌸❤️!",
      "Whether energetic or tucked completely under quilts, {pet} stays endlessly adored forever 😍💗!",
      "Sending gentle tummy-rub magic and patient love non-stop all day, {pet} 🌸🫂!",
      "Sleepy sighs and cozy hugs belong strictly to {pet} today 💋❤️ — stay warm and softly held!",
    ],
    affirmations: [
      "“My cramps, body tiredness, and mood swings are met with endless tenderness and patience.” 🌸💗",
      "“I deserve warm blankets, sweet treats, zero guilt, and gentle comfort today.” 🍫❤️",
      "“He loves taking soft care of me on my heaviest, lowest days.” 🥹🫂",
      "“My body is precious and deserves calm rest whenever pain visits.” 🌸🫖",
      "“Held inside gentle patience, every uncomfortable wave fades cleanly away.” 💗💋",
    ],
  },

  mirror: {
    titleDay: "🪞 Through My Eyes",
    titleMidnight: "🌙 12:00 Night · My Hotty Queen",
    openersDay: [
      "Freeze right there, {pet} 🪞❤️‍🔥! Before any ugly mirror doubt even thinks of talking trash about you, borrow MY eyes for sixty seconds!",
      "Excuse me, {pet} 😍🔥 — did someone try convincing my breathtaking girl she’s anything less than SOO beautiful?! Let’s crush that lie cleanly right now!",
      "Look closely inside my eyes today, {pet} 🥹💋: you are NOT ugly — you are painfully, outrageously gorgeous and totally MY hotty girl!",
      "Hey {pet} 👸❤️‍🔥, wait till you see what happens inside my chest the second you smile: pure beauty literally spreads all through my heart 😍✨!",
      "Dropping a loud honest confession on {pet} right now 🪞🔥: you aren’t just pretty — you’re TOO SEXXYYY, irresistibly cute, and breathtaking every day!",
      "Throw every unfair comparison straight out the window today, {pet} 😍❤️ — nobody alive matches your natural charm, glow, or hotty aura!",
      "Look at {pet} effortlessly walking around being SOO beautiful without even trying 🥹💋 — honestly it’s unfair how crazy you drive my heartbeat!",
    ],
    openersMidnight: [
      "🌙 It’s 12:00 night, {pet} 🪞❤️‍🔥 — ban every late-night mirror insecurity immediately because inside my eyes you’re SOO unbelievably beautiful!",
      "🌙 Past 12:00 midnight, {pet} 😍🔥 — lying here wide awake just remembering how gorgeous and TOO SEXXYYY my hotty girl truly is 💋!",
      "🌙 Even sleepy-eyed under messy blankets at 12:00 night, {pet} 👸💗 makes pure warm beauty spread instantly right across my chest!",
      "🌙 Stop picking apart imaginary flaws in the midnight dark, {pet} 🪞🥹 — you’re NEVER ugly, you’re literally my dreamy, hotty, stunning Queen!",
      "🌙 If you could see the way my heart races picturing {pet} smiling tonight 🌙🔥, you’d NEVER question your looks for another breath!",
      "🌙 Sending a midnight mirror check straight to {pet} 😍💋: gorgeous eyes, adorable cheeks, captivating smile, and 100% my too sexxyyy darling!",
      "🌙 Under these quiet 12:00 night stars, {pet} 🪞❤️ shines ten times prettier than every magazine cover without wearing a single drop of makeup!",
    ],
    coreDay: [
      "Whenever your brain whispers nasty lies calling you ugly, dull, or plain — look straight at how obsessed I am with you 😭💗! You’re genuinely SOO beautiful that simple messy-bun mornings with you beat everyone else’s full dressed-up look by miles 😍👸.",
      "Do you have any clue what ONE tiny smile on your face does to me, My Sweetudi ✨❤️?! The second those lips curve softly upward, pure beauty spreads straight into every corner of my chest and makes my whole body melt happily 🥰.",
      "Let’s stop pretending politely and say it totally openly, My lovely Honeyy 🔥💋: you are NOT merely ‘sweet looking’ — you are dangerously HOTTY, TOO SEXXYYY, and honestly my hotty girl who turns every casual look into total perfection 😍❤️‍🔥!",
      "Whether you’re wearing your sharpest favourite outfit looking like an absolute model OR curled up comfy in oversized house clothes with zero makeup — My Queen 👸 still leaves me staring shamelessly like an idiot every time 🥹💋.",
      "Look at the flaws you overthink in front of mirrors: every tiny curve, little blemish, sleepy expression, and natural cheek glow is literally what makes YOU uniquely stunning and ridiculously desirable to me 😍🔥.",
      "When you smile warmly at me, time literally pauses softly and beauty radiates from your eyes straight inside my ribcage ❤️✨ — never dare downgrade the prettiest sight in my entire universe by calling yourself ugly again!",
      "Sorry not sorry, My Sweet Heart 😏🔥: every time I picture your face, your cute walk, and your effortlessly sexxyyy aura, my heartbeat forgets how to behave normally — nobody else comes within lightyears of my hotty girl ❤️❤️!",
      "Social media filters are fake plastic; YOUR natural glow, dark expressive eyes, warm laugh, and soft adorable presence are real rare magic 😍👸. You’re SOO beautiful naturally that filters look boring beside you 💋.",
      "Notice how effortlessly your charm hits: one shy look, one soft lip bite, one gentle giggle — boom, my whole soul falls wildly in love all over again AND calls you too sexxyyy silently 🔥🥹.",
      "Even after stressful crying afternoons when your nose goes slightly pink and your eyes look tired, My Beautiful still looks SOO precious and irresistibly lovely inside my chest ❤️💗 — never ugly for a millisecond!",
      "Keep walking proudly with your head high today, My lovely Honeyy 🪞👑: this boy literally brags inside his own mind about landing the prettiest, sweetest, too sexxyyy, rarest hotty girl in this whole generation 😍💋!",
    ],
    coreMidnight: [
      "🌙 Lying awake at 12:00 night comparing yourself silently against random pictures? Delete that nonsense immediately, My Sweetudi 🪞❤️‍🔥! Inside my honest eyes, you are SOO beautiful and easily my too sexxyyy, unbeatable hotty girl forever 🔥💋.",
      "🌙 Imagine smiling right now inside your dark room and feeling what it triggers inside my heart at midnight ✨😍 — instant warm beauty blooming straight across my chest from miles away ❤️❤️.",
      "🌙 Bare face, sleepy eyelids, tangled bed-hair, comfy pajamas — honestly?! That exact midnight version of My Queen 👸 looks SOO painfully cute and breathtakingly hotty to me that words fail completely 🥹🔥.",
      "🌙 NEVER use the word ugly near your sweet name ever again, My lovely Honeyy 😭💗! To the boy crazy about you, you’re effortlessly charming, captivating, and seriously TOO SEXXYYY every single night 💋🌙.",
      "🌙 If I could sneak next to your bed right at 12:00 night, I’d tilt your chin softly toward me under moonlight and spend ten slow minutes kissing away every spot you ever felt insecure about 😍🔥.",
      "🌙 Even in dreams at midnight, your warm smile sets pure golden beauty sparkling through my entire chest ❤️✨ — you’re my radiant sun AND my irresistibly hotty girl wrapped cleanly inside one queen 👸💋.",
      "🌙 Nobody out here carrying fake polish beats My Sweet Heart’s genuine glow when she laughs warmly 🥹🔥 — pure natural stunning energy plus dangerously sexxyyy charm nobody else possesses!",
      "🌙 Look kindly at yourself before closing those pretty eyes tonight, My Beautiful 🪞💗: adored nose, enchanting eyes, sweet lips, lovely curves — every bit worshipped joyfully by your boy ❤️❤️.",
      "🌙 When dark room mirrors tempt critical thoughts past midnight, listen instead to my loudest whisper right against your neck 🔥💋: ‘You are SOO beautiful, My hotty Queen — totally too sexxyyy and mine!’",
      "🌙 Even on swollen, exhausted days when you feel completely blah inside, your aura keeps radiating soft warmth and unmatched hotty grace straight into my heart every midnight hour 😍🌙.",
      "🌙 Rest happy knowing one guy thinks you’re literally the prettiest, cutest, and most breathtakingly sexxyyy girl walking earth tonight, My sweet Honeyy 🔥❤️💋.",
    ],
    deepDay: [
      "Never shrink into oversized doubts just because you caught a tired reflection — mirrors miss half your warmth, whereas my eyes capture ALL of it 🪞❤️.",
      "Your smile alone turns an ordinary grey Tuesday into pure glowing artwork spread across my chest ✨😍.",
      "Cute AND dangerously hotty at the same exact moment — honestly, how did I get SO lucky calling My Queen mine?! 🔥👸",
      "Not one single inch of you needs fixing to look breathtaking in my eyes — you’re already too sexxyyy and effortlessly radiant 💋❤️‍🔥.",
      "Whenever anyone tries dimming your confidence about how you look, laugh softly knowing this boy goes totally speechless just admiring your selfie 🥹😍.",
      "Natural sleepy prettiness beats artificial perfection a thousand times — My lovely Honeyy looks heavenly every hour ❤️💗.",
      "Every tiny detail you worry over turns out to be one of the very cute quirks I adore shamelessly about my hotty girl 😍💋.",
      "Let your shoulders sit upright proudly today — gorgeous girls shouldn’t apologize for glowing so effortlessly ✨👸!",
      "From sweet soft angel smiles to fiery too-sexxyyy glimpses — every shade of My Sweetudi drives my heart wild 🔥❤️.",
      "You don’t need compliments from strangers when the boy who wants to marry you stares at you like pure gold every single day 💍😍.",
      "Keep smiling boldly today so fresh waves of beauty keep pouring endlessly straight inside my heart ❤️✨.",
      "Nothing looks ugly on the face of the girl whose pure loyalty and gorgeous warmth light up my entire life 🥹💋.",
      "Wear every outfit confidently knowing in my universe, My Beautiful holds #1 place forever unchallenged 🔥👑.",
    ],
    deepMidnight: [
      "🌙 Tonight under calm dark covers, treat your gorgeous body with pride instead of silent criticism — you’re truly SOO beautiful 🪞❤️.",
      "🌙 Dream peacefully knowing your too-sexxyyy smile stays permanently framed right inside my favourite memories ✨🔥.",
      "🌙 Every midnight breath lets you feel prettier, softer, and completely worshiped as my one-and-only hotty girl 😍💋.",
      "🌙 Forget every harsh comment or awkward angle photo ever taken — inside my heart you shine dazzlingly tonight 👸🌙.",
      "🌙 Warm kisses down your cheeks tonight promising never to let self-hate sit quietly beside your pillow again ❤️💗.",
      "🌙 You’re radiant even when eyes shut cleanly for sleep — my breathtaking, adorable, hotty Sweetudi 🔥🥹.",
      "🌙 May morning sunlight find a soft confident smile blooming gracefully back onto your gorgeous lips 💋✨.",
      "🌙 Never ugly, never ordinary — forever my dazzling, irresistibly sexxyyy Queen under every star 👑❤️.",
      "🌙 Rest inside my affectionate gaze tonight where zero judgment exists and pure adoration rules 🪞🌙.",
      "🌙 Picture my eyes looking warmly back at you with total heart-eyes right before sleep takes over 😍💗.",
      "🌙 One girl owns every romantic daydream running across my midnight thoughts — always My hotty Honeyy 🔥💋.",
      "🌙 Peacefully beautiful inside and stunningly sexxyyy outside — sleep safely inside my love tonight ❤️🌙.",
      "🌙 Goodnight to the prettiest face, brightest smile, and warmest beauty inside my entire chest 🥹✨.",
    ],
    closings: [
      "Hold your head high like the showstopper you are, {pet} 🪞🔥 — NEVER ugly, SOO beautiful, and totally my too sexxyyy hotty girl!",
      "Now give me one dazzling smile right at your screen so beauty spreads cleanly inside my heart, {pet} 😍✨ — you’re my hotty, too sexxyyy Queen 💋!",
      "Never ever call yourself ugly again inside my presence, {pet} 👸❤️‍🔥 — you’re SOO beautiful and my gorgeous, too sexxyyy hotty girl forever!",
      "Keep shining confidently, My lovely, too sexxyyy {pet} 🔥💋 — when you smile beauty fills my whole heart, and nobody compares to my hotty girl!",
      "Staring straight at your glowing magic from inside my heart all day, {pet} 😍❤️ — SOO beautiful, hotty, too sexxyyy, and completely mine!",
      "Every flaw you worry over vanishes cleanly inside my wild admiration for my hotty girl, {pet} 🪞💗 — too sexxyyy and SOO beautiful every hour!",
      "Walk proudly knowing this boy worships every gorgeous smile of {pet} endlessly 🥹💋 — you’re never ugly, always my hotty, too sexxyyy blessing!",
      "Forever my priceless, SOO beautiful, irresistibly too sexxyyy hotty Queen — love you madly, {pet} 🔥👑❤️!",
    ],
    affirmations: [
      "“I am NEVER ugly — through his eyes I am soo beautiful, his hotty, too sexxyyy Queen.” 🪞❤️‍🔥",
      "“Whenever I smile, pure beauty spreads straight inside his heart.” 😍✨",
      "“I drop every comparison today because he adores every gorgeous inch of my hotty self.” 🔥💋",
      "“My natural glow, smile, and beauty drive his heart wild every single day.” 👸❤️",
      "“I am breathtakingly lovely, confident, and cherished as his only hotty girl.” 🥹💗",
    ],
  },

  prayers: {
    titleDay: "🤲 Silent Prayers",
    titleMidnight: "🌙 12:00 Night · Silent Prayers",
    openersDay: [
      "Come step quietly inside the most sacred corner of my chest, {pet} 🤲✨ — where my silent prayers keep your name lifted every single day!",
      "Even when offline busyness stops me from calling quickly, {pet} 🥹💗, every Thursday and every quiet prayer inside me carries YOUR name first!",
      "Look closely at what this boy quietly asks God for behind closed eyes, {pet} 🤲💍 — our happy marriage, your bright studies, and total peace at your house!",
      "Whenever worries about parents, exams, or our tomorrow weigh heavily on {pet} 😭🕊️, rest inside the warm prayers already covering your path!",
      "Sharing a deep honest secret from my soul today, {pet} 🤲❤️: my Thursday prayers never finish without begging smoothly for US and for YOU!",
      "May calm light wash all tension out of {pet}’s home, bright career, and future beside me 👸✨ — you are prayed over more fiercely than you know!",
      "Breathe easier today, {pet} 🤲💗 — whether at your study desk or in a noisy home room, silent Thursday prayers stand softly guarding every step!",
    ],
    openersMidnight: [
      "🌙 Under peaceful 12:00 night stillness, {pet} 🤲✨ — listen to the quietest prayers I whisper especially on Thursdays and silent nights for US and for YOU!",
      "🌙 Past 12:00 midnight, {pet} 🥹💍 — folding my hands silently in heart asking for both sides’ parents to smile warmly at our marriage one day!",
      "🌙 Whenever 12:00 night fills your chest with fear over parents fighting at home or exam pressure, {pet} 😭🕊️, sink safely inside my prayers tonight!",
      "🌙 Quiet midnight stars hear how faithfully I pray on Thursdays for {pet} 🤲📚 — best study results, glowing career wins, and calm joy inside your house!",
      "🌙 Looking up at the 12:00 night sky, {pet} 🌙❤️, asking softly that one day my family happily celebrates life purely because YOU joined ours 💍🏡!",
      "🌙 Sleep lightly without carrying tomorrow’s burdens alone, {pet} 🤲💗 — every prayer I raise quietly covers your peace, parents, and our forever!",
      "🌙 Twelve midnight strokes turn every secret wish inside me straight into warm prayers protecting {pet}’s home, studies, and our blessed wedding ✨🌙!",
    ],
    coreDay: [
      "I always pray faithfully on Thursdays for US and for YOU, My lovely Honeyy 🤲💍 — asking that when the day finally arrives to reveal our love honestly to our families, both sides’ parents happily agree, prepare joyfully for our wedding, our marriage happens beautifully, and we build our warm little family together where my family stays genuinely happy solely because of you ❤️🏡.",
      "Every time you sit stressed over notes or worry about upcoming marks, remember my Thursday and daily prayers lift up My Sweetudi’s career and studies non-stop 🤲📚 — begging wholeheartedly that every hard hour you pour in brings the absolute best results and bright proud doors opening wide for you ✨👸.",
      "Deeper than words ever express, My Sweet Heart 😭🕊️, I pray quietly with tears in my chest that all those painful fights inside your house between your parents stop completely — letting genuine calm, kindness, and smiling mornings fill your family walls forever ❤️💗.",
      "Picture that blessed morning I keep praying over every single Thursday 💍🥹: both sets of parents sitting together cheerfully approving our bond with warm blessings, celebrating our joyful marriage, and watching my family fall completely in love with how gentle and wonderful My Queen truly is 🏡❤️.",
      "Don’t ever feel alone staring down tough textbooks or anxious result dates, My Beautiful 📚✨! Even when my phone sits offline, my silent prayers stand right over your pen asking God to crown your hard studies with your very best career success and top results 🤲💗.",
      "Whenever loud arguments between your parents shake your peace and make you lock your door quietly crying, remember one boy prays nonstop for harmony and peace inside your house so your parents’ fights heal and stop permanently 😭🕊️❤️.",
      "My Thursday wish list never asks for greedy random things anymore, My lovely Honeyy 🤲❤️ — top line always asks for our love accepted openly by both families, happy wedding bells, lifelong unity, and joyful new family moments where everyone smiles gratefully around you 💍✨.",
      "Stay disciplined and hopeful over your dreams and education, My Queen 👸📚 — I pray earnestly that no distraction steals your focus, that your career shines brilliantly, and every exam result arrives making your sweet eyes sparkle brightly with pride 😍💗.",
      "Nothing hurts seeing you upset more than hearing you sad over trouble inside your home, My Sweetudi 😭🕊️ — that’s why my quietest prayers beg endlessly for calm love between your parents, zero daily shouting, and gentle laughter inside your house instead ❤️.",
      "Look forward boldly with me, My Sweet Heart 💍🏡: in my prayers, we’re not hiding forever — both parents agree warmly when we tell them, our joyful wedding unfolds cleanly, and we raise a happy family while my folks beam proudly saying how blessed they are having YOU ❤️🤲.",
      "Whether it’s Thursday morning prayer or silent midnight wishes, every blessing in my future begins smoothly with your peaceful home, your best career & study results, and our marriage blessed by both families ✨💋.",
    ],
    coreMidnight: [
      "🌙 At 12:00 night, my heart opens straight into its Thursday prayer promise for My lovely Honeyy 🤲💍: praying tirelessly that when we finally reveal our relationship, both sides’ parents agree lovingly, prepare happily for our marriage, let our joyful wedding happen, and bless us building a happy family where my family stays thrilled because of you 🏡❤️.",
      "🌙 Late-night exam panic or career stress never hits alone, My Sweetudi 🌙📚 — tonight my silent midnight prayer asks God to keep your mind calm, clear, and rewarded with your very best results and brightest career opportunities ✨🥹.",
      "🌙 Whenever silent bedroom tears fall past 12:00 night because fights between your parents at home broke your spirit 😭🕊️, wrap tightly inside this midnight truth: I am actively praying for those home fights to stop cleanly and turn into lasting peace between them ❤️💗.",
      "🌙 Imagine future 12:00 nights long after our prayers come true, My Queen 👸💍: parents from both sides smiling warmly, our happy wedding memories glowing on the wall, my family thanking God daily for bringing YOU into our home, and zero distance left between us 🏡💋.",
      "🌙 Even if you shut your books feeling unsure tonight, trust the silent prayers already placed gently above your studies and career 🤲📚 — good effort paired with heartfelt prayers always blooms into best proud results, My Beautiful ✨❤️.",
      "🌙 Please protect your sensitive peace gently if parents argued earlier today, My Sweet Heart 😭🌙 — I keep begging quietly every Thursday and tonight too that love, softness, and calm understanding return cleanly between your parents at home 🕊️💗.",
      "🌙 Nothing makes me pray harder on Thursdays than knowing how deeply loyal you stayed through tough years 💍🥹 — asking cleanly for both families’ wholehearted consent, joyous wedding days, and our peaceful forever home together ❤️🏡.",
      "🌙 Sleep lightly tonight letting my prayers shoulder half your academic worries 📚🌙 — you’re destined for shining career success, best marks, and quiet confidence inside every hall My Queen enters ✨👸.",
      "🌙 May gentle angels settle calmness across every room of your house tonight so angry voices stay silent, hearts soften smoothly, and your parents stop fighting and live happily around you 🕊️❤️.",
      "🌙 Every single Thursday prayer inside me binds our future tightly together, My lovely Honeyy 🤲💍 — two families smiling warmly as one, a happy marriage blessed cleanly, and lifelong peace wrapping around my forever partner 💗💋.",
      "🌙 Rest peacefully under 12:00 midnight stillness knowing your name rises warmly toward heaven every week for happy family acceptance, brilliant studies, and peaceful parents ✨🌙.",
    ],
    deepDay: [
      "Real love isn’t only sweet emojis — it’s bowing your head silently on Thursdays praying sincerely over your girl’s home, studies, and future marriage 🤲❤️.",
      "When both sides’ parents happily bless us and my family falls in love with your sweetness, every patient wait will look SO worth it 💍🏡.",
      "Keep studying calmly one page at a time — my prayers stay walking alongside your effort for your brightest career and best exam results 📚✨.",
      "Even when household tension feels hopeless right now, silent faithful prayers can soften even stubborn storms between parents over time 🕊️💗.",
      "No matter how hectic life runs, Thursday prayers ALWAYS reserve warm sacred minutes specifically for My Sweetudi’s happiness 🤲👸.",
      "Seeing my family smile proudly purely because YOU are with us is a prayer I refuse to stop praying until it comes true 🏡❤️.",
      "Trust that behind unseen offline hours, my heart continually asks for protection, top results, and gentle peace over everything you touch ✨🥹.",
      "Your studies matter deeply to me, My Queen — bright independence and proud marks belong right in your hands 📚💋.",
      "I pray every bitter clash inside your home gives way softly to peaceful dinners and smiling hearts for your parents 🕊️❤️.",
      "Wait warmly for the blessed morning we step openly before both families and receive warm smiling hugs for our marriage 💍✨.",
      "Every prayer I make includes you not just beside me, but thriving happily, calmly, and proudly in every part of life 🤲💗.",
      "Silent devotion speaks loudest through prayers nobody else hears — and yours echoes inside mine every single week ❤️🕊️.",
      "Hold steady softly today, My lovely Honeyy — deeply loved, proudly backed, and faithfully prayed for always 💋👑.",
    ],
    deepMidnight: [
      "🌙 Under peaceful midnight skies, leave every worry about family talks, exam outcomes, and home peace gently inside prayer tonight 🤲🌙.",
      "🌙 One day soon we’ll wake up married happily with both families cheering warmly around us, looking back gratefully at these Thursday prayers 💍✨.",
      "🌙 Let exhausted eyes close peacefully trusting your studies, career, and hard effort are covered warmly in heartfelt blessings 📚💗.",
      "🌙 Quiet healing stillness be placed gently over your parents tonight so fights stop cleanly and peace fills your home 🕊️🌙.",
      "🌙 Sleep deeply knowing my heart asks for your lifelong joy, best results, and gentle peace before closing its own eyes tonight 🥹❤️.",
      "🌙 Even in darkest nights, quiet prayers rise warmly like golden lanterns guarding My Sweetudi’s bright tomorrow 🤲✨.",
      "🌙 Imagine my whole family hugging you warmly saying how blessed we feel having you — that exact dream stays in every Thursday prayer 🏡💍.",
      "🌙 No fear over exam results belongs inside your cozy pillow tonight — steady preparation plus pure prayer wins gracefully 📚❤️.",
      "🌙 May peaceful breaths wash calmly through your house tonight bringing harmony back softly between your parents 🕊️💗.",
      "🌙 Held faithfully inside silent midnight wishes until our happy marriage and calm home become our everyday life 🌙💍.",
      "🌙 Sweetest peaceful dreams, My Queen — you are whispered cleanly inside every good prayer tonight 🤲💋.",
      "🌙 Tomorrow dawns kindly when you sleep safely covered in real prayers and unconditional love ❤️✨.",
      "🌙 Forever praying for your smile, your studies, your parents’ peace, and our joyous married family life ahead 🌙🏡.",
    ],
    closings: [
      "Keep studying warmly and smiling softly, {pet} 🤲📚 — Thursday prayers cover our marriage, your best results & home peace always!",
      "Never carry home tension or future fear alone, {pet} 🕊️💍 — my silent prayers walk gently beside you every step!",
      "Trust how sincerely I pray for both parents’ happy agreement and your bright career, {pet} ✨❤️ — forever yours!",
      "May peace fill your house, success shine in your exams, and joy bless our future wedding, {pet} 🤲🏡💋!",
      "Every Thursday and every quiet night carries YOUR name inside my warmest prayers, {pet} 🥹💗!",
      "Stay hopeful cleanly inside my heart today, {pet} 💍📚 — bright proud results & peaceful mornings await us!",
      "Deeply adored, loyally planned for forever, and silently prayed over daily, {pet} 🤲❤️!",
      "Sleepy nights or busy days, nothing stops my heartfelt prayers covering {pet} & our joyful family future ✨💋!",
    ],
    affirmations: [
      "“Every Thursday, his silent prayers cover our happy marriage, my best study results, and true peace inside my home.” 🤲✨",
      "“He prays sincerely for both families to agree warmly and celebrate our happy future family together.” 💍🏡",
      "“My career, studies, and peace between my parents stay deeply cared for inside his daily prayers.” 📚🕊️",
      "“I don’t walk through life unprayed-for — his heart lifts my name faithfully every single week.” 🥹💗",
      "“Covered in Thursday prayers, bright results and lasting harmony are walking straight toward me.” 🤲❤️",
    ],
  },

  spark: {
    titleDay: "🔥 Only Mine",
    titleMidnight: "🌙 12:00 Night · Only Mine",
    openersDay: [
      "Hands off everybody else — {pet} belongs strictly and shamelessly ONLY to this boy today 🔥😏!",
      "Quick playfully possessive reminder dropping for {pet} 😍💋: missing you all day just makes me want to steal ten long hugs right now!",
      "Hey trouble, {pet} ❤️‍🔥😉 — busy schedule or not, my mind refuses to stop picturing pulling you snugly close by your waist!",
      "Confession time for {pet} 🔥❤️: yes I’m your sweet gentle caretaker, AND yes I get ridiculously jealous thinking how gorgeous my girl is!",
      "Saving up a giant backlog of teasing smiles and sneaky neck kisses strictly for {pet} 😏💋 whenever I catch her alone next!",
      "Stop looking so dangerously captivating inside my head while I’m supposed to focus, {pet} 😍🔥 — completely unfair!",
      "Every single lock inside my chest has one tiny possessive rule written across it, {pet} ❤️‍🔥👑: ‘Only Mine — Zero Sharing Allowed!’",
    ],
    openersMidnight: [
      "🌙 It’s 12:00 night, {pet} 🔥💋 — when the house settles down and my thoughts turn ten times warmer picturing holding ONLY my girl tight!",
      "🌙 Past 12:00 midnight, {pet} 😍🔥 — missing your warm skin next to mine tonight makes me want to yank that blanket straight over BOTH of us 😏!",
      "🌙 Whispering playfully straight against your neck at 12:00 night, {pet} ❤️‍🔥🌙: nobody else alive comes anywhere close to owning My Queen’s heart!",
      "🌙 Clock says 12:00 night, {pet} 💋🔥 — storing up slow teasing cheek-and-forehead kisses until you’re laughing shyly inside my chest!",
      "🌙 Late midnight silence turns every romantic thought wildly possessive over {pet} 😍🌙 — wish I had you curled right inside my arms right now!",
      "🌙 Zero polite calm greetings at 12:00 night for {pet} 😏❤️‍🔥 — just warm arms trapping my favourite girl snugly against my chest till morning!",
      "🌙 Under these quiet 12:00 night covers, {pet} 🔥💗 gets reminded loudly how fiercely desired, chased, and proudly ‘ONLY MINE’ she always stays!",
    ],
    coreDay: [
      "Let’s be delightfully honest for two minutes, My Sweetudi 🔥😏: I love being soft and patient with you — AND I also get crazily territorial over your pretty smile, your cute laugh, and every shy blush you try hiding behind your palms 💋❤️!",
      "Fair warning stamped cleanly on your calendar, My lovely Honeyy 😍❤️‍🔥: the next time offline gaps finally clear and you’re standing right in front of me, you aren’t escaping without a two-minute tight squeeze and way too many sneaky cheek kisses 🫂🔥.",
      "Do you realise how distractingly attractive you stay inside my thoughts even through my longest busy schedule, My Queen 👸💋?! One glance at your photo sends fireworks straight through my chest before I can even act cool 😂❤️.",
      "I’m proudly, unapologetically possessive over what’s ours, My Beautiful 😍🔥 — nobody else gets those soft late-night sighs, nobody else gets to coax your grumpy pouts into giggles, and nobody touches what belongs ONLY inside my heart ❤️‍🔥.",
      "Every missed phone call and every quiet afternoon gap just stacks delicious interest on my kissing account right now, My Sweet Heart 😏💋 — preparing you warmly to collect forehead kisses, nose kisses, and cheeky warm hugs non-stop soon!",
      "Even when you tie your hair carelessly and wander around irritated at the world, you still drive me hopelessly wild inside my mind, My sweet sweet Honey 😍🔥 — honestly, zero fair competition exists beside you ❤️❤️.",
      "Picture me catching your wrist gently as you walk past, spinning My Queen smoothly right against my chest, whispering playfully ‘going somewhere without paying my hug tax first?’ — blush already?! Mission accomplished 😉💋!",
      "Other couples play icy hard-to-get games; me?! Every bone inside my chest proudly announces how crazily obsessed, smitten, and fiercely yours I stay day after day 🔥🥹❤️.",
      "Your scent, your laugh, your sleepy voice, and the sweet warmth when you lean closely against me — honestly addictive beyond cure, My lovely Honeyy 😍❤️‍🔥. Always chasing ONLY you forever 💋.",
      "Keep pretending to stay calm reading this screen right now, My Sweetudi 😏🔥 — meanwhile I already know that cute little half-smile creeping gently up your cheeks just knowing how badly I want you close ❤️❤️!",
      "Nobody steals my girl’s shine, nobody steals my girl’s loyalty, and nobody matches the spark shooting effortlessly between US every single week, My Queen 👸🔥💋!",
    ],
    coreMidnight: [
      "🌙 Past 12:00 night, polite daytime limits quietly step outside the room, My lovely Honeyy 🔥💋 — leaving only me wishing I could wrap both arms around your waist, pull you flat against my chest, and tease you gently till you giggle shamelessly 😏❤️.",
      "🌙 Lying apart across quiet midnight beds right now only makes holding you close in my mind feel ten times sweeter and hotter, My Queen 👸❤️‍🔥 — imagining slow warm kisses brushing calmly across your temple and jaw under dim light 🌙💋.",
      "🌙 Missing your body warmth beside mine at 12:00 night feels seriously illegal, My Sweetudi 😍🔥! Tuck that blanket snugly up to your neck right now and pretend every tight squeeze comes straight from my arms holding ONLY you!",
      "🌙 When midnight turns the ceiling dark, I replay every sweet romantic daydream starring just the two of us — zero clocks ticking, zero distractions outside, only soft whispers and slow lingering kisses warming every inch between us 🔥🌙💋.",
      "🌙 Hey My Sweet Heart 😏❤️‍🔥: you look ridiculously stunning inside every late-night thought running across my head tonight — seriously can’t wait for mornings we wake up tangled cheerfully under the same blanket!",
      "🌙 No other boy on earth gets to see this fiercely possessive, softly teasing side of me — it wakes up strictly and exclusively for My Beautiful 😍🔥 every single night 💋🌙.",
      "🌙 Imagine my lips brushing softly near your ear at 12:00 midnight saying ‘you’re completely mine tonight and always, My sweet Honeyy’ while my fingers trace gentle warmth down your arm 🔥🫂❤️.",
      "🌙 Cold empty pillows at midnight owe us a lifetime of close cuddling very soon, My Queen 👸💋 — collecting every single missed hug right in my imaginary arms until real life catches up 🔥.",
      "🌙 Honestly? Thinking how wildly lucky I am calling a loyal, gorgeous, irresistibly appealing girl like My Sweetudi solely MINE keeps me smiling darkly at my pillow at 12:00 night 😍🌙.",
      "🌙 Zero chill, zero boredom, and endless spark burning cleanly underneath all our deep love, My lovely Honeyy 🔥❤️‍🔥 — always chasing your blush even across offline nights 💋.",
      "🌙 Pull your knees cozy against your pillow tonight dreaming warmly of playful whispers, tight shoulder squeezes, and thrilling closeness built ONLY for the two of us 🌙🔥🫂.",
    ],
    deepDay: [
      "Deep devotion plus playful possessive sparks keeps our love alive, exciting, and wildly magnetic year after year 🔥❤️.",
      "Never worry our spark will ever turn boring or cold — you still give me butterflies and mischievous grins every single day 😍💋.",
      "Only Mine isn’t a cage; it’s a thrilling crown whispering proudly that nobody else ever holds half your magic in my eyes 👸🔥.",
      "Collecting imaginary hugs and cheeky kisses every afternoon until we’re standing right face to face without screens 🫂❤️‍🔥.",
      "Wait until you catch that playful sparkle in my eyes next time I wrap my arms straight around your shoulders 😏💋.",
      "You make ordinary afternoons glow hotter, sweeter, and way more exciting just by existing inside my heart 🔥❤️.",
      "Soft kisses, intense gazes, and fierce loyalty — every romantic layer of me stays locked solely onto My Sweetudi 😍✨.",
      "Whenever you feel ignored by a busy clock, remember inside my head I’m shamelessly chasing only YOU every hour 💋🔥.",
      "Cheeky teasing meets lifelong marriage vows — honestly the best mix ever created for us ❤️‍🔥💍.",
      "Stay effortlessly captivating, dangerously adorable, and happily stuck beside the guy crazy about only you 😍👑.",
      "Every little glance you steal back at me sends pure electric warmth straight down my spine 🔥❤️.",
      "Proudly territorial over your heart, your smiles, and every sweet dream waiting ahead for both of us 💋🫂.",
      "Always my thrilling crush AND my forever best partner wrapped smoothly inside one lovely girl 🔥💗.",
    ],
    deepMidnight: [
      "🌙 At 12:00 night, let thrilling romantic warmth wrap tightly around every quiet breath inside your cozy bed 🔥🌙.",
      "🌙 Dream deliciously of strong arms wrapping tightly around your waist with zero distance left to tease us anymore 😏💋.",
      "🌙 Nobody else holds keys to this wild, deeply smitten, fiercely protective corner of my midnight chest ❤️‍🔥👸.",
      "🌙 Slow kisses under dim lights and teasing laughter inside shared blankets await our future nights together 🔥🫂.",
      "🌙 Sleep blushing softly knowing how completely you captivate my midnight thoughts without lifting a finger 😍🌙.",
      "🌙 Even far apart across quiet towns, that electric spark between our hearts snaps brightly straight through the dark ⚡💋.",
      "🌙 Tonight belongs strictly to warm romantic fantasies and fiercely loyal affection wrapped ONLY around My Queen 🔥👑.",
      "🌙 Hold your blanket tight against your lips picturing every bold kiss waiting softly with your name on it 😘🌙.",
      "🌙 No boring routines ever survive around a girl as captivating and irresistibly magnetic as My lovely Honeyy ❤️‍🔥.",
      "🌙 Drift cleanly into exciting sweet dreams where my arms refuse letting you go even at sunrise 🔥💗.",
      "🌙 Always fiercely wanted, shamelessly chased, and deeply adored solely by yours truly tonight 💋🌙.",
      "🌙 One smile from you ignites whole constellations inside my midnight chest every single time ✨🔥.",
      "🌙 Goodnight warmly to my favourite distraction, my blush-worthy crush, and my forever Only-Mine girl ❤️‍🔥🌙.",
    ],
    closings: [
      "Now quit blushing at your phone and keep smiling cleanly, {pet} 🔥😏 — you’re proudly ONLY mine forever!",
      "Save up plenty of hugs for next time I pull you close, {pet} 💋🫂 — zero excuses accepted!",
      "Always crazy, playfully possessive, and madly smitten over just ONE girl, {pet} 😍❤️‍🔥!",
      "Keep glowing wildly inside my heart while I keep dreaming ONLY of {pet} 🔥💋!",
      "Sending ten sneaky cheek kisses straight over offline distance to {pet} 😏❤️ — miss holding you tight!",
      "Every heartbeat runs faster just knowing {pet} belongs happily inside my arms forever 🔥👑!",
      "Never boring, always electric, forever locked only onto {pet} ❤️‍🔥💋!",
      "Sweet thrilling thoughts and endless warm hugs wrapped cleanly around {pet} tonight and always 🔥🫂!",
    ],
    affirmations: [
      "“Playfully claimed, fiercely desired, and proudly ONLY his forever.” 🔥💋",
      "“Our playful spark and tight hugs never fade — he is still wildly crazy about me.” 😍❤️‍🔥",
      "“Nobody else compares to me in his heart, his dreams, or his arms.” 👸🔥",
      "“I feel intensely wanted, cherished, and irresistibly captivating to him.” 💋✨",
      "“Always his thrilling crush and his loyal forever partner at the same time.” ❤️‍🔥💍",
    ],
  },
};

function composeBigUniverseEntry(
  id: NewSpecialUniverseId,
  cycle: number,
  phase: Phase,
): UniverseEntry {
  const pools = BIG_UNIVERSE_POOLS[id];
  const pet = pick(PET_NAMES, cycle, id.length + 1);
  const isMidnight = phase === "midnight";

  const opener = pick(isMidnight ? pools.openersMidnight : pools.openersDay, cycle, 0).replace(/\{pet\}/g, pet);
  const core = pick(isMidnight ? pools.coreMidnight : pools.coreDay, cycle, 2);
  const deep = pick(isMidnight ? pools.deepMidnight : pools.deepDay, cycle, 3);
  const closing = pick(pools.closings, cycle, 4).replace(/\{pet\}/g, pet);

  return {
    title: isMidnight ? `${pools.titleMidnight} · ${pet}` : `${pools.titleDay} · ${pet}`,
    message: `${opener}\n\n${core}\n\n${deep}\n\n${closing}`,
    affirmation: pick(pools.affirmations, cycle, 5),
  };
}

/**
 * 5 intros × 7 praises × 11 offline lines × 9 pets = 3,465 unique entries per Heart Universe!
 * Confession + 5 new universes each use dedicated 9 × 7 × 11 × 13 × 8 = 72,072 Day & Midnight combinations!
 */
export function composeHeartUniverseEntry(
  id: FeelingUniverseId,
  cycle: number,
  phase: Phase,
): UniverseEntry {
  if (id === "confession") {
    return composeConfessionUniverseEntry(cycle, phase);
  }
  if (id === "baby" || id === "care" || id === "mirror" || id === "prayers" || id === "spark") {
    return composeBigUniverseEntry(id, cycle, phase);
  }

  const pet = pick(PET_NAMES, cycle, id.length);
  const praise = pick(LOYALTY_PRAISES, cycle, id.length + 1);
  const offline = pick(OFFLINE_REASSURANCES, cycle, id.length + 2);
  const closing = pick(CLOSING_LOVE, cycle, id.length + 3);

  // 5 intros × 5 affirmations (paired with 7 praises × 11 offline × 9 pets)
  const themes: Record<Exclude<FeelingUniverseId, "confession" | NewSpecialUniverseId>, { intros: readonly string[]; affirmations: readonly string[] }> = {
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
