export const compliments: string[] = [
  // Cycle 0
  "My lovely Honeyy ❤️❤️, you have the rarest, most genuine heart in this whole generation.",
  "You are my Sweetudi 💗 — the girl who understands even when words fall short, and that makes you priceless.",
  "My Beautiful 😍, the way you love and stay loyal through hard days proved me wrong about everything.",
  "You’re my Queen 👸❤️, and just having you in my life makes ordinary days feel special.",
  "My Sweet Heart 🥹💗, your patience and kindness are softer and stronger than you even realise.",
  // Cycle 1
  "My sweet sweet Honey 😍, your smile is honestly my favourite sight in the whole world ❤️.",
  "You are the best life partner anyone could ever wish for, My Sweetudi 🥹💗.",
  "Even when we go through fights or painful moments, your genuine understanding wins my heart all over again ❤️❤️.",
  "My Beautiful 👸, you don’t just look gorgeous — your soul is even prettier 🥰.",
  "Thank you for making me believe in real, loyal love, My lovely Honeyy 💗💋.",
  // Cycle 2
  "My Sweet Heart ❤️🥹, every small thing you do for the people you love shows how golden your heart is.",
  "You make me feel understood in a way I used to think was impossible, My Sweetudi 😍💗.",
  "My Queen 👸, you’re braver and stronger than your hardest day ever gives you credit for ❤️❤️.",
  "Being loved by you is the warmest feeling I’ve ever known, My sweet Honeyy 🥰.",
  "My Beautiful 💗, you’re worthy of every single kiss, flower, and sweet word in the universe 💋❤️.",
  // Cycle 3
  "My lovely Honeyy 🥹❤️, your loyalty and honesty make me feel safe even on busy, offline days.",
  "You’re my Sweetudi, my Sweet Heart, and the prettiest chapter of my life 😍💗.",
  "Nobody else could ever match the warmth and understanding you carry, My Queen 👸❤️.",
  "My sweet sweet Honey 🥰, I’m so proud of how gently and bravely you keep going every day.",
  "You turned everything that felt missing in my life into something full and bright, My Beautiful ❤️❤️💗.",
];

export const cuteQuestions: string[] = [
  // Cycle 0
  "My lovely Honeyy ❤️, if I could teleport right next to you for just 10 minutes right now, what’s the first thing we’d do?",
  "Tell me honestly, My Sweetudi 💗: what snack or treat always makes your mood 10x better?",
  "If we had a whole lazy Sunday with zero phones and zero plans, My Queen 👸, how would we spend it?",
  "What’s one tiny moment between us that still makes you smile out of nowhere, My Sweet Heart 🥹?",
  // Cycle 1
  "My Beautiful 😍, if I showed up at your door right now with your favourite drink, what would you ask me to bring?",
  "What song reminds you of me or makes you feel hugged, My sweet sweet Honey 💗?",
  "If we could travel anywhere together tomorrow morning, My Sweetudi ❤️, where are we going?",
  "What’s something cute you want us to do together the very next time we have free time, My Queen 👸🥰?",
  // Cycle 2
  "My Sweet Heart 🥹, what’s one little thing I do that secretly makes you smile every time?",
  "If today was a movie scene starring us, My lovely Honeyy ❤️, what’s playing in the background?",
  "What’s the coziest memory in your head right now, My Beautiful 💗?",
  "When I’m offline and you miss me, My Sweetudi 😍, what helps your heart feel closest to me?",
  // Cycle 3
  "My Queen 👸❤️, what’s one tiny wish you’re holding in your heart for this week?",
  "If I owed you three big hugs and ten kisses 💋 right now, My sweet Honeyy, how are you collecting them?",
  "What’s something you did recently that deserves a proud squeeze from me, My Sweet Heart 🥹💗?",
  "What’s our future-us doing on an ordinary, happy evening together, My Beautiful 🥰❤️?",
];

export interface QuizQuestion {
  prompt: string;
  options: { text: string; points: string }[];
}
export interface QuizResult {
  title: string;
  message: string;
  action: { label: string; route: "slow" | "letters" | "surprises" | "keepsakes" };
}

/** Quiz 1: a gentle "what do I need right now?" with four meaningful results. */
export const needsQuiz: { title: string; questions: QuizQuestion[]; results: Record<string, QuizResult> } = {
  title: "What do you need right now, My Sweetudi?",
  questions: [
    {
      prompt: "Right now your head feels most like…",
      options: [
        { text: "A crowded room", points: "quiet" },
        { text: "A heavy blanket", points: "rest" },
        { text: "A phone on 2% battery", points: "body" },
        { text: "Missing you extra hard", points: "connection" },
      ],
    },
    {
      prompt: "Which of these sounds best for the next hour?",
      options: [
        { text: "Silence and a window", points: "quiet" },
        { text: "Sleep, or something close to it", points: "rest" },
        { text: "Something warm to eat or drink", points: "body" },
        { text: "Feeling close to my favourite person", points: "connection" },
      ],
    },
    {
      prompt: "If you could change one thing about this moment…",
      options: [
        { text: "Fewer thoughts", points: "quiet" },
        { text: "More rest", points: "rest" },
        { text: "More comfort", points: "body" },
        { text: "More hugs and closeness", points: "connection" },
      ],
    },
  ],
  results: {
    quiet: {
      title: "A quieter mind, My lovely Honeyy 💗",
      message:
        "Take a pause with me, My Sweetudi 🥹. You don’t have to figure out anything right this second. Try the breathing exercise for a minute — imagine me sitting right beside you holding your hand ❤️.",
      action: { label: "Slow the thoughts down", route: "slow" },
    },
    rest: {
      title: "Some real rest, My Queen 👸",
      message:
        "Your sweet self sounds tired, My Beautiful ❤️. Let something wait if it can. Wrap yourself up cozy and rest — even while I’m offline, I want my Sweet Heart well-rested and cared for 🥰.",
      action: { label: "Read the sleepless-night letter", route: "letters" },
    },
    body: {
      title: "A little gentle care, My Sweet Heart ❤️",
      message:
        "Please go drink some water, eat something warm, or stretch for me, My lovely Honeyy 💗. Taking care of your body is the sweetest favour you can do for both of us 😍.",
      action: { label: "Try a tiny challenge", route: "surprises" },
    },
    connection: {
      title: "A big dose of closeness, My Sweetudi 🥹❤️",
      message:
        "You’re missing me right now, aren’t you, My sweet sweet Honey 💗? Even if I’m unavailable on my phone this moment, my heart is right there beside you. Open a letter written just for this feeling 💋.",
      action: { label: "Open a letter", route: "letters" },
    },
  },
};

export interface ThoughtItem {
  statement: string;
  isFact: boolean;
  explanation: string;
}

/** Quiz 2: fact or assumption? Teaches the distinction without any scoring pressure. */
export const factQuiz: { title: string; items: ThoughtItem[] } = {
  title: "Fact or assumption?",
  items: [
    {
      statement: "“He’s offline right now, so he must not care about me.”",
      isFact: false,
      explanation:
        "The first part is a fact; the second part is a big anxious guess, My Sweetudi ❤️. Being offline only means I’m away from my phone — my love for you never goes offline 💗.",
    },
    {
      statement: "“My phone shows no new messages right this minute.”",
      isFact: true,
      explanation: "That’s just what the screen shows, My lovely Honeyy. What’s in my heart is a completely different story — and it’s full of you 🥹❤️.",
    },
    {
      statement: "“I’m definitely going to mess everything up.”",
      isFact: false,
      explanation:
        "That’s worry pretending to predict the future, My Queen 👸. You’re way stronger and sweeter than your doubts give you credit for 💗.",
    },
    {
      statement: "“I’m feeling anxious or missing him right now.”",
      isFact: true,
      explanation:
        "Yes, your feeling is real and completely valid, My Sweet Heart ❤️. Let it be held gently without believing the scary guesses it brings along 🥰.",
    },
  ],
};

export interface Challenge {
  title: string;
  task: string;
  done: string;
}

export const challenges: Challenge[] = [
  // Cycle 0
  { title: "Three slow breaths for me", task: "Take three slow breaths and imagine me holding your hand while you exhale, My Sweetudi 💗.", done: "Good girl, My lovely Honeyy ❤️. Feel that tiny bit of calm settling in." },
  { title: "A glass of water, My Queen", task: "Go drink a full glass of water right now because your boyfriend said so 👸❤️.", done: "Hydrated Queen! My Sweet Heart is taking care of herself 😍." },
  { title: "Send yourself a smile", task: "Look in a mirror or your selfie camera and give yourself one sweet little smile for me 🥹💗.", done: "Prettiest smile in this whole generation ❤️❤️💋." },
  // Cycle 1
  { title: "Stretch those shoulders", task: "Stand up, reach towards the ceiling, and drop your shoulders down away from your ears, My Beautiful 😍.", done: "So much lighter now, My Sweetudi 💗. Sending you a big hug!" },
  { title: "Three green things", task: "Spot three green things around you right now and pause for five seconds, My lovely Honeyy ❤️.", done: "Look at you grounding yourself so gently 🥰. Proud of you!" },
  { title: "Save a story for me", task: "Think of one tiny thing from today you want to tell me when I’m back online 🥹.", done: "Can’t wait to hear every word, My Sweet Heart ❤️❤️." },
  // Cycle 2
  { title: "Two minutes of fresh air", task: "Open a window or step near fresh air for two slow minutes, My Queen 👸💗.", done: "Fresh air for my favourite person 😍. You deserve gentle moments." },
  { title: "Play your comfort song", task: "Put on one song that makes your heart feel warm and let it play while you relax 🎵❤️.", done: "Even when I’m offline, let that song keep you company, My Sweetudi 💗." },
  { title: "Soften your face", task: "Unclench your jaw, relax your forehead, and take one gentle sigh for me, My Beautiful 🥹.", done: "That’s my sweet girl ❤️🥰. Keep resting soft." },
  // Cycle 3
  { title: "One kind sentence", task: "Say out loud: ‘I am loved, I am enough, and I’m doing my best today.’ ❤️", done: "And it is 100% true, My lovely Honeyy 💗👸." },
  { title: "Wrap up cozy", task: "Grab the softest blanket, hoodie, or pillow near you and wrap up for two minutes 🥰.", done: "Pretend that’s my arms wrapped right around you, My Sweet Heart 💋❤️." },
  { title: "Tidy one tiny thing", task: "Put away just one small thing nearby so your space feels calmer, My Sweetudi 💗.", done: "One small win for My Queen 👸! Sending lots of love ❤️." },
];

export const funnyMessages: string[] = [
  // Cycle 0
  "Breaking news: My lovely Honeyy ❤️❤️ is officially diagnosed with being too cute and way too hard on herself. Prescription: hugs & snacks 💋.",
  "I asked my heart who the prettiest, most loyal Queen 👸 in this generation is. It yelled your name before I finished the question 😍💗.",
  "Warning: My Sweetudi 🥹 is currently overdue for forehead kisses 💋💋💋. Please stand by for immediate delivery when I’m back!",
  "Scientists confirmed that a blanket + a snack + thinking of how much I adore you improves every mood by 200% 🥰❤️.",
  // Cycle 1
  "Official complaint from offline land: My Beautiful 😍 hasn’t smiled in the last 30 seconds. Fix this cute problem immediately 💗!",
  "Your stress has been fired and replaced by full-time pampering for My Sweet Heart ❤️❤️. Management (me) refuses appeals.",
  "Fun fact: it’s physically impossible to stay grumpy while imagining me doing a silly dance just to make my Honeyy giggle 🥹😂❤️.",
  "Alert: The Royal Council of Hearts just voted My Queen 👸 as the best life partner in existence. Unanimous decision 💗🥰.",
  // Cycle 2
  "Reminder: your to-do list is NOT the boss of My Sweetudi ❤️. You are allowed to take a cozy break right now, boss orders 💋.",
  "Somewhere right now I’m probably thinking about my sweet sweet Honey 😍 and smiling like an idiot for no reason at all 💗.",
  "Plot twist: you opened this looking for a laugh, and I’m just using it as an excuse to tell My Beautiful I love her ❤️❤️🥹.",
  "If missing you burned calories, My Sweet Heart would have made me an Olympic athlete by now 😂💗👸.",
  // Cycle 3
  "Your overthinking brain has been sent to timeout in a tiny corner with zero Wi-Fi. Only love allowed in here, My lovely Honeyy ❤️🥰.",
  "Even a pigeon outside knows My Sweetudi 💗 is doing better than she thinks she is today 🕊️😍.",
  "Special announcement: My Queen 👸 is legally entitled to extra cuddles, extra patience, and extra kisses 💋💋 whenever I’m back ❤️.",
  "The universe just whispered to me that My sweet Honeyy deserves her favourite snack today. Don’t argue with the universe 🥹💗.",
];

export interface Flower {
  id: string;
  name: string;
  emoji: string;
  meaning: string;
}

export const flowers: Flower[] = [
  { id: "lavender", name: "Lavender", emoji: "🪻", meaning: "For calm, My Sweetudi 💗 — may your mind settle softly knowing I’m right here with you." },
  { id: "sunflower", name: "Sunflower", emoji: "🌻", meaning: "For My Queen 👸❤️ — because you bring so much warmth and light into my whole life." },
  { id: "daisy", name: "Daisy", emoji: "🌼", meaning: "For simple, genuine joy, My lovely Honeyy 😍 — the kind I never knew before you." },
  { id: "tulip", name: "Tulip", emoji: "🌷", meaning: "For deep love, My Sweet Heart 🥹 — loyal, steady, and blooming even on quiet days." },
  { id: "blossom", name: "Blossom", emoji: "🌸", meaning: "For your sweet soul, My Beautiful 💗 — soft, gentle, and stronger than anything." },
  { id: "hibiscus", name: "Hibiscus", emoji: "🌺", meaning: "For passion and kisses 💋❤️ — for the girl who owns my whole heart." },
  { id: "rose", name: "Rose", emoji: "🌹", meaning: "For My sweet sweet Honey ❤️❤️ — because you’re the rarest, loveliest girl in this generation." },
  { id: "lotus", name: "Lotus", emoji: "🪷", meaning: "For your understanding heart 🥹💗 — staying pure and steady even through tough moments." },
];

export interface HugMessageSet {
  short: string;
  medium: string;
  long: string;
}

export const hugMessageSets: HugMessageSet[] = [
  {
    short: "A quick tight squeeze for My lovely Honeyy ❤️! Even offline, my arms are never far from you 💋.",
    medium: "Mmm, that felt warm, My Sweetudi 💗. Drop your shoulders — I’m holding you right here in heart 🥹❤️.",
    long: "That was a real, never-letting-go hug for My Queen 👸❤️. Stay wrapped in that warmth — I’m right beside you always 🥰💗.",
  },
  {
    short: "A sweet little pocket hug for My Beautiful 😍! Come back for a longer one anytime 💗.",
    medium: "Resting your head right on my shoulder for a minute, My Sweet Heart 🥹❤️. Feel safe and held.",
    long: "That’s the longest, warmest hug just for My sweet sweet Honey ❤️❤️💋. You’re never alone while you have my heart 🥰.",
  },
  {
    short: "Quick squeeze delivered straight to My Queen 👸❤️! Keep smiling for me 💗.",
    medium: "Sending all my warmth straight through the screen to My lovely Honeyy 🥹😍. Breathe out slow.",
    long: "Holding My Sweetudi tight for as long as you need ❤️💗. Through every fight, every quiet hour, I’m right here with you 🥰.",
  },
  {
    short: "One sweet hug for My Sweet Heart ❤️💋! Just a little reminder I adore you.",
    medium: "Close your eyes and feel both my arms around you, My Beautiful 😍💗. Everything feels softer together.",
    long: "A forever-kind-of-warm hug for My lovely Honeyy 🥹❤️❤️. My heart doesn’t go offline when my phone does 👸💗.",
  },
];

export const hugMessages: HugMessageSet = hugMessageSets[0];

export const smileReasons: string[] = [
  // Cycle 0
  "My lovely Honeyy ❤️❤️, even when I’m offline right now, you are still the best part of my life.",
  "Someone (me 😍) genuinely smiles every time your name pops into his head, My Sweetudi 💗.",
  "You proved that true, loyal love still exists in this generation — and you’re My Queen 👸🥹❤️.",
  "Clean blankets, warm tea, and a thousand kisses 💋 waiting for My Sweet Heart 🥰.",
  // Cycle 1
  "You made my life feel special in ways nothing else ever could, My Beautiful 😍💗.",
  "Even on days we’re apart or busy, what we have doesn’t fade for a second, My sweet Honeyy ❤️❤️.",
  "You’ve made it through every hard day so far with such a sweet, loyal heart, My Sweetudi 🥹❤️.",
  "Your favourite song and a cozy evening are waiting for you, My Queen 👸💗.",
  // Cycle 2
  "Somewhere right now, I’m thankful beyond words for having you as my partner, My Sweet Heart ❤️🥰.",
  "Your laugh and your sweet eyes are literally my favourite comfort in the world, My lovely Honeyy 😍.",
  "No matter how loud today gets, My Beautiful 💗, you have a whole heart completely devoted to you ❤️.",
  "There’s probably a really yummy snack and a big hug in your near future, My Sweetudi 💋🥹.",
  // Cycle 3
  "You’re the girl who stayed and understood everything — and I will never stop adoring you for it, My Queen 👸❤️.",
  "Sunsets still happen every day, and my love for My sweet sweet Honey grows right alongside them 💗🥰.",
  "Even through the screen while I’m unavailable, you are deeply cherished right this second, My Sweet Heart 🥹❤️.",
  "You probably made someone’s whole day brighter just by being you — especially mine, My Beautiful 😍💋.",
];

export const wishReplies: string[] = [
  "Kept safely in my heart and on this device, My lovely Honeyy ❤️🥹. May tomorrow bring every gentle thing you wished for 💗.",
  "What a sweet wish, My Sweetudi 😍. Even when I’m offline, I’m quietly wishing for your happiness right beside you ❤️.",
  "Saved for My Queen 👸💗. Whatever tomorrow holds, I hope it wraps you in warmth and smiles 🥰.",
  "Held safely for My Sweet Heart ❤️💋. Good things love finding genuine, loyal souls like yours 🥹.",
];

function cycleSlice<T>(items: T[], cycle: number, size: number): T[] {
  const batches = Math.max(1, Math.floor(items.length / size));
  const idx = ((cycle % batches) + batches) % batches;
  return items.slice(idx * size, (idx + 1) * size);
}

export function getSurprisesForCycle(cycle: number) {
  const activeFlowers = cycleSlice(flowers, cycle, 4);
  const hugSet = hugMessageSets[((cycle % hugMessageSets.length) + hugMessageSets.length) % hugMessageSets.length];
  const wishReply = wishReplies[((cycle % wishReplies.length) + wishReplies.length) % wishReplies.length];
  return {
    compliments: cycleSlice(compliments, cycle, 5),
    cuteQuestions: cycleSlice(cuteQuestions, cycle, 4),
    challenges: cycleSlice(challenges, cycle, 3),
    funnyMessages: cycleSlice(funnyMessages, cycle, 4),
    flowers: activeFlowers,
    allFlowers: flowers,
    hugMessages: hugSet,
    smileReasons: cycleSlice(smileReasons, cycle, 4),
    wishReplies: [wishReply, ...wishReplies.filter((r) => r !== wishReply)],
  };
}
