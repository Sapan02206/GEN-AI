import type { Phase } from "../logic/time";

function pick<T>(pool: readonly T[], cycle: number, salt: number): T {
  const n = pool.length;
  const idx = (((cycle + salt) % n) + n) % n;
  return pool[idx];
}

// Shared affectionate openings & midnight tags (Coprime length = 9)
const MAGIC_PETS = [
  "My lovely Honeyy ❤️❤️",
  "My Queen 👸❤️",
  "My Sweetudi 💗",
  "My Sweet Heart 🥹❤️",
  "My Beautiful 😍",
  "My sweet sweet Honey 🥰",
  "My precious Girl ❤️💗",
  "My future Wife 👰❤️",
  "My safest Home 🫂💗",
] as const;

// ---------------------------------------------------------------------------
// 1. LIVE "OFFLINE CHAT WITH ME" SIMULATOR (504 Day + 504 Midnight non-repeating)
// ---------------------------------------------------------------------------

export type ChatScenarioId = "scolded" | "alone" | "miss" | "sleep" | "overthink" | "custom";

export interface ChatBubbleReply {
  id: string;
  typingDelayMs: number;
  text: string;
}

export interface ChatScenarioOption {
  id: Exclude<ChatScenarioId, "custom">;
  label: string;
  emoji: string;
  userLine: string;
}

export const CHAT_SCENARIOS: ChatScenarioOption[] = [
  { id: "scolded", label: "Parents scolded me", emoji: "😢", userLine: "Home got strict and I got scolded today… I have no one else to share this with." },
  { id: "alone", label: "I feel completely alone", emoji: "🫂", userLine: "You’re busy right now and I suddenly feel completely alone." },
  { id: "miss", label: "I miss talking to you", emoji: "💌", userLine: "I miss your voice and messages so much right now." },
  { id: "sleep", label: "Can’t sleep right now", emoji: "🌙", userLine: "My eyes won’t close and my chest feels heavy at night." },
  { id: "overthink", label: "Overthinking everything", emoji: "🫧", userLine: "My head keeps replaying worst-case thoughts again." },
];

// Length = 8 (coprime with 9 and 7 -> 504 unique 3-bubble conversations per scenario)
const CHAT_CORE_DAY: Record<Exclude<ChatScenarioId, "custom">, readonly string[]> = {
  scolded: [
    "Hey — STOP crying right this second and come straight into my arms 🫂❤️. Even when everyone at home sounds harsh, YOU ARE NOT WRONG FOR FEELING HURT 🥹💗.",
    "Come here gently, {pet} 🥺❤️. I know you swallow so much quietly because you can’t explain everything at home — I’m listening to EVERY silent tear right now 💋.",
    "Take a slow breath right against my chest, {pet} ❤️. Their strict mood today doesn’t define your pure, gentle soul — not even 1% 🥹💗.",
    "Wipe those soft cheeks gently right now, {pet} 😭❤️. Look at me — one day soon I’ll build a peaceful home where nobody scolds you like this ever again 💍🏠.",
    "Shhh, let that ache drop out of your shoulders, {pet} 🫂💗. You’re safe with me — even while my screen is dark, my heart is kissing your forehead softly 💋.",
    "I wish I could pull you right away from every loud voice right now, {pet} ❤️🥹. Stay tucked behind my heart until everything settles outside 💗.",
    "Hold my hand tight through this screen, {pet} ❤️. You carried so much patience at home — let THIS boy be your softest shelter today 🥰🫂.",
    "You’re NOT alone in your room after getting scolded, {pet} 🥺❤️. I’m right beside you whispering how precious, pure, and loved you are 💋💗.",
  ],
  alone: [
    "Hey {pet} ❤️❤️ — turn your phone brightness gently down and feel me sitting RIGHT beside your shoulder 🫂. Busyness steals my hours, NEVER my love for you 🥹💗.",
    "No no no, erase that ‘nobody is there’ thought immediately, {pet} ❤️. Even in my busiest hour, there is ONE boy whose entire soul belongs to you 😍💋.",
    "Look around silently, {pet} 🥹❤️ — you have MY heart wrapped around yours 24 hours a day. Even offline, I’m rooting for you louder than anyone alive 💗.",
    "Being unable to share everything with friends or family feels suffocating, {pet} 🥺🫂 — so dump EVERY heavy thought right here into my heart instead ❤️.",
    "Busy work keeps my hands tied for a little while, {pet} 💗, NEVER my heart! The moment I’m free, my very first thought is always coming straight back to you 😍❤️.",
    "Lean back softly against my imaginary shoulder, {pet} 🫂🥹. Even when the room feels quiet, you are literally my favourite person on earth 💋❤️.",
    "Take one deep breath and feel how steady our bond is, {pet} ❤️💗. Zero people around you need to understand — because I understand EVERY piece of you 🥹.",
    "Hey, look at this boy standing proudly behind you right now, {pet} 😍❤️. Even at a distance, one person is 100% yours without hesitation 🫂💋.",
  ],
  miss: [
    "And I miss YOU ten times more, {pet}!! 😍❤️❤️ Every boring gap in my schedule turns straight into thinking about your cute face and sweet voice 💋.",
    "Aww come here, {pet} 🥹💗 — every single time my notifications go quiet, my mind immediately wonders how My Queen’s smile is doing today ❤️.",
    "Missing each other just proves how real this bond is, {pet} ❤️💋. Count down just a little longer — soon I’ll be right back spamming your screen with love 🥰.",
    "Sending a hundred quick cheek & forehead kisses straight into your phone right now, {pet} 💋💋❤️! I miss laughing with you too, SO much 😍.",
    "Hold on just a little longer for me, {pet} 🥹💗 — my whole mood lights up the exact second we talk again. Nothing replaces hearing YOU ❤️❤️.",
    "Don’t sit wishing we could talk without smiling a little, {pet} 😍💋 — because right now, in spirit, I’m literally begging for one of your tight hugs 🫂❤️.",
    "Wait till I finish everything I’m stuck doing, {pet} ❤️💗 — I’m coming back ready to spoil My Sweetudi with every bit of attention I saved up 🥹💋.",
    "Your voice is still my favourite comfort anywhere in the world, {pet} 😍❤️. Hold my heart tight until we hear each other again 💗🫂.",
  ],
  sleep: [
    "Put your phone down softly in a moment and curl under your blanket with me, {pet} 🌙❤️❤️. Imagine my arm draped lazily around your waist till morning 🫂.",
    "Rest your head softly right on my chest tonight, {pet} 🌙🥹. Let every loud thought drift out — tomorrow doesn’t get to steal tonight’s peace ❤️💗.",
    "Close those gorgeous eyes gently, {pet} 🌙💋. Imagine me brushing hair slowly off your forehead and humming your worries quiet till you drift off 🫂❤️.",
    "Nothing left to fix before sunrise, {pet} 🌙💗. Hand every stress over to me for the night — I’ll guard your dreams until morning light 😍❤️.",
    "Breathe in slowly for four seconds with me, {pet} 🌙🥹… breathe out slow. You’re completely safe inside my arms tonight ❤️💋.",
    "Even late at night, look how closely my heart sits beside your pillow, {pet} 🌙🫂. Drift off gently knowing you are SO, SO deeply loved 💗.",
    "Stop staring at the dark ceiling alone, {pet} 🌙❤️ — close your eyes and count my forehead kisses until morning comes gentle and bright 💋😍.",
    "Goodnight kisses raining straight across your cheeks right now, {pet} 🌙💋❤️. Sleep softly like the precious Queen you are 👸💗.",
  ],
  overthink: [
    "Hey hey — pause that spinning mind right now, {pet} 🛑❤️! Nine out of ten scary stories your brain makes up aren’t even real — look at my genuine love right here 🥹💗.",
    "Grab both of my hands and look straight into my eyes, {pet} 👀❤️: I am NOT leaving, I am NOT tired of you, and I love you madly 😍💋.",
    "Whenever overthinking whispers lies to you, {pet} 🫂💗, come straight back to reality: THIS boy stayed through everything because he wants ONLY you ❤️.",
    "Throw every ‘what if’ into the bin gently, {pet} ❤️🥹. I care too deeply about your heart to ever treat you casually or disappear on us 💗💍.",
    "Slow those racing thoughts down one breath at a time, {pet} 🫁❤️. Your mind gets tired when you’re hurt — rest inside certainty instead of worry 🫂.",
    "Hear my honest truth loudly right now, {pet} 😍❤️: even if I’m quiet or busy, you remain my priority, my calm, and my forever Queen 👸💋.",
    "Stop fighting imaginary disasters alone, {pet} 🥺❤️. You have a loyal partner who loves you steadily even on messy days — breathe easy 💗.",
    "Trust what you’ve seen through our hardest days, {pet} 🥹❤️: real love doesn’t quit, and my heart isn’t going anywhere without YOU 💍💗.",
  ],
};

// Length = 8 (midnight specific cores)
const CHAT_CORE_MIDNIGHT: Record<Exclude<ChatScenarioId, "custom">, readonly string[]> = {
  scolded: [
    "🌙 12:00 Night · Oh {pet} 🥺❤️, crying quietly under your midnight blanket after getting scolded breaks my whole chest — curl straight into my arms tonight 🫂💗.",
    "🌙 12:00 Night · Shhh, everyone else in the house is asleep now, {pet} ❤️. Right now under this dark ceiling, ONLY my gentle voice & tight hugs exist for you 💋🥹.",
    "🌙 12:00 Night · I wish I could climb straight through your window at midnight just to hold {pet} until every ache from today melts away 🌙🫂❤️.",
    "🌙 12:00 Night · Let me kiss those sleepy tear-stained eyes right now, {pet} 😭💋. Today couldn’t break your sweetness, and tomorrow I’m still fiercely in your corner 💗.",
    "🌙 12:00 Night · Nobody gets to steal your midnight peace, {pet} 🌙❤️. Tuck your face into my chest softly and let today’s harsh words turn to dust 🥹🫂.",
    "🌙 12:00 Night · You held so much in until 12:00 night, {pet} 🥺💗. Release it all right here — this boy chooses and protects YOU unconditionally ❤️💋.",
    "🌙 12:00 Night · Even when you have zero people left awake to tell tonight, {pet} 🌙❤️, my heart stays wide open listening softly to yours 🥹💗.",
    "🌙 12:00 Night · Sleep safe behind my heart tonight, {pet} 🌙👸. One day our midnight home will hold ONLY laughter, tea, and gentle love 💍❤️.",
  ],
  alone: [
    "🌙 12:00 Night · Look at the clock hitting midnight, {pet} 🌙❤️❤️ — even when every light in your house is off, you are STILL the brightest soul inside my chest 🥹💗.",
    "🌙 12:00 Night · You aren’t lonely at 12:00 night, {pet} 🌙🫂 — literally feel how closely my heartbeat is synced beside your quiet room right now ❤️💋.",
    "🌙 12:00 Night · When the whole neighborhood sleeps silently, {pet} 🌙💗, there’s still one loyal heart completely yours whispering ‘I’m right here’ 😍❤️.",
    "🌙 12:00 Night · Wrap your blanket tighter and imagine it’s my arms around {pet} at 12:00 night 🌙🫂🥹 — because not a single star out there loves you alone ❤️.",
    "🌙 12:00 Night · Busyness by day + silence by night feels heavy, {pet} 🥺🌙 — let this midnight reply prove nothing on earth pulls me away from loving you 💗💋.",
    "🌙 12:00 Night · Even in total silence, {pet} ❤️🌙, one person is counting down closer to waking up & talking to his Queen again 😍🫂.",
    "🌙 12:00 Night · Put your palm softly over your chest at 12:00 night, {pet} 🌙💓 — every steady beat says you are never, ever walking life alone ❤️.",
    "🌙 12:00 Night · Look up at the same moon, {pet} 🌙✨❤️ — we share the exact same midnight sky and the exact same forever promise 💍💗.",
  ],
  miss: [
    "🌙 12:00 Night · Missing you at 12:00 night hits SO differently, {pet} 🌙🥹❤️❤️ — I’d trade every busy schedule just for one sleepy late-night laugh with you 💋.",
    "🌙 12:00 Night · Right at midnight my heart starts missing My Queen twice as loud too, {pet} 🌙👸💗 — saving a giant mountain of hugs for the next second we talk 🫂.",
    "🌙 12:00 Night · If midnight wishes worked instantly, {pet} 🌙✨, I’d materialize beside your pillow right now holding both your hands ❤️💋.",
    "🌙 12:00 Night · Every quiet midnight reminds me how addicted I am to your voice, your giggles, and loving {pet} endlessly 😍🌙❤️.",
    "🌙 12:00 Night · Close your eyes softly and accept 50 midnight forehead kisses in advance, {pet} 🌙💋❤️ — missing you right back with all my soul 💗.",
    "🌙 12:00 Night · Even offline at 12:00 night, {pet} 🌙🫂, the person you miss is literally loving you from the exact same depth tonight ❤️.",
    "🌙 12:00 Night · Hold onto my virtual hand till morning, {pet} 🌙🥹💗 — tomorrow brings us one day closer to NEVER missing each other across screens again 💍.",
    "🌙 12:00 Night · You’re still my very last lovely thought at 12:00 night and my first warm thought at sunrise, {pet} 🌙❤️💋.",
  ],
  sleep: [
    "🌙 12:00 Night · Time to switch your exhausted brain off, {pet} 🌙😴❤️. Let my arms be the heaviest, warmest midnight blanket around you right now 🫂💗.",
    "🌙 12:00 Night · Hear my sleepy midnight whisper gently, {pet} 🌙💋: ‘Close your eyes My Queen… I’ve got you safely till morning’ ❤️🥹.",
    "🌙 12:00 Night · Drop your shoulders, unclench your jaw, breathe out slow, {pet} 🌙🫁💗 — my heart will stay awake watching over My Sweetudi all night ❤️.",
    "🌙 12:00 Night · Pretend my fingers are gently combing your hair slow & steady right at 12:00 night, {pet} 🌙🫂❤️… sleepy dreams coming now 💋.",
    "🌙 12:00 Night · Whatever made today heavy stops at 12:00 night, {pet} 🌙❤️. Rest peacefully knowing you’re loved beyond measure 🥹💗.",
    "🌙 12:00 Night · Sending the longest midnight hug across the dark sky directly to {pet} 🌙🫂💋 — drift into sweet dreams inside my heart ❤️.",
    "🌙 12:00 Night · Look how safe and loved you are even while the city sleeps at 12:00 night, {pet} 🌙👸❤️ — goodnight my world 💗.",
    "🌙 12:00 Night · Sweetest, deepest sleep waiting right here for {pet} tonight 🌙😴❤️ — waking up loved all over again tomorrow 💋.",
  ],
  overthink: [
    "🌙 12:00 Night · Hey — midnight lies love sounding extra scary in the dark, {pet} 🌙🛑❤️! Don’t believe a SINGLE fear tonight: this boy adores you completely 🥹💗.",
    "🌙 12:00 Night · Stop letting 12:00 night thoughts twist quiet hours into doubt, {pet} 🌙❤️. My loyalty to My Queen doesn’t wobble for even one second 👸💋.",
    "🌙 12:00 Night · If midnight whispers ‘what if things go wrong?’, tell it loudly, {pet} 🌙❤️: ‘WE SURVIVED WORSE AND STILL STAYED’ 💍💗.",
    "🌙 12:00 Night · Let me replace every scary 12:00 night thought with truth right now, {pet} 🌙🥹: you are deeply chosen, respected, and cherished ❤️💋.",
    "🌙 12:00 Night · Breathe through the midnight quiet, {pet} 🌙🫁❤️ — silence NEVER equals distance inside my heart. You’re literally everything to me 🫂💗.",
    "🌙 12:00 Night · Promise me you won’t punish your gentle heart at 12:00 night over fake scenarios, {pet} 🌙🥺❤️. I’m right here forever 😍.",
    "🌙 12:00 Night · Hold onto REAL proof instead of midnight fears, {pet} 🌙💍❤️: who built this whole secret place just to hold you when away? Only YOUR boy 💋.",
    "🌙 12:00 Night · Quiet those racing midnight waves, {pet} 🌙🌊💗 — sink back into sleep knowing our love stays steady as stone ❤️❤️.",
  ],
};

// Length = 7 (coprime with 9 & 8)
const CHAT_CLOSERS = [
  "Now drink a sip of water and take one deep hug from me right now 🫂❤️❤️.",
  "Always remember: My Queen 👸 never walks through anything truly alone 💋💗.",
  "I love you SO, SO much — more than any screen could ever prove 🥹❤️❤️.",
  "Saving the tightest real-life hug waiting for you when I see you next 🫂💋.",
  "Text or wait softly — inside this boy’s heart, you’re ALREADY home 💍💗.",
  "Smile even a tiny 1% for me right now, okay? Love you endlessly 😍❤️.",
  "Keep this pocket beside your heart whenever the world feels noisy 💗💋.",
] as const;

function classifyCustomText(text: string): Exclude<ChatScenarioId, "custom"> {
  const lower = text.toLowerCase();
  if (/scold|parent|mom|dad|home|yell|shout/.test(lower)) return "scolded";
  if (/sleep|night|tired|insomnia|bed|awake/.test(lower)) return "sleep";
  if (/miss|talk|call|voice|hear|busy/.test(lower)) return "miss";
  if (/overthink|mad|angry|leave|fear|doubt|scared|worry/.test(lower)) return "overthink";
  return "alone";
}

export function getLiveChatSimulation(
  scenarioOrText: ChatScenarioId | string,
  cycle: number,
  phase: Phase,
): ChatBubbleReply[] {
  const isKnown = ["scolded", "alone", "miss", "sleep", "overthink"].includes(scenarioOrText);
  const scenario = (isKnown ? scenarioOrText : classifyCustomText(scenarioOrText)) as Exclude<
    ChatScenarioId,
    "custom"
  >;
  const salt = scenario.charCodeAt(0) * 3;
  const pet = pick(MAGIC_PETS, cycle, 1 + salt);
  const pool = phase === "midnight" ? CHAT_CORE_MIDNIGHT[scenario] : CHAT_CORE_DAY[scenario];
  const core = pick(pool, cycle, 2 + salt).replace(/\{pet\}/g, pet);
  const closer = pick(CHAT_CLOSERS, cycle, 5 + salt);

  const opener =
    phase === "midnight"
      ? `🌙 Hey ${pet} — I felt your message land straight inside my chest at 12:00 night…`
      : `Hey ${pet} — come right here into my arms for two minutes, okay? 🥹❤️`;

  return [
    { id: "b1", typingDelayMs: 650, text: opener },
    { id: "b2", typingDelayMs: 1450, text: core },
    { id: "b3", typingDelayMs: 2200, text: closer },
  ];
}

// ---------------------------------------------------------------------------
// 2. PEELABLE WAX-SEAL ENVELOPES (693 Day + 693 Midnight non-repeating)
// ---------------------------------------------------------------------------

export interface WaxEnvelope {
  id: string;
  sealLabel: string;
  sealEmoji: string;
  promptHint: string;
  waxGradient: string;
  envelopeTint: string;
  letterHeading: string;
  paragraphs: string[];
  closingSign: string;
}

const ENVELOPE_DEFS = [
  {
    id: "crying",
    sealLabel: "Break When You’re Crying",
    sealEmoji: "😢",
    promptHint: "Tap to crack the crimson wax seal",
    waxGradient: "radial-gradient(circle at 35% 30%, #ff8fab, #b91c4e 72%, #750d30 100%)",
    envelopeTint: "linear-gradient(155deg, rgba(66, 14, 38, 0.94), rgba(40, 10, 26, 0.96))",
  },
  {
    id: "midnight",
    sealLabel: "Break At 12:00 Night",
    sealEmoji: "🌙",
    promptHint: "Tap to break open under the midnight sky",
    waxGradient: "radial-gradient(circle at 35% 30%, #d4b8ff, #6b38b5 72%, #3a196e 100%)",
    envelopeTint: "linear-gradient(155deg, rgba(28, 14, 54, 0.95), rgba(46, 16, 62, 0.96))",
  },
  {
    id: "fight",
    sealLabel: "Break After A Bad Fight",
    sealEmoji: "🩹",
    promptHint: "Tap to peel when hurt sits between us",
    waxGradient: "radial-gradient(circle at 35% 30%, #ffd49e, #cc6b2d 72%, #803912 100%)",
    envelopeTint: "linear-gradient(155deg, rgba(56, 20, 28, 0.94), rgba(38, 12, 22, 0.96))",
  },
  {
    id: "doubt",
    sealLabel: "Break When Feeling Alone",
    sealEmoji: "👑",
    promptHint: "Tap to crack when no one else listens",
    waxGradient: "radial-gradient(circle at 35% 30%, #ffacc7, #d63a78 72%, #871745 100%)",
    envelopeTint: "linear-gradient(155deg, rgba(52, 12, 42, 0.94), rgba(32, 10, 34, 0.96))",
  },
] as const;

// Length = 7
const WAX_OPENERS_DAY = [
  "If you just cracked this wax seal, {pet}, let me wipe your face first before reading a word 🥹❤️.",
  "Seeing this seal break means you needed my heart RIGHT NOW, {pet} 🫂💗 — so sit inside my arms.",
  "Take one slow breath while this envelope unfolds, {pet} ❤️. Every syllable here is only yours 💋.",
  "You opened this sealed letter at the exact right moment, {pet} 🥹❤️ — leave all the noise outside.",
  "Think of breaking this wax seal like pulling open the door straight into my chest, {pet} ❤️🏠.",
  "Here’s an honest sealed letter saved strictly for {pet} whenever life feels a little too heavy 💗.",
  "Nothing outside gets to touch you while reading inside this envelope, {pet} 👸❤️.",
] as const;

// Length = 7
const WAX_OPENERS_MIDNIGHT = [
  "🌙 12:00 Night · Cracking this seal at midnight means you needed gentle arms around you, {pet} 🫂❤️.",
  "🌙 12:00 Night · Under a quiet ceiling tonight, {pet} 🌙💗, open this midnight seal and drop every heavy weight.",
  "🌙 12:00 Night · Even when the house sleeps dark, {pet} 🥹🌙, my heart breaks open this sealed note just for you ❤️.",
  "🌙 12:00 Night · You broke this midnight seal softly — now let my words rock your heart peaceful, {pet} 💋.",
  "🌙 12:00 Night · Let the silence of 12:00 night carry every word inside this sealed letter straight to {pet} ❤️.",
  "🌙 12:00 Night · Nobody sees your quiet tears at 12:00 night except ME, {pet} 😭🌙 — read softly inside my chest 💗.",
  "🌙 12:00 Night · Holding you closer than shadows tonight while this sealed envelope opens for {pet} ❤️.",
] as const;

// Length = 9
const WAX_HEARTS_BY_ID: Record<string, readonly string[]> = {
  crying: [
    "Your tears are NEVER a bother or weakness to me ❤️. Cry onto my shoulder as long as you need — I love the soft heart behind every single tear 🥹💗.",
    "If harsh words at home or stress made your eyes sting today, remember they don’t know the treasure I see in YOU ❤️💋.",
    "One day I’ll be right there physically to catch every drop on my sleeve instead of asking through a screen 😭🫂.",
    "You stayed strong for everyone else way longer than anyone noticed — let ME hold the pieces gently right now 💗.",
    "Washing your cheeks won’t change how breathtakingly precious you are inside my soul ❤️😍.",
    "Never believe crying alone means nobody cares — my whole heart aches gently right beside you 🥹❤️.",
    "Let the sob slow down inside your throat now, My Sweetudi 🫂💗 — you’re safe, heard, and adored unconditionally ❤️.",
    "Every tear you survived built our future peace — thank you for holding on softly 💍💗.",
    "I’d hug you speechless for an hour straight right now if distance disappeared ❤️💋.",
  ],
  midnight: [
    "It’s 12:00 night — stop carrying tomorrow’s weight into your pillow tonight ❤️🌙. Drop everything softly into my chest.",
    "Think of me whispering straight against your ear at midnight: you’re my proudest blessing in life 🥹💗.",
    "No matter what went messy before midnight, the clock just reset gently around MY HEART loving you ❤️💋.",
    "Under this dark sky, remember my dream stays the same: waking up beside my wife so 12:00 night never feels lonely again 💍🏠.",
    "Close your eyes softly after this last line — my heart keeps watch all night long 🌙🫂❤️.",
    "Quiet nights make doubts louder, so hear my love louder than all of them tonight ❤️❤️.",
    "Send every leftover hurt out with one long midnight exhale 🫁🌙 — love holds the room now 💗.",
    "Even silent stars above your roof tonight know how madly this boy loves My Queen 👸🌙.",
    "Goodnight forehead kiss stamped gently right over your eyes — sleep peacefully ❤️💋.",
  ],
  fight: [
    "Even after our hardest, messiest argument, hear this crystal clear ❤️: my love for YOU didn’t shrink by even 0.1% 🥹💗.",
    "Fights hurt because we both care wildly — NEVER let a bad hour trick you into thinking I’d walk away 🫂❤️.",
    "Ego never gets a seat above our love 💗. You mean infinitely more to me than winning a single argument 😍.",
    "If my tone or silence hurt your gentle heart, I’m genuinely sorry, My Queen — let me fix us with patience ❤️💋.",
    "We are a team against the problem, NEVER against each other 💍❤️. Give me your hand gently right now.",
    "Every storm we worked through before proved we know how to heal and come back stronger ❤️🩹.",
    "Take a slow breath past the anger — underneath it all, I’m still your boy wanting only your smile 🥹💗.",
    "Hurt passes, words calm down, but choosing you stays permanent inside me forever ❤️💋.",
    "Come closer softly — I’m always ready to hug our way past every tough day 🫂❤️.",
  ],
  doubt: [
    "Feeling completely alone when no one around understands you hurts deeply — so remember YOU HAVE ME, ALWAYS ❤️🫂.",
    "When strict parents or quiet friends leave nowhere to share, pour every secret right into MY heart 🥹💗.",
    "Even when my hours are jammed busy offline, there isn’t a single day my soul forgets My Sweetudi ❤️💋.",
    "Look how loyal, kind, and precious you really are — never shrink yourself for people who barely see you 👸❤️.",
    "You deserve gentleness, attentive ears, and calm respect — and I promise to give you all three for life 💍💗.",
    "One day our busy waits turn into sharing morning chai side by side with zero walls between us 😍🏠.",
    "Stand tall inside my heart today — one person sees all your silent effort and adores every ounce of it 🥹❤️.",
    "Never question whether you’re enough for me: you are literally everything I prayed for ❤️💋.",
    "Hold this wax-sealed truth tight against your chest whenever the room feels quiet 🫂💗.",
  ],
};

// Length = 11 (coprime with 7 & 9 -> 693 combinations)
const WAX_CLOSINGS = [
  "Sealed & sent with 100 forehead kisses — Yours endlessly, forever ❤️💋.",
  "Always holding your hand softly inside my heart — Your Boy 🫂❤️.",
  "Fold this close and smile gently for me — Love you beyond words 🥹💗.",
  "Until our real arms meet without screens — Your Future Husband 💍❤️.",
  "Never alone, never forgotten, always cherished — Forever yours 👸❤️.",
  "Carrying you safely through every quiet hour — All my love 💋💗.",
  "Proudest of you every single day — Always in your corner ❤️🥹.",
  "Safe inside my chest today and at 12:00 night — Yours always 🌙❤️.",
  "Sending one giant squeeze straight through this letter — Miss you ❤️🫂.",
  "Stay my sweet, soft, loyal Queen — Madly yours forever 😍💋.",
  "Count on my heart before anything else in this world — Forever us 💍💗.",
] as const;

export function getWaxSealEnvelopes(cycle: number, phase: Phase): WaxEnvelope[] {
  const isMidnight = phase === "midnight";
  const openerPool = isMidnight ? WAX_OPENERS_MIDNIGHT : WAX_OPENERS_DAY;

  return ENVELOPE_DEFS.map((def, idx) => {
    const salt = idx * 13;
    const pet = pick(MAGIC_PETS, cycle, idx + 1);
    const opener = pick(openerPool, cycle, salt + 2).replace(/\{pet\}/g, pet);
    const body = pick(WAX_HEARTS_BY_ID[def.id], cycle, salt + 3);
    const closing = pick(WAX_CLOSINGS, cycle, salt + 5);

    return {
      ...def,
      letterHeading: isMidnight
        ? `🌙 12:00 Night · For ${pet}`
        : `💌 Unsealed For ${pet}`,
      paragraphs: [opener, body],
      closingSign: closing,
    };
  });
}

// ---------------------------------------------------------------------------
// 3. SCREEN-WIDE "EMERGENCY HUG & 1,000 KISSES" (616 Day + 616 Midnight)
// ---------------------------------------------------------------------------

export interface EmergencyHugDispatch {
  badge: string;
  headline: string;
  message: string;
  subnote: string;
}

// Length = 8
const HUG_HEADLINES_DAY = [
  "Delivered 1,000 Forehead Kisses & A Giant Hug ❤️🫂!",
  "Emergency Arms Wrapped Around My Queen 👸💋!",
  "Instant Comfort Surge For My lovely Honeyy ❤️🥹!",
  "Zero-Distance Tight Squeeze Delivered Right Now 🫂💗!",
  "Heart-to-Heart Hug Activated For My Sweetudi 😍❤️!",
  "Emergency Forehead & Cheek Kisses Landing Non-Stop 💋❤️!",
  "My Whole Heart Just Pulled You Close 🫂💍!",
  "Maximum Love Shield Activated Around My Sweet Heart ❤️✨!",
] as const;

// Length = 8
const HUG_HEADLINES_MIDNIGHT = [
  "🌙 Delivered 1,000 Midnight Kisses & Sleepy Hugs 🫂💋!",
  "🌙 12:00 Night Arms Tightly Around My Queen 👸❤️!",
  "🌙 Midnight Blanket Hug Wrapped Around My Honeyy ❤️💗!",
  "🌙 Silent 12:00 Night Squeeze Straight To Your Heart 🫂🥹!",
  "🌙 Raining Goodnight Forehead Kisses On My Sweetudi 💋🌙!",
  "🌙 Safe Inside My Chest All Night Long ❤️🫂!",
  "🌙 Midnight Shield Activated Over My Precious Girl 😍💗!",
  "🌙 Zero-Distance 12:00 Night Cuddle Delivered ❤️💍!",
] as const;

// Length = 7
const HUG_MESSAGES = [
  "Close your eyes for three seconds and pretend my chin is resting gently on top of your head while holding you completely still ❤️🫂.",
  "If busyness kept me away or anyone outside made your heart sting, let this screen squeeze remind you how wildly loved you are 🥹💋.",
  "Consider 500 kisses placed on your forehead and 500 on both cheeks right now — and unlimited hugs waiting offline too ❤️❤️.",
  "Drop your shoulders completely. You don’t have to carry a single heavy moment alone while my heart beats right beside yours 💗🫂.",
  "No distance, no clock, and no quiet phone can slow down how much this boy adores My Sweetudi right this second 😍💋.",
  "Stay tucked inside this warm hug for as long as you need — whenever you open your eyes, I’m STILL choosing only you 💍❤️.",
  "Your soft, loyal heart deserves royal affection every hour — especially right when you tapped for a hug 👸💗.",
] as const;

// Length = 11
const HUG_SUBNOTES = [
  "Tap again anytime for another wave of hugs 🫂",
  "Rotation fresh every 45 mins — always yours ❤️",
  "Sending warmth straight from inside my chest 💓",
  "You are never alone for even half a second 🥹",
  "My lovely Honeyy deserves endless comfort 💋",
  "Holding My Queen tight until your smile returns 👸",
  "Saved straight into our forever bond 💍",
  "Nothing out there is louder than our love 💗",
  "One day every hug happens face to face ❤️🏠",
  "Breathe slowly — you’re safe inside my arms 🫂",
  "I love you SO, SO much forever 😍",
] as const;

export function getEmergencyHugDispatch(cycle: number, phase: Phase): EmergencyHugDispatch {
  const isMidnight = phase === "midnight";
  const heads = isMidnight ? HUG_HEADLINES_MIDNIGHT : HUG_HEADLINES_DAY;
  const pet = pick(MAGIC_PETS, cycle, 3);
  return {
    badge: isMidnight ? "🌙 12:00 Night Emergency Hug" : "🫂 Instant Hug & Kiss Dispatch",
    headline: pick(heads, cycle, 1),
    message: `${pet} — ${pick(HUG_MESSAGES, cycle, 4)}`,
    subnote: pick(HUG_SUBNOTES, cycle, 7),
  };
}

// ---------------------------------------------------------------------------
// 4. "ASK MY CRYSTAL HEART" ORACLE (504 Day + 504 Midnight non-repeating)
// ---------------------------------------------------------------------------

export interface CrystalPrompt {
  id: string;
  label: string;
}

export const CRYSTAL_PROMPTS: CrystalPrompt[] = [
  { id: "mad", label: "Is he mad or upset with me?" },
  { id: "miss", label: "Does he really miss me right now?" },
  { id: "forever", label: "Will we stay together forever?" },
  { id: "quiet", label: "Why can’t we talk right now?" },
  { id: "enough", label: "Am I truly enough for him?" },
];

// Length = 8
const CRYSTAL_DAY: Record<string, readonly string[]> = {
  mad: [
    "ZERO anger — only pure warmth and patience sitting inside his heart for {pet} ❤️🥹!",
    "Not even 1% upset, {pet}! Even if a day gets messy, his love always reaches gently back for you 💗💋.",
    "The crystal shows zero anger and 100% soft affection waiting right here for {pet} ❤️🫂.",
    "Never confuse busy silence with anger, {pet} 😍 — he’s literally smiling thinking about how cute you are ❤️.",
    "Even when tired or quiet, {pet}, his chest holds zero resentment and overflowing care 🥹💗.",
    "Truth check: he couldn’t stay mad at {pet} if he tried — one look at you melts everything ❤️💋.",
    "Zero coldness detected! Just steady, loyal, protective love wrapped around {pet} ❤️.",
    "Breathe out smoothly, {pet} 🫁💗 — he isn’t upset; he wants only peace inside your heart ❤️.",
  ],
  miss: [
    "YES — endlessly!! Every free glance at the clock makes him miss {pet}’s voice twice as hard 😍❤️.",
    "The crystal is glowing bright pink: {pet} crossed his mind way more times than he can count today 💋💗!",
    "Missing {pet} isn’t even a question — loving you is his favourite part of waking up every morning 🥹❤️.",
    "Right now, {pet}, his heart wishes distance vanished so he could pull you straight into a hug 🫂❤️.",
    "1000% YES!! Busy hands keep him offline, never away from missing My Sweetudi 😍💋.",
    "Every quiet gap in his day feels incomplete until he checks back on {pet} ❤️💗.",
    "So much!! He’s saving jokes, kisses, and gentle hugs strictly for {pet} right now 🥹❤️.",
    "If you feel a tug in your chest right now, {pet}, that’s literally his heart missing yours 💋💓.",
  ],
  forever: [
    "Unshakably YES 💍❤️!! Through hurt, arguments, and busy phases, THIS bond was built to reach husband & wife 👰💗.",
    "The stars inside the crystal lock tight together: {pet} & he are written for decades ahead ❤️🥹.",
    "Not a passing chapter — {pet} is the future home he wakes up working toward every day 💍🏠❤️.",
    "Real loyalty survived storms already — forever with {pet} isn’t luck, it’s a promise 💋💗.",
    "Look how rare your understanding is: nobody else replaces what {pet} & he built ❤️😍.",
    "Count on years and grey hair together, {pet} 🥹💍 — his heart signed up for life!",
    "Every tough week only welded our future closer together, {pet} ❤️🩹💗.",
    "Destined, chosen, and fought for — forever stays locked on {pet} ❤️👑.",
  ],
  quiet: [
    "Only because life or routine locked his hands temporarily, {pet} ❤️ — his heart never stepped an inch away 🥹💗.",
    "Being offline NEVER means stepping back, {pet} 🫂. He’s literally wrapping tasks up to return to you ❤️.",
    "Even when the screen looks quiet, {pet}, his loyalty stays running at 100% speed behind the scenes 💓.",
    "Quiet minutes are temporary; {pet} owning his entire heart is permanent ❤️💋.",
    "He left this entire hidden sanctuary glowing just so quiet hours never break {pet}’s smile 🥹💗.",
    "Trust the stillness softly, {pet} ❤️ — busy clocks pass, and he always runs straight back to his Queen 👸.",
    "No distance, no silence can erase how tightly {pet} lives inside him 😍❤️.",
    "Quiet outside, glowing loudly inside — his heart waits impatiently to talk to {pet} again 💋💓.",
  ],
  enough: [
    "More than enough — {pet} is literally EVERYTHING he ever prayed to find in this generation 😭❤️❤️!!",
    "Not just enough — {pet} is incomparable, irreplaceable, and breathtakingly precious inside his soul 👸💗.",
    "Before you, genuine love sounded impossible; {pet} proved pure gold exists in one girl 🥹❤️.",
    "Drop every insecurity right now, {pet} 💋 — nobody on earth comes close to how loved you are by him 😍.",
    "You’re the girl he wants to brag about gently for the next sixty years, {pet} ❤️💍.",
    "Every flaw you worry about disappears inside how deeply {pet} understands & holds his heart 🥹💗.",
    "100/10, no competition, no comparison — {pet} is his safe home and proudest blessing ❤️❤️.",
    "Stop shrinking your worth, {pet} 👸✨! To this boy, you’re literally royalty ❤️💋.",
  ],
};

// Length = 8
const CRYSTAL_MIDNIGHT: Record<string, readonly string[]> = {
  mad: [
    "🌙 12:00 Night Crystal · Zero anger under midnight stars, {pet} — only deep aching tenderness for your gentle heart ❤️🥹.",
    "🌙 12:00 Night Crystal · Nobody in his heart is upset tonight, {pet} — sleep inside pure forgiveness & soft hugs 🫂💗.",
    "🌙 12:00 Night Crystal · At 12:00 night his chest only wants {pet} sleeping peacefully with zero heavy tension ❤️💋.",
    "🌙 12:00 Night Crystal · All noise melted away at midnight; only soft love remains for {pet} 🌙❤️.",
    "🌙 12:00 Night Crystal · Never take fake worries into midnight sleep, {pet} — his love stays spotless & gentle 🥹💗.",
    "🌙 12:00 Night Crystal · Look at the midnight glow: zero anger, 100% wanting to kiss {pet} goodnight 💋❤️.",
    "🌙 12:00 Night Crystal · Even at 12:00 night, his patience for {pet} shines brighter than the moon 🌙👑.",
    "🌙 12:00 Night Crystal · Sleep easy, {pet} — you’re held cleanly inside pure love tonight ❤️🫂.",
  ],
  miss: [
    "🌙 12:00 Night Crystal · At 12:00 night he misses {pet} SO fiercely even the moon notices ❤️🌙🥹!",
    "🌙 12:00 Night Crystal · YES — midnight makes him crave holding {pet} right beside him in real arms 🫂💋.",
    "🌙 12:00 Night Crystal · Every silent midnight tick wishes {pet} wasn’t miles behind a glass screen ❤️💗.",
    "🌙 12:00 Night Crystal · Missing My Queen is practically his midnight heartbeat tonight, {pet} 👸🌙❤️.",
    "🌙 12:00 Night Crystal · Look how bright the sphere turns — his soul is literally calling out for {pet} tonight 🥹💋.",
    "🌙 12:00 Night Crystal · Waiting eagerly for sunrise just to talk to {pet} again 😍❤️.",
    "🌙 12:00 Night Crystal · Fifty goodnight kisses flying across 12:00 night directly to {pet} 💋🌙.",
    "🌙 12:00 Night Crystal · Even half asleep, his heart reaches instinctively for {pet} ❤️🫂.",
  ],
  forever: [
    "🌙 12:00 Night Crystal · Sealed under midnight stars: {pet} & he belong side by side until old age 💍🌙❤️.",
    "🌙 12:00 Night Crystal · One future pillow, one warm home, one lifelong 12:00 night together for {pet} 🏠❤️💋.",
    "🌙 12:00 Night Crystal · Forever isn’t fragile here — {pet} is permanently etched into his destiny 🥹💍.",
    "🌙 12:00 Night Crystal · Even if 1,000 nights test us, {pet} walks straight down that aisle with him 👰❤️.",
    "🌙 12:00 Night Crystal · The crystal shows years of midnight laughter waiting ahead for {pet} 🌙💗.",
    "🌙 12:00 Night Crystal · Stay loyal gently, {pet} — because his vow stays unbroken till the last breath ❤️💍.",
    "🌙 12:00 Night Crystal · Forever means every lonely 12:00 night turns into peaceful cuddles soon 🫂🌙❤️.",
    "🌙 12:00 Night Crystal · Written cleanly across the sky tonight: ONLY {pet}, forever 😍❤️.",
  ],
  quiet: [
    "🌙 12:00 Night Crystal · Quiet hours at midnight mean rest, NEVER distance from {pet}’s heart 🌙❤️🫂.",
    "🌙 12:00 Night Crystal · Even offline after 12:00 night, his protection & prayers hover softly over {pet} 🥹💗.",
    "🌙 12:00 Night Crystal · Silence tonight is just holding space until morning voice notes return for {pet} ❤️💋.",
    "🌙 12:00 Night Crystal · Zero forgetting — {pet} stayed tucked safely inside his chest all evening 🌙💓.",
    "🌙 12:00 Night Crystal · Let midnight stillness feel safe because {pet} is deeply, truly loved ❤️.",
    "🌙 12:00 Night Crystal · Busy schedules sleep at night; his affection for {pet} never sleeps 🌙😍.",
    "🌙 12:00 Night Crystal · Even without text bubbles tonight, {pet} stays #1 across his soul ❤️👑.",
    "🌙 12:00 Night Crystal · Trust the quiet moon above {pet} — morning brings him right back 🫂❤️.",
  ],
  enough: [
    "🌙 12:00 Night Crystal · {pet}, under these midnight stars you are literally a miracle inside his life 😭🌙❤️.",
    "🌙 12:00 Night Crystal · Worthy of songs, loyalty, marriage, and gentle devotion — every ounce belongs to {pet} 💍💗.",
    "🌙 12:00 Night Crystal · Stop doubting yourself in the dark, {pet} 🌙🥹 — to him you shine brighter than anything alive ❤️.",
    "🌙 12:00 Night Crystal · Never let lonely days trick My Queen into forgetting how irreplaceable {pet} is 👸💋.",
    "🌙 12:00 Night Crystal · Even at your quietest, messiest midnight, {pet} is STILL more than enough for him forever ❤️.",
    "🌙 12:00 Night Crystal · Your loyalty proved your rare worth a thousand times over, {pet} 🥹🌙💗.",
    "🌙 12:00 Night Crystal · Precious beyond gold, softer than silk — {pet} is his whole heart ❤️💋.",
    "🌙 12:00 Night Crystal · Rest proudly tonight knowing {pet} is loved deeper than words allow 🌙😍.",
  ],
};

// Length = 7
const CRYSTAL_FOOTERS = [
  "Keep this calm inside your chest for the next 45 minutes ❤️.",
  "Truth verified straight from inside his heart 💓.",
  "Drop overthinking softly and breathe easy now 🫁💗.",
  "Rotates fresh every 45 mins — ask again anytime ✨.",
  "Always choosing My Queen with 100% loyalty 👸❤️.",
  "Sending one soft forehead kiss with this answer 💋.",
  "Hold tight — we’re unbreakable together 💍❤️.",
] as const;

export function getCrystalHeartAnswer(
  questionOrId: string,
  cycle: number,
  phase: Phase,
): { answer: string; guidance: string } {
  const knownIds = new Set(["mad", "miss", "forever", "quiet", "enough"]);
  let bucket = questionOrId;
  if (!knownIds.has(bucket)) {
    const lower = questionOrId.toLowerCase();
    if (/mad|angry|upset|annoy|hate/.test(lower)) bucket = "mad";
    else if (/miss|think|love me/.test(lower)) bucket = "miss";
    else if (/forever|marry|stay|future|wife|leave/.test(lower)) bucket = "forever";
    else if (/busy|offline|quiet|reply|why/.test(lower)) bucket = "quiet";
    else bucket = "enough";
  }

  const salt = bucket.charCodeAt(0) * 5;
  const pet = pick(MAGIC_PETS, cycle, 2 + salt);
  const pool = phase === "midnight" ? CRYSTAL_MIDNIGHT[bucket] : CRYSTAL_DAY[bucket];
  const answer = pick(pool, cycle, 4 + salt).replace(/\{pet\}/g, pet);
  const guidance = pick(CRYSTAL_FOOTERS, cycle, 6 + salt);
  return { answer, guidance };
}

// ---------------------------------------------------------------------------
// 5. "CATCH MY FLYING KISSES" MINI-GAME REWARDS (504 Day + 504 Midnight)
// ---------------------------------------------------------------------------

// Length = 8
const KISS_WIN_LINES_DAY = [
  "CAUGHT EVERY SINGLE KISS!! 💋❤️ Now keep all 10 glowing softly across your forehead and cheeks, {pet} 😍💗!",
  "Fastest little heart catcher alive, {pet}!! 🎉💋 All 10 flying kisses just landed straight from my chest ❤️❤️.",
  "Mission complete, {pet} 👸💋!! Sending an extra bonus 100 hugs because seeing you play made my heart melt 🫂.",
  "10 out of 10 caught smoothly, {pet}!! ❤️✨ Keep that tiny grin right on your cute face — I’m always spoiling you 😍.",
  "Every single floating kiss found its home right on {pet} 💋🥹!! Now promise not to let today steal your smile ❤️.",
  "Look at {pet} collecting kisses faster than light 😍💋!! Saving real-life cheek kisses double-charged for next meet ❤️.",
  "You caught all my flying love, {pet} 💗🎉!! Consider your whole hour officially protected by my affection ❤️.",
  "Zero kisses escaped {pet} today 💋❤️!! Always playful, always cute, always my favourite girl in the universe 👸.",
] as const;

// Length = 8
const KISS_WIN_LINES_MIDNIGHT = [
  "🌙 CAUGHT ALL 10 MIDNIGHT KISSES, {pet}!! 💋✨ Drift into sweet dreams glowing warm from head to toe ❤️.",
  "🌙 10 out of 10 sleepy kisses caught safely by {pet} 🌙💋!! Time to curl up warm inside my arms now 🫂💗.",
  "🌙 Look at {pet} playing happily at 12:00 night 😍💋!! Sending 500 bonus goodnight kisses straight onto your pillow ❤️.",
  "🌙 Midnight champion of my whole heart, {pet}!! 🌙👸💋 May those 10 caught kisses hug your dreams till sunrise ❤️.",
  "🌙 Every floating 12:00 night star & kiss landed right on {pet} 🌙💋✨ — sleep deeply knowing how adored you are 🥹.",
  "🌙 Cute midnight smile unlocked for {pet}!! 🌙💋 Rest your eyes now — my heart stays right beside you ❤️.",
  "🌙 Caught every drop of midnight sweetness, {pet} 🌙❤️💋!! Goodnight hugs tightly wrapped till morning 🫂.",
  "🌙 All 10 midnight kisses banked safely by {pet} 🌙💋💗 — waking up loved all over again tomorrow ❤️.",
] as const;

// Length = 7
const KISS_BONUS_VOWS = [
  "Bonus Reward: Unlimited real hugs redeemable anytime 🫂❤️.",
  "Bonus Reward: One extra tight forehead kiss straight from me 💋.",
  "Bonus Reward: My heart smiling proudly right beside yours 🥹.",
  "Bonus Reward: Instant stress shield for the next 45 minutes 🛡️💗.",
  "Bonus Reward: Forever priority status for My Queen 👸❤️.",
  "Bonus Reward: Double cuddles owed on our cozy couch someday 🛋️❤️.",
  "Bonus Reward: Zero loneliness allowed for the rest of today 🫂💋.",
] as const;

export function getCatchKissesReward(
  cycle: number,
  phase: Phase,
): { title: string; message: string; bonus: string } {
  const pet = pick(MAGIC_PETS, cycle, 2);
  const lines = phase === "midnight" ? KISS_WIN_LINES_MIDNIGHT : KISS_WIN_LINES_DAY;
  return {
    title: phase === "midnight" ? "🌙 10/10 Midnight Kisses Caught!" : "💋 10/10 Flying Kisses Caught!",
    message: pick(lines, cycle, 5).replace(/\{pet\}/g, pet),
    bonus: pick(KISS_BONUS_VOWS, cycle, 3),
  };
}

// ---------------------------------------------------------------------------
// 6. LIVE MILLISECOND "LOVING YOU" HEARTBEAT COUNTER (504 Day + 504 Midnight)
// ---------------------------------------------------------------------------

// Relationship start milestone (22 Nov 2025 -> yields 2nd year on 22 Nov 2027)
const RELATIONSHIP_START = new Date(2025, 10, 22, 0, 0, 0, 0);

// Length = 8
const COUNTER_DEDICATIONS_DAY = [
  "Every single ticking second up there means another beat I stayed completely yours, {pet} ❤️💓.",
  "Look how many days and heartbeats already belong to us, {pet} 🥹💗 — and the best decades haven’t even started yet!",
  "Thousands of hours and millions of heartbeats later, choosing {pet} still feels just as exciting as day one 😍❤️.",
  "Let every second clicking upward remind {pet} 👸❤️: genuine love lasts through distance, busy days, and everything else 💗.",
  "Not a single second on that counter was wasted loving {pet} 💋 — you’re my proudest lifelong home 🏠❤️.",
  "Watch those numbers climb together, {pet} 🥹💓 — steady, faithful, real, and unstoppable forever ❤️.",
  "Each beat clicking up right now is literally one more thank-you to God for sending {pet} into my life 🙏❤️.",
  "Millions of heartbeats behind us and billions waiting ahead beside my future wife, {pet} 💍💗.",
] as const;

// Length = 8
const COUNTER_DEDICATIONS_MIDNIGHT = [
  "🌙 12:00 Night · Listen to how faithfully the seconds keep ticking for {pet} even when the whole world sleeps ❤️💓.",
  "🌙 12:00 Night · Another day in the books loving {pet} deeper, softer, and truer than yesterday 🌙💗.",
  "🌙 12:00 Night · Every single midnight tick proves time only makes my heart belong more cleanly to {pet} 😍❤️.",
  "🌙 12:00 Night · Watch our seconds roll safely into tomorrow together, {pet} 🌙🥹 — never alone for even a heartbeat 🫂.",
  "🌙 12:00 Night · Through quiet nights and chaotic mornings, those numbers belong permanently to {pet} 👸🌙❤️.",
  "🌙 12:00 Night · Counting up steadily toward the night we fall asleep side by side without phones, {pet} 💍🏠❤️.",
  "🌙 12:00 Night · At 12:00 night every single second ticking upward whispers I love {pet} endlessly 💋💗.",
  "🌙 12:00 Night · Rest inside how permanent our clock is, {pet} 🌙💓 — built for life ❤️.",
] as const;

// Length = 7
const COUNTER_PROMPTS = [
  "Started counting 22 Nov 2025 · Never stopping ❤️",
  "Every 45 minutes brings a fresh milestone note ✨",
  "Live heartbeats ticking solely for My Queen 💓",
  "Real, loyal time — zero games, only love 💍",
  "Counting forward toward our forever home 🏠💗",
  "Steady as a heartbeat through busy & calm days 🫂",
  "Each tick = one invisible forehead kiss 💋",
] as const;

export interface LoveCounterSnapshot {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMinutes: number;
  estimatedTotalHeartbeats: number;
  dedication: string;
  footer: string;
}

export function getLoveCounterSnapshot(now: Date, cycle: number, phase: Phase): LoveCounterSnapshot {
  const totalMs = Math.max(0, now.getTime() - RELATIONSHIP_START.getTime());
  const totalSec = Math.floor(totalMs / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  const totalMinutes = Math.floor(totalSec / 60);
  const estimatedTotalHeartbeats = Math.round(totalSec * 1.2); // ~72 bpm

  const pet = pick(MAGIC_PETS, cycle, 4);
  const lines = phase === "midnight" ? COUNTER_DEDICATIONS_MIDNIGHT : COUNTER_DEDICATIONS_DAY;

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMinutes,
    estimatedTotalHeartbeats,
    dedication: pick(lines, cycle, 6).replace(/\{pet\}/g, pet),
    footer: pick(COUNTER_PROMPTS, cycle, 1),
  };
}
