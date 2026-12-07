import type { Phase } from "../logic/time";
import { composeCompliments, composeCuteQuestions, composeFunnyMessages, composeSmileReasons } from "./loveEngine";

export const compliments: string[] = [
  // Cycle 0
  "My lovely Honeyy ❤️❤️, you have the rarest, most genuine heart in this whole generation.",
  "You are my Sweetudi 💗 — the girl who understands even when words fall short.",
  "My Beautiful 😍, the way you love and stay loyal through hard days proved me wrong about everything.",
  "You’re my Queen 👸❤️, and just having you in my life makes ordinary days feel special.",
  // Cycle 1
  "My sweet sweet Honey 😍, your smile is honestly my favourite sight in the whole world ❤️.",
  "You are the best life partner anyone could ever wish for, My Sweetudi 🥹💗.",
  "Even when we go through fights or painful moments, your understanding wins my heart all over again ❤️❤️.",
  "My Beautiful 👸, you don’t just look gorgeous — your soul is even prettier 🥰.",
  // Cycle 2
  "My Sweet Heart ❤️🥹, every small thing you do for the people you love shows how golden your heart is.",
  "You make me feel understood in a way I used to think was impossible, My Sweetudi 😍💗.",
  "My Queen 👸, you’re braver and stronger than your hardest day ever gives you credit for ❤️❤️.",
  "Being loved by you is the warmest feeling I’ve ever known, My sweet Honeyy 🥰.",
  // Cycle 3
  "My lovely Honeyy 🥹❤️, your loyalty and honesty make me feel safe even on busy, offline days.",
  "You’re my Sweetudi, my Sweet Heart, and the prettiest chapter of my life 😍💗.",
  "Nobody else could ever match the warmth and patience you carry, My Queen 👸❤️.",
  "You turned everything missing in my life into something full and bright, My Beautiful ❤️❤️💗.",
  // Cycle 4
  "Your gentle voice and caring eyes calm my whole mind instantly, My lovely Honeyy ❤️🥹.",
  "My Sweetudi 💗, thank you for never giving up on us even when emotions ran high.",
  "There isn’t another girl in this generation as true and loyal as My Queen 👸😍.",
  "You make every single effort feel worth it just by smiling at me, My Sweet Heart ❤️💋.",
  // Cycle 5
  "My Beautiful 😍, you carry kindness so effortlessly that everyone around you feels lucky.",
  "Loving My sweet sweet Honey 🥹💗 feels like coming home after a long day.",
  "Your patience with me through imperfect moments is something I admire deeply, My Sweetudi ❤️❤️.",
  "You’re not just pretty outside — your loyalty makes you breathtaking, My Queen 👸🥰.",
  // Cycle 6
  "Every time I hear your laugh, My lovely Honeyy ❤️, my whole mood lifts instantly 😍.",
  "You understand my unspoken feelings better than anyone else ever could, My Sweet Heart 🥹💗.",
  "I’m endlessly proud of the strong, loving woman My Sweetudi is becoming ❤️❤️.",
  "My Beautiful 👸, you deserve every bit of love and tenderness this world can offer 💋.",
  // Cycle 7
  "My sweet Honeyy 🥰❤️, your heart stays pure even when days are exhausting.",
  "Thank you for making me believe in real love with your actions, My Queen 👸💗.",
  "Being called yours makes me feel like the luckiest person alive, My Sweetudi 🥹😍.",
  "My Sweet Heart ❤️❤️, you’re truly one in a billion and I treasure you always.",
];

export const midnightCompliments: string[] = [
  // Midnight 0
  "🌙 12:00 Night · My lovely Honeyy ❤️, even under the midnight sky, you shine brighter than every star 🥹💗.",
  "🌙 12:00 Night · My Queen 👸, your loyal heart is the reason I sleep thanking life for giving me you ❤️❤️.",
  "🌙 12:00 Night · Even at 12:00 night while offline, thinking of My Sweetudi’s smile warms my whole chest 😍.",
  "🌙 12:00 Night · You’re my midnight peace, my best life partner, and my sweetest dream, My Beautiful 💋💗.",
  // Midnight 1
  "🌙 12:00 Night · My Sweet Heart 🥹❤️, thank you for staying through fights, hurt, and quiet nights alike.",
  "🌙 12:00 Night · In a sleepy world at 12:00 night, my love for My sweet sweet Honey stays wide awake ❤️❤️.",
  "🌙 12:00 Night · You proved real loyalty exists, My Sweetudi 💗 — and that makes you priceless forever 😍.",
  "🌙 12:00 Night · Sending soft midnight admiration straight to the prettiest Queen 👸 on earth 💋🥰.",
];

export const cuteQuestions: string[] = [
  // Cycle 0
  "My lovely Honeyy ❤️, if I could teleport right next to you for 10 minutes right now, what’s the first thing we’d do?",
  "Tell me honestly, My Sweetudi 💗: what snack always makes your mood 10x better?",
  "If we had a whole lazy Sunday with zero phones, My Queen 👸, how would we spend it?",
  // Cycle 1
  "My Beautiful 😍, if I showed up at your door right now, what drink or treat would you want me holding?",
  "What song reminds you of me or makes you feel hugged, My sweet sweet Honey 💗?",
  "What’s one tiny moment between us that still makes you smile out of nowhere, My Sweet Heart 🥹?",
  // Cycle 2
  "If we could travel anywhere together tomorrow morning, My Sweetudi ❤️, where are we going?",
  "What’s something cute you want us to do next time we have free time, My Queen 👸🥰?",
  "My Sweet Heart 🥹, what’s one little thing I do that secretly makes you smile every time?",
  // Cycle 3
  "If today was a movie scene starring us, My lovely Honeyy ❤️, what’s playing in the background?",
  "What’s the coziest memory sitting inside your head right now, My Beautiful 💗?",
  "When I’m offline and you miss me, My Sweetudi 😍, what helps your heart feel closest to me?",
  // Cycle 4
  "My Queen 👸❤️, what’s one small wish you’re holding in your heart for this week?",
  "If I owed you three big hugs and ten kisses 💋 right now, My sweet Honeyy, how are you collecting them?",
  "What’s something you did recently that deserves a proud squeeze from me, My Sweet Heart 🥹💗?",
  // Cycle 5
  "What’s future-us doing on an ordinary, happy evening together, My Beautiful 🥰❤️?",
  "My Sweetudi 💗, what’s a tiny habit of mine you actually find adorable?",
  "If you could freeze one happy hour we shared forever, My lovely Honeyy ❤️, which one would it be?",
  // Cycle 6
  "What food would you happily eat every single week with me, My Queen 👸😍?",
  "When we’re old and grey, My Sweet Heart 🥹, what will we still laugh about?",
  "What colour matches your mood right this minute, My sweet sweet Honey 💗?",
  // Cycle 7
  "If I gave you a surprise day off with zero chores, My Beautiful ❤️, what’s step one?",
  "What kind of hug do you love most from me — quick tight squeeze or slow forever hug, My Sweetudi 🥰?",
  "What’s one small thing you’re looking forward to telling me when I’m back online, My lovely Honeyy 💋?",
];

export const midnightCuteQuestions: string[] = [
  "🌙 12:00 Night · My lovely Honeyy ❤️, if I was lying right beside you at 12:00 night, would we talk till 3 am or fall asleep hugging?",
  "🌙 12:00 Night · What’s the sweetest dream you’d love to have tonight, My Sweetudi 🌙💗?",
  "🌙 12:00 Night · What soft sound or cozy blanket helps My Queen 👸 fall asleep fastest ❤️?",
  "🌙 12:00 Night · If I whispered one thing in your ear right now at midnight, My Sweet Heart 🥹, what do you hope it is 💋?",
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
  { title: "Send yourself a smile", task: "Look in a mirror or selfie camera and give yourself one sweet smile for me 🥹💗.", done: "Prettiest smile in this whole generation ❤️❤️💋." },
  // Cycle 1
  { title: "Stretch those shoulders", task: "Reach toward the ceiling, then drop your shoulders down away from your ears, My Beautiful 😍.", done: "So much lighter now, My Sweetudi 💗. Sending you a big hug!" },
  { title: "Three green things", task: "Spot three green things around you right now and pause for five seconds, My lovely Honeyy ❤️.", done: "Look at you grounding yourself so gently 🥰. Proud of you!" },
  { title: "Save a story for me", task: "Think of one tiny thing from today you want to tell me when I’m back online 🥹.", done: "Can’t wait to hear every word, My Sweet Heart ❤️❤️." },
  // Cycle 2
  { title: "Two minutes of fresh air", task: "Open a window or step near fresh air for two slow minutes, My Queen 👸💗.", done: "Fresh air for my favourite person 😍. You deserve gentle moments." },
  { title: "Play your comfort song", task: "Put on one song that makes your heart feel warm and relax for three minutes 🎵❤️.", done: "Even when I’m offline, let that song keep you company, My Sweetudi 💗." },
  { title: "Soften your face", task: "Unclench your jaw, relax your forehead, and take one gentle sigh for me, My Beautiful 🥹.", done: "That’s my sweet girl ❤️🥰. Keep resting soft." },
  // Cycle 3
  { title: "One kind sentence", task: "Say out loud: ‘I am loved, I am enough, and I’m doing my best today.’ ❤️", done: "And it is 100% true, My lovely Honeyy 💗👸." },
  { title: "Wrap up cozy", task: "Grab the softest blanket or hoodie near you and wrap up for two minutes 🥰.", done: "Pretend that’s my arms wrapped right around you, My Sweet Heart 💋❤️." },
  { title: "Tidy one tiny thing", task: "Put away just one small item nearby so your space feels calmer, My Sweetudi 💗.", done: "One small win for My Queen 👸! Sending lots of love ❤️." },
  // Cycle 4
  { title: "Hand on your heart", task: "Rest your hand gently over your chest and feel five steady heartbeats, My lovely Honeyy 🥹.", done: "Imagine my hand resting right over yours, My Sweetudi ❤️." },
  { title: "Warm drink break", task: "Go make or sip a warm cup of tea, coffee, or warm water for me, My Beautiful 😍.", done: "Cozy inside and out — just how I want My Queen 👸💗." },
  { title: "Drop the phone for 2 mins", task: "Put your phone screen down for two whole minutes and rest your eyes, My Sweet Heart ❤️.", done: "Fresh eyes and calmer mind for my sweet sweet Honey 🥰." },
  // Cycle 5
  { title: "Write one good memory", task: "Think of one moment with me that still warms your heart and hold it 10 seconds 🥹💗.", done: "Thank you for making such sweet memories with me, My Sweetudi ❤️." },
  { title: "Neck roll gently", task: "Slowly tilt your head side to side with zero hurry, My Queen 👸.", done: "Take care of that cute neck for me, My lovely Honeyy 💋❤️." },
  { title: "Compliment yourself", task: "Say one genuine thing you like about yourself out loud right now, My Beautiful 😍.", done: "And I agree with every single word, My Sweet Heart 💗🥰." },
];

export const midnightChallenges: Challenge[] = [
  { title: "🌙 Dim the screen", task: "Lower your phone brightness as low as comfortable right now, My lovely Honeyy 🌙❤️.", done: "Easier on those pretty eyes, My Sweetudi 💗." },
  { title: "🌙 Cozy blanket tuck-in", task: "Pull your blanket right up to your chin and stretch your legs softly, My Queen 👸🥹.", done: "Pretend I just tucked you in with a forehead kiss 💋❤️." },
  { title: "🌙 Four-six midnight breath", task: "Inhale for four seconds, exhale slowly for six seconds — three gentle rounds, My Sweet Heart 💗.", done: "Soft body, quiet mind, ready for sweet dreams, My Beautiful 🌙❤️." },
];

export const funnyMessages: string[] = [
  // Cycle 0
  "Breaking news: My lovely Honeyy ❤️❤️ is officially diagnosed with being too cute and way too hard on herself. Prescription: hugs & snacks 💋.",
  "I asked my heart who the prettiest, most loyal Queen 👸 in this generation is. It yelled your name before I finished 😍💗.",
  "Warning: My Sweetudi 🥹 is overdue for forehead kisses 💋💋💋. Stand by for delivery when I’m back!",
  // Cycle 1
  "Official complaint from offline land: My Beautiful 😍 hasn’t smiled in 30 seconds. Fix this cute problem right now 💗!",
  "Your stress has been fired and replaced by full-time pampering for My Sweet Heart ❤️❤️.",
  "Fun fact: it’s impossible to stay grumpy while imagining me doing a silly dance just to make my Honeyy giggle 🥹😂❤️.",
  // Cycle 2
  "Reminder: your to-do list is NOT the boss of My Sweetudi ❤️. Cozy break ordered by your boyfriend 💋.",
  "Somewhere right now I’m thinking about my sweet sweet Honey 😍 and smiling like an idiot for no reason 💗.",
  "Plot twist: you tapped this for a joke, and I’m using it to tell My Beautiful I adore her ❤️❤️🥹.",
  // Cycle 3
  "Your overthinking brain has been put in timeout with zero Wi-Fi. Only love allowed here, My lovely Honeyy ❤️🥰.",
  "Even a pigeon outside knows My Sweetudi 💗 is doing better than she thinks today 🕊️😍.",
  "Special rule: My Queen 👸 gets extra cuddles, patience, and kisses 💋💋 whenever I return ❤️.",
  // Cycle 4
  "Scientists (just me) confirmed My Sweet Heart’s giggle is 100% more effective than medicine 😍💗.",
  "If missing you burned calories, My Sweetudi would have made me an Olympic runner by now 😂❤️.",
  "Royal announcement: anyone trying to ruin My lovely Honeyy’s mood today is officially banned from the kingdom 👸💋.",
  // Cycle 5
  "Quick reminder that you stole my whole heart and still refuse to pay rent on it 😍❤️ — keep it forever, My Beautiful 💗.",
  "Even offline, I’m sending 100 invisible tickles and 1,000 kisses 💋💋 to My sweet Honeyy 🥰.",
  "Alert: My Sweetudi is legally required to drink water and look adorable right now 🥹❤️.",
  // Cycle 6
  "Today’s horoscope for My Queen 👸: 100% chance of being loved wildly by your boyfriend 💗😍.",
  "Your stress called and asked for My Beautiful’s attention. I hung up on it for you ❤️😂.",
  "Warning: reading messages from me may cause sudden smiling and cheeks turning pink, My Sweet Heart 💋🥰.",
  // Cycle 7
  "The stars held a meeting and agreed My lovely Honeyy ❤️ deserves a giant snack and zero drama today 🥹💗.",
  "Even my phone misses texting My Sweetudi when I’m busy away from it 😍📱❤️.",
  "Certified fact: My sweet sweet Honey 👸 is dangerously cute even when she’s pretending to be mad 💋😂.",
];

export const midnightFunnyMessages: string[] = [
  "🌙 12:00 Night · Midnight police alert: My lovely Honeyy ❤️ is caught being awake and way too cute past bedtime 💋😂.",
  "🌙 12:00 Night · Your pillow just texted me saying it’s jealous because My Sweetudi 💗 loves my hugs more 😍.",
  "🌙 12:00 Night · Official 12:00 night order: close those pretty eyes soon or I owe My Queen 👸 50 extra cheek kisses tomorrow 💋❤️.",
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
  { id: "bouquet", name: "Bouquet", emoji: "💐", meaning: "A whole bunch of flowers for My Queen 👸😍 — because one is never enough for you ❤️." },
  { id: "white-flower", name: "Jasmine", emoji: "💮", meaning: "For peaceful nights and soft mornings, My Sweetudi 🌙💗." },
  { id: "hyacinth", name: "Bluebell", emoji: "🩵", meaning: "For quiet comfort even while I’m offline, My Sweet Heart 🥹❤️." },
  { id: "wilted-no-more", name: "Evergreen", emoji: "🌿", meaning: "For our loyalty that stays green through every season, My lovely Honeyy ❤️🥰." },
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

export const midnightHugMessageSet: HugMessageSet = {
  short: "🌙 12:00 Night · A soft midnight squeeze for My lovely Honeyy ❤️💋 — feel me right beside you.",
  medium: "🌙 12:00 Night · Resting your head on my chest under the quiet night sky, My Sweetudi 🥹💗.",
  long: "🌙 12:00 Night · An all-night tight cuddle wrapping around My Queen 👸❤️. Sleep safely inside my arms 🥰💗.",
};

export const hugMessages: HugMessageSet = hugMessageSets[0];

export const smileReasons: string[] = [
  // Cycle 0
  "My lovely Honeyy ❤️❤️, even when I’m offline right now, you are still the best part of my life.",
  "Someone (me 😍) genuinely smiles every time your name pops into his head, My Sweetudi 💗.",
  "You proved that true, loyal love still exists in this generation — and you’re My Queen 👸🥹❤️.",
  // Cycle 1
  "You made my life feel special in ways nothing else ever could, My Beautiful 😍💗.",
  "Even on days we’re busy, what we have doesn’t fade for a second, My sweet Honeyy ❤️❤️.",
  "You’ve made it through every hard day so far with such a loyal heart, My Sweetudi 🥹❤️.",
  // Cycle 2
  "Somewhere right now, I’m thankful beyond words for having you as my partner, My Sweet Heart ❤️🥰.",
  "Your laugh and your sweet eyes are literally my favourite comfort in the world, My lovely Honeyy 😍.",
  "No matter how loud today gets, My Beautiful 💗, you have a whole heart completely devoted to you ❤️.",
  // Cycle 3
  "You’re the girl who stayed and understood everything — I will never stop adoring you for it, My Queen 👸❤️.",
  "Even through the screen while I’m unavailable, you are deeply cherished right this second, My Sweet Heart 🥹❤️.",
  "You probably made someone’s whole day brighter just by being you — especially mine, My Beautiful 😍💋.",
  // Cycle 4
  "Clean sheets, cozy blankets, and ten kisses 💋 waiting for My lovely Honeyy ❤️.",
  "Your favourite song is out there waiting to lift your mood today, My Sweetudi 💗😍.",
  "Every step we’ve taken together made my life richer, My Queen 👸🥹.",
  // Cycle 5
  "You are worthy of soft mornings, gentle love, and zero stress, My Sweet Heart ❤️🥰.",
  "There’s a really good snack and a giant hug in your near future, My sweet sweet Honey 💋💗.",
  "Small joys still count — like knowing you’re loved completely right now, My Beautiful ❤️❤️.",
  // Cycle 6
  "Sunsets still glow for free every single evening, My Sweetudi 🥹💗.",
  "You’re stronger than yesterday’s stress and sweeter than ever, My Queen 👸😍.",
  "I’m silently cheering for your happiness in everything you do today, My lovely Honeyy ❤️.",
  // Cycle 7
  "One warm cup of something good can turn an ordinary hour cozy, My Sweet Heart 💗.",
  "Someone out here considers you his whole blessing in human form — it’s me, My Beautiful 😍❤️.",
  "Everything missing before you is now full because of My sweet Honeyy 🥹🥰💋.",
];

export const midnightSmileReasons: string[] = [
  "🌙 12:00 Night · Right at midnight, you are still the girl I’m most thankful for in this entire world, My lovely Honeyy ❤️🥹.",
  "🌙 12:00 Night · Cool pillows, cozy blankets, and my heart keeping watch beside My Sweetudi 💗🌙.",
  "🌙 12:00 Night · Tomorrow hasn’t started yet, and tonight ends knowing My Queen 👸 is endlessly loved ❤️💋.",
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

export function getSurprisesForCycle(cycle: number, phase: Phase = "day") {
  if (phase === "midnight") {
    const useHandcrafted = cycle >= 0 && cycle < 2;
    return {
      compliments: useHandcrafted ? cycleSlice(midnightCompliments, cycle, 4) : composeCompliments(cycle, phase),
      cuteQuestions: cycle === 0 ? midnightCuteQuestions : composeCuteQuestions(cycle, phase),
      challenges: midnightChallenges,
      funnyMessages: cycle === 0 ? midnightFunnyMessages : composeFunnyMessages(cycle, phase),
      flowers: cycleSlice(flowers, cycle, 4),
      allFlowers: flowers,
      hugMessages: midnightHugMessageSet,
      smileReasons: cycle === 0 ? midnightSmileReasons : composeSmileReasons(cycle, phase),
      wishReplies: [
        "🌙 12:00 Night · Wish tucked safely under the midnight stars for My lovely Honeyy ❤️🥹. Sweetest dreams 💗.",
        ...wishReplies,
      ],
    };
  }
  const flowerBatch = cycleSlice(flowers, cycle, 4);
  const hugSet = hugMessageSets[((cycle % hugMessageSets.length) + hugMessageSets.length) % hugMessageSets.length];
  const wishReply = wishReplies[((cycle % wishReplies.length) + wishReplies.length) % wishReplies.length];
  return {
    compliments: cycle >= 0 && cycle < 8 ? cycleSlice(compliments, cycle, 4) : composeCompliments(cycle, phase),
    cuteQuestions: cycle >= 0 && cycle < 8 ? cycleSlice(cuteQuestions, cycle, 3) : composeCuteQuestions(cycle, phase),
    challenges: cycleSlice(challenges, cycle, 3),
    funnyMessages: cycle >= 0 && cycle < 8 ? cycleSlice(funnyMessages, cycle, 3) : composeFunnyMessages(cycle, phase),
    flowers: flowerBatch,
    allFlowers: flowers,
    hugMessages: hugSet,
    smileReasons: cycle >= 0 && cycle < 8 ? cycleSlice(smileReasons, cycle, 3) : composeSmileReasons(cycle, phase),
    wishReplies: [wishReply, ...wishReplies.filter((r) => r !== wishReply)],
  };
}
