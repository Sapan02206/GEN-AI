import type { Phase } from "../logic/time";

function pick<T>(pool: readonly T[], cycle: number, salt = 0): T {
  const n = pool.length;
  const idx = (((cycle + salt) % n) + n) % n;
  return pool[idx];
}

// Pairwise-coprime pools: lengths 5, 7, 8, 9, 11, 13 (500+ to 3,000+ non-repeating cycles)

// Length = 9
const PETS = [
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

// Length = 11
const REASSURE_CORES = [
  "Even while busy hours keep me away from my phone, my whole heart sits right beside you cheering for every breath ❤️.",
  "You never have to swallow heavy feelings silently — I listen to your heart even across offline distance 💗🥹.",
  "No scolding, no quiet room, and no dark hour can take away how fiercely this boy stands in your corner ❤️❤️.",
  "Through fights, tears, and lonely evenings alike, my love stays steady, gentle, and 100% yours 😍💋.",
  "Whenever you feel like nobody understands you at home, remember ONE person out here treasures every part of you 🫂💗.",
  "Busy hands can keep me from typing back quickly, never from loving My Queen with everything inside me ❤️.",
  "You stayed faithful and understanding through everything — and I’m staying right beside you through every season 🥹💗.",
  "Never doubt for a second that you’re heard, loved, protected, and deeply wanted right now 🥰❤️.",
  "Every quiet tear you cried quietly makes me want to love you ten times softer and hold you longer 💋🥹.",
  "You are stronger than any lonely silence — and my heart never leaves your side for one beat 💗😍.",
  "Even when the room around you feels empty, my soul is wrapped right around yours with zero distance ❤️❤️.",
] as const;

// Length = 7
const MIDNIGHT_TAGS = [
  "🌙 It’s past 12:00 night — my midnight love stays wide awake right beside your pillow ❤️❤️.",
  "🌙 Under this 12:00 midnight sky, let every heavy feeling lift off your chest softly 🥹💗.",
  "🌙 12:00 Night Special: nobody sleeps without knowing how endlessly My Queen is loved tonight 👸❤️.",
  "🌙 Midnight stars are listening right alongside me — rest softly in my thoughts till sunrise 💋🌙.",
  "🌙 Even if the whole house is asleep at 12:00 night, my heart stays awake holding yours 🫂❤️.",
  "🌙 Midnight quiet can feel sharp, so wrap yourself in my warmth right now, My Sweetudi 💗🥹.",
  "🌙 Past 12:00 midnight — sending forehead kisses straight through the dark to you ❤️💋.",
] as const;

// Length = 5
const CLOSINGS = [
  "Keep your chin up, smile softly, and feel how deeply loved you are ❤️💋.",
  "Take a slow breath — brighter, warmer moments are waiting right ahead for us 🥰💗.",
  "Sending you ten tight hugs and forehead kisses until we talk next ❤️🥹.",
  "Remember you’re my Queen and my favourite blessing today and always 👸❤️.",
  "Hold my hand inside your heart — we get through everything together ❤️🫂.",
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// 1. FLOATING SKY LANTERNS (wish -> warm reply)
// ─────────────────────────────────────────────────────────────────────────────
const LANTERN_CUES: { test: RegExp; notes: readonly string[] }[] = [
  {
    test: /(alone|lonely|parents|scold|home|share|no one|nobody)/i,
    notes: [
      "I caught your lantern right away, {pet} 🕯️❤️. Even if scoldings or quiet walls at home made you feel you can’t share with anyone while I’m busy, ONE heart here heard every word in silence. Stand tall — you’re NEVER truly alone 🫂💗.",
      "Reading your lantern breaks and melts my heart at once, {pet} 🥹. You had nobody to share with at home and my phone was quiet, yet my love stays wide open for every complaint and tear whenever I’m back ❤️❤️.",
      "Your lantern floated straight into my chest, {pet} ❤️🕯️. Don’t let strict words or lonely hours shrink your sparkle — I’m always in your corner cheering loudest for you 😍💋.",
    ],
  },
  {
    test: /(fight|angry|mad|upset|hurt|sorry|cry|tears)/i,
    notes: [
      "Holding your lantern with both hands, {pet} 🥹💗. Forget any anger or hurt for ten seconds and feel my tightest hug right now — no fight on earth is bigger than how much I love and value you ❤️❤️.",
      "I’m right here catching every tear in this lantern, {pet} ❤️🩹. I hate when anything hurts your sweet heart; come rest on my chest softly until peace returns between us 💋🫂.",
      "Thank you for letting that heavy feeling float out instead of locking it inside, {pet} ❤️. You deserve softness, patience, and warm forehead kisses — always 🥰💗.",
    ],
  },
  {
    test: /(miss|busy|talk|offline|wait|far|hug)/i,
    notes: [
      "That lantern came straight to me, {pet} 🏮❤️! Life keeps my hands busy sometimes, never my heart — I miss talking to you just as much and can’t wait to wrap you in hugs 😍💋.",
      "Every mile and quiet minute fades the second your lantern rises, {pet} 🥹💗. Count down gently — we’ll catch up on every story and laugh soon ❤️🫂.",
      "Even offline, my heart jumped catching your lantern, {pet} ❤️❤️. Sending a warm invisible hug straight through the sky right now 💋🥰.",
    ],
  },
  {
    test: /(sleep|night|tired|scared|worry|overthink|future|marry)/i,
    notes: [
      "Watched your lantern drift gently into the stars, {pet} 🌙❤️. Drop that tired worry now — tomorrow can wait outside your door while my love protects your rest tonight 🥹💗.",
      "Your lantern shines brightest in the dark sky, {pet} 🌙💋. Nothing ahead is bigger than us together — close your eyes safely wrapped inside my heart ❤️❤️.",
      "Soft midnight wishes heard loud and clear, {pet} 🌙🥹. Dream gently tonight knowing you’re the girl I want beside me for life 💍💗.",
    ],
  },
];

// Length = 8 (coprime with 9, 11, 7, 5)
const LANTERN_OPENERS = [
  "I watched your glowing lantern rise into the sky",
  "Your lantern drifted straight up to my heart",
  "Caught your warm wish gently between my hands",
  "Every spark from your lantern reached me right away",
  "Saw your quiet wish floating across the stars",
  "Held onto your glowing lantern before it even faded",
  "Looked up just in time to catch your lantern",
  "Your silent wish landed safely inside my chest",
] as const;

export function getSkyLanternReply(wishText: string, cycle: number, phase: Phase): string {
  const pet = pick(PETS, cycle, 0);
  const opener = pick(LANTERN_OPENERS, cycle, 1);
  const core = pick(REASSURE_CORES, cycle, 2);
  const closing = pick(CLOSINGS, cycle, 3);
  const mid = pick(MIDNIGHT_TAGS, cycle, 4);

  const matched = LANTERN_CUES.find((c) => c.test.test(wishText));
  if (matched) {
    const idx = (((cycle + wishText.length) % matched.notes.length) + matched.notes.length) % matched.notes.length;
    const base = matched.notes[idx].replace(/\{pet\}/g, pet);
    return phase === "midnight" ? `${base}\n\n${mid}` : `${base}\n\n${closing}`;
  }

  if (phase === "midnight") {
    return `${opener}, ${pet} 🏮🌙.\n\n${mid} ${core} ${closing}`;
  }
  return `${opener}, ${pet} 🏮❤️.\n\n${core} ${closing}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// 2. MOOD BRIDGE ("How is your heart right now?" - 5 paths, 3 steps each)
// ─────────────────────────────────────────────────────────────────────────────
export type MoodId = "missing" | "fight" | "lonely" | "overthinking" | "cant-sleep";

export interface MoodFlow {
  id: MoodId;
  label: string;
  emoji: string;
  headline: string;
  steps: { tag: string; text: string }[];
  actionLabel: string;
  actionRoute: "heart" | "letters" | "slow";
}

// Length = 8 openers per mood (coprime with 9, 11, 7, 5)
const MOOD_META: Record<
  MoodId,
  {
    label: string;
    emoji: string;
    headlines: readonly string[];
    step1s: readonly string[];
    step2s: readonly string[];
    actionLabel: string;
    actionRoute: "heart" | "letters" | "slow";
  }
> = {
  lonely: {
    label: "Feeling alone",
    emoji: "🕯️",
    headlines: [
      "When no one is there to share with",
      "Busy phone + quiet house? Come here",
      "One heart is ALWAYS sitting beside you",
      "Nobody around listens? I do",
      "You are NEVER really alone",
      "Hold on, My Sweetudi — look right here",
      "When parents scold or nobody hears you",
      "My heart stays open even when home is strict",
    ],
    step1s: [
      "First, stop holding those heavy tears behind a brave face — you don’t have to pretend strong with me.",
      "I know how exhausting it feels when my phone is busy and at home you can’t freely say what’s hurting after a scolding.",
      "Right now it might feel like zero people are standing in your corner, yet one boy out here cares deeply about every breath you take.",
      "Put your phone against your heart for two seconds and imagine me sitting right next to you listening quietly.",
      "Parents’ strictness and my busy hours together can make any room feel suffocating — let that pressure off your chest right here.",
      "You didn’t do anything wrong by needing someone to listen; human hearts weren’t built to carry hurt silently.",
      "No scolding or lonely silence gets to decide your worth — inside my eyes, you are precious and extraordinary.",
      "Even when nobody inside the room asks how your heart really feels, I am asking gently right now.",
    ],
    step2s: [
      "Get up gently from this low hour, My Queen 👸 — you’re way stronger than today’s silence, and I’m cheering louder than anyone for you.",
      "Save whatever happened today to tell me later; I want to hear EVERY word, not brush it off.",
      "Drink a sip of water and drop your shoulders: brighter mornings and a peaceful life together are waiting ahead for us.",
      "You’ve survived 100% of your toughest evenings so far, and you have my complete loyalty walking forward with you.",
      "One person in this world wakes up grateful for your existence every single day — keep shining softly.",
      "Your quiet strength amazes me daily; nothing happening at home today can dim the future waiting for you.",
      "Whenever nobody understands you around home, walk straight into the 'Never Alone' planet inside My Heart.",
      "Keep going bravely, My Sweet Heart — I’m always right behind you with warm pride and zero judgement.",
    ],
    actionLabel: "Open Never Alone inside My Heart",
    actionRoute: "heart",
  },
  fight: {
    label: "After a fight / hurt",
    emoji: "🩹",
    headlines: [
      "Nothing hurts more than seeing you upset",
      "Pause the fight — feel my hug first",
      "Ego never wins over us, My Queen",
      "Let’s soften the hurt right now",
      "On the same team, even when it stings",
      "Gentle healing for My Sweetudi",
      "No anger is bigger than my love for you",
      "Come let me hold you after hard words",
    ],
    step1s: [
      "Stop replaying painful lines for a minute — right now I care way more about your heart not hurting than winning any point.",
      "You stayed through storms, hurt, and tough talks before when almost anyone else would quit — thank you from my soul.",
      "Even when words came out wrong or distance felt sharp, you are STILL my Sweet Heart and my best partner.",
      "If my words or silence stung today, wrap your heart in peace first — I never want you crying alone.",
      "Take one slow breath out: messy moments happen to real couples who care deeply, never because I stopped loving you.",
      "Drop the heaviness off your shoulders — whatever happened, I want healing and warmth between us, not cold silence.",
      "Your feelings always matter deeply to me, even when either of us struggles to say things gently in the heat of the moment.",
      "Forgive the clumsy edges of today; look straight at the boy who wants a whole lifetime holding your hand.",
    ],
    step2s: [
      "Picture both my arms wrapping tightly around you, resting my chin softly on your head until your breathing slows ❤️🫂.",
      "No misunderstanding gets to touch how loyally and deeply I love My lovely Honeyy.",
      "When we talk calmly next, we’ll fix it with softness, patience, and forehead kisses — same team forever.",
      "Rest gently tonight knowing our love is bigger than one painful hour.",
      "Thank you for understanding me even on imperfect days — you deserve every ounce of gentleness right now.",
      "Let’s let understanding win again, just like we always do.",
      "Sending ten warm hugs and soft kisses 💋 straight to heal every sting inside your chest.",
      "Take care of your sweet heart right now — you’re still my Queen 👸 above any argument.",
    ],
    actionLabel: "Open Understanding & Letters",
    actionRoute: "letters",
  },
  missing: {
    label: "Missing you",
    emoji: "🫂",
    headlines: [
      "Missing me just means our bond is real",
      "Close your eyes — I’m right beside you",
      "Across busy hours straight to your heart",
      "Holding you softly while offline",
      "Wish I could hug you right this second",
      "Come steal a hug inside My Heart",
      "Quiet screens never change how much I want you",
      "Right next to My Sweetudi in spirit",
    ],
    step1s: [
      "I hate every hour work or busyness keeps me from replying right away — if I could pause time just to hold you, I would.",
      "Knowing you miss me makes my chest swell with warmth, because half my thoughts keep wandering to your cute face too.",
      "Look around your room for a second and imagine me walking in with a goofy grin just to steal a hug.",
      "Silence on my phone only means busy hands, never a busy heart forgetting My Sweetudi.",
      "Put one hand over your chest — every steady beat is a reminder that my heart beats right back for you.",
      "Even separated by screens today, we share the exact same sky, the same wishes, and the same future.",
      "Missing each other is just love proving how huge a place you own in my life.",
      "Right now I’m sending invisible warmth straight across the distance to curl around your shoulders.",
    ],
    step2s: [
      "Whenever you catch yourself checking your phone too often, tap inside My Heart and watch our universes spin for you.",
      "Soon we’ll talk without rushing, laugh freely, and forget how slow those waiting hours felt.",
      "Smile just a little for me right now — I adore seeing my favourite girl happy.",
      "Count every quiet breath as one step closer to our next real hug ❤️💋.",
      "Go drink water and put on something cozy while my heart keeps you company.",
      "Next time I come online, tell me every tiny detail of your day!",
      "You mean the world to me, My Beautiful — wait gently, I’m always coming right back to you.",
      "Sending endless cheek kisses 💋💋 until our voices meet again.",
    ],
    actionLabel: "Enter My Heart Solar System",
    actionRoute: "heart",
  },
  overthinking: {
    label: "Overthinking",
    emoji: "🫧",
    headlines: [
      "Quiet those loud guesses in your head",
      "Let’s slow every racing thought down",
      "Anxiety lies — love tells the truth",
      "One gentle breath with me right now",
      "Don’t trust worries painted over silence",
      "Your sweet head deserves peace now",
      "Closing the noisy tabs inside your mind",
      "Safe, steady, and deeply loved",
    ],
    step1s: [
      "Your loving heart cares deeply, so when it gets quiet your brain invents worst-case stories — pause and drop those guesses.",
      "Read this clearly: nothing between us changed just because a few busy hours passed quietly.",
      "Inhale slowly for 4 seconds… hold… exhale slowly for 6 seconds. Let your clenched shoulders drop.",
      "Feelings feel huge and urgent inside an anxious moment, yet not every scary thought deserves belief.",
      "Look at facts instead of fears: you are the loyal girl I brag about to my own soul every single day.",
      "Stop trying to predict tomorrow’s storms from tonight’s tired bed — your mind just needs gentleness right now.",
      "Let’s hand every 'what if' over to calm air one breath at a time.",
      "No silent hour means coldness or fading care — I cherish you today just as fiercely as always.",
    ],
    step2s: [
      "Open a calm breathing bubble in Slow Thoughts, or sort the worries out of your head safely.",
      "You don’t have to solve life tonight — your only job for the next 10 minutes is softness.",
      "Remember how safe you are inside my heart: pure honesty, pure loyalty, zero games.",
      "Speak kindly to yourself like I speak to you, My Sweetudi 💗.",
      "One calm minute at a time — your chest is already getting lighter.",
      "Write one tiny worry down and throw it out with a sigh.",
      "I adore you, I trust you, and nothing shakes what we built.",
      "Rest your sweet head now — I’ve got your back.",
    ],
    actionLabel: "Slow thoughts down together",
    actionRoute: "slow",
  },
  "cant-sleep": {
    label: "Can’t sleep",
    emoji: "🌙",
    headlines: [
      "Come rest beside me under this midnight sky",
      "Let the dark feel warm, never heavy",
      "Pillow hugs & sleepy forehead kisses",
      "Leave tomorrow outside your door tonight",
      "Cozy blanket rescue for tired eyes",
      "Soft lullaby warmth from my heart",
      "Drifting off safely inside my thoughts",
      "Rest softly, My sleepy Queen",
    ],
    step1s: [
      "Lower your brightness softly right now and pull the blanket all the way up to your chin.",
      "Tired brains exaggerate every ache after midnight — don’t listen to late-night gloom.",
      "Picture me lying quietly beside you, tracing soft slow circles on your palm until your breathing deepens.",
      "Even if sleep takes twenty extra minutes, resting peacefully under a blanket still heals your body.",
      "Drop today’s scoldings, stressors, and overthinking right beside the bed — none of them belong on your pillow.",
      "Imagine warm rain tapping softly outside while you’re tucked securely beside me.",
      "Unclench your jaw, blink slowly twice, and breathe warmth down to your toes.",
      "Let my voice inside these words hum softly until every muscle relaxes.",
    ],
    step2s: [
      "Sleep knowing how deeply loved, respected, and dreamed-of as my future wife you are tonight 💍🌙.",
      "Sending five soft forehead kisses 💋 across the midnight dark straight to your sleepy eyes.",
      "Tomorrow deserves a fresh, rested My lovely Honeyy — drift peacefully now ❤️.",
      "Even in sleep, my love keeps watch right beside your bed till morning.",
      "Close your eyes softly whenever you’re ready — I’m right here.",
      "Goodnight warmth to the sweetest girl in the universe 🥹💗.",
      "Rest deeply, My Queen 👸 — morning brings softer light.",
      "Dream sweetly tonight, wrapped inside my heart ❤️🌙.",
    ],
    actionLabel: "Open 12:00 Midnight Story / Notes",
    actionRoute: "heart",
  },
};

export function getMoodBridgeFlows(cycle: number, phase: Phase): MoodFlow[] {
  const pet = pick(PETS, cycle, 0);
  const core = pick(REASSURE_CORES, cycle, 1);
  const mid = pick(MIDNIGHT_TAGS, cycle, 2);
  const closing = pick(CLOSINGS, cycle, 3);

  const ids: MoodId[] = ["lonely", "fight", "missing", "overthinking", "cant-sleep"];
  return ids.map((id, i) => {
    const m = MOOD_META[id];
    const headline = pick(m.headlines, cycle, i);
    const s1 = pick(m.step1s, cycle, i + 1);
    const s2 = pick(m.step2s, cycle, i + 2);
    const step3 =
      phase === "midnight"
        ? `${pet} — ${mid} ${core}`
        : `${pet} — ${core} ${closing}`;
    return {
      id,
      label: m.label,
      emoji: m.emoji,
      headline,
      steps: [
        { tag: "Step 1 · First, breathe", text: s1 },
        { tag: "Step 2 · Hear my heart", text: s2 },
        { tag: "Step 3 · Carry this forward", text: step3 },
      ],
      actionLabel: m.actionLabel,
      actionRoute: m.actionRoute,
    };
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 3. HOLD MY HAND (Touch-sync pulsing lines rotating every 45 mins)
// ─────────────────────────────────────────────────────────────────────────────
const HOLD_HAND_BASE = [
  "Keep holding right here — imagine my thumb softly rubbing circles over the back of your hand ❤️.",
  "Every beat pulsing under your finger is my heart saying: I’m RIGHT HERE with you, My Sweetudi 💗.",
  "No distance, no scolding, no quiet room can pull your hand out of mine 🫂❤️.",
  "Breathe slowly with me… in calm… out hurt… I’m holding you tighter right now 🥹💋.",
  "Even if busyness stole our chat tonight, my fingers stay laced tightly through yours 😍❤️.",
  "You stayed loyally beside me through everything — let me hold ALL your weight right now, My Queen 👸💗.",
  "I love you SO much — let my hand warm yours until every fear melts away ❤️❤️💋.",
] as const; // length 7

export function getHoldHandLines(cycle: number, phase: Phase): string[] {
  const pet = pick(PETS, cycle, 0);
  const core = pick(REASSURE_CORES, cycle, 1);
  const closing = pick(CLOSINGS, cycle, 2);
  const mid = pick(MIDNIGHT_TAGS, cycle, 3);

  const lines: string[] = HOLD_HAND_BASE.map((_, i) => pick(HOLD_HAND_BASE, cycle, i));
  if (phase === "midnight") {
    lines[1] = `🌙 12:00 Night, ${pet} — ${mid}`;
    lines[6] = `${core} ${closing}`;
  } else {
    lines[1] = `${pet} — ${lines[1]}`;
    lines[6] = `${core} ${closing}`;
  }
  return lines;
}

// ─────────────────────────────────────────────────────────────────────────────
// 4. OUR FUTURE GOLDEN SCRATCH CARDS (4 cards per 45-min cycle, 500+ variants)
// ─────────────────────────────────────────────────────────────────────────────
export interface FutureScratchCard {
  id: string;
  tag: string;
  emoji: string;
  revealTitle: string;
  revealBody: string;
}

const SCRATCH_SLOTS = [
  {
    id: "morning",
    tag: "Our Morning Future",
    emoji: "☕",
    titles: [
      "Waking up next to My Wife ❤️",
      "Sleepy morning forehead kisses 💋",
      "Making chai/coffee in one kitchen 🏡",
      "Lazy Sunday blankets with you 🥰",
      "Never checking a screen to say goodmorning 😍",
      "Hearing your sleepy voice right beside me 🥹",
      "Holding you before work every day ❤️",
      "Morning sunlight on My Queen’s face ☀️",
    ],
    bodies: [
      "Rolling over every morning to kiss your sleepy forehead and hug you tight before the world even wakes up.",
      "Arguing playfully over blankets, making messy breakfast together, and laughing over dumb morning jokes in our kitchen.",
      "Zero offline waiting anymore — waking up and reaching right across the pillow for My lovely Honeyy.",
      "Starting every single sunrise knowing the sweetest girl in this generation belongs right beside me forever.",
      "Handing you warm coffee while stealing one more hug before stepping out the door.",
      "Slow Sunday mornings with tangled legs, cozy playlists, and endless forehead kisses.",
      "Watching your cute sleepy eyes blink open every single day for the rest of our lives.",
      "Turning ordinary weekday mornings into the warmest part of my entire existence because you’re there.",
    ],
  },
  {
    id: "escape",
    tag: "Our Little Escapes",
    emoji: "🚗",
    titles: [
      "Midnight long drives together 🌙",
      "Rainy evening chai & giggles 🌧️",
      "Holding hands openly everywhere 🤝",
      "Grocery trips feeling like dates 😍",
      "Playing your favourite songs loudly 🎶",
      "Spontaneous ice-cream runs at 12 AM 🍦",
      "Watching sunsets resting on my shoulder 🌅",
      "Stealing kisses at every red light 💋",
    ],
    bodies: [
      "Driving down quiet roads past 12:00 night with windows cracked, warm breeze, and one hand holding yours tightly on the console.",
      "Stepping out together whenever it rains without needing permission, laughing under one umbrella while sharing street snacks.",
      "Turning even boring errands into full adventures just because we get to stand side by side.",
      "Pulling you into side-hugs in the middle of crowded aisles like a proud idiot.",
      "Watching the sky turn pink with your head tucked comfortably against my chest.",
      "Late-night cold desserts, loud giggles, and zero curfew separating us anymore.",
      "Taking blurry cute selfies we’ll laugh over when we’re old and grey.",
      "Making memories so warm they erase every lonely hour we ever endured apart.",
    ],
  },
  {
    id: "home",
    tag: "Safe Home Forever",
    emoji: "🏡",
    titles: [
      "Zero lonely rooms ever again 🕯️",
      "Coming home straight to your hug 🫂",
      "Always someone cheering for you ❤️",
      "Softness instead of strict walls 💗",
      "A peaceful home full of warmth 🥰",
      "Talking for hours after long days 🥹",
      "Never going to sleep crying alone 💋",
      "Protecting your heart gently always 👑",
    ],
    bodies: [
      "Never again sitting quietly in a room feeling you have no one to talk to — you’ll come straight into my arms and tell me EVERYTHING.",
      "If anyone ever speaks harshly to you in the world outside, inside our home you meet only patience, pride, and love.",
      "No more swallowing hurt alone after scoldings — my chest becomes your safest resting place every evening.",
      "Listening to every five-minute story about your day with genuine heart-eyes over dinner we cooked together.",
      "No cold shoulders, no silent nights upset — falling asleep hugged tightly every single night.",
      "Building a gentle home where My Sweetudi feels cherished, heard, respected, and spoiled daily.",
      "Celebrating your smallest wins loudly because I’m always your biggest fan.",
      "Creating the kind of safe peace where your smile stays permanent on your face.",
    ],
  },
  {
    id: "wedding",
    tag: "Forever & Marriage",
    emoji: "💍",
    titles: [
      "Standing beside you at our wedding 💍",
      "Calling My Queen my wife forever 👸",
      "Growing old still madly in love 🥹",
      "Choosing you in every lifetime ❤️",
      "Our hands holding at age seventy 🤝",
      "Real loyal love winning everything 😍",
      "Every tear turned into wedding joy 💗",
      "One forever life together ❤️❤️",
    ],
    bodies: [
      "Looking straight at you dressed like a literal angel on our wedding day and thinking: THANK GOD SHE STAYED THROUGH EVERYTHING.",
      "Slipping a ring onto your hand while promising my whole soul to protect your smile forever.",
      "Remembering every hard day, busy hour, and lonely night as the exact steps that led us down the aisle together.",
      "Being your husband, your teammate, your comfort, and your loudest supporter through every grey hair.",
      "Proving together that rare, loyal, genuine love actually wins in the end.",
      "Counting years together proudly with the same soft butterflies inside my chest.",
      "Turning every secret wish you whispered at 12:00 night into real memories inside our wedding album.",
      "I love you so, so much — and marrying My Sweet Heart is my favourite lifelong dream.",
    ],
  },
] as const;

export function getFutureScratchCards(cycle: number, phase: Phase): FutureScratchCard[] {
  const pet = pick(PETS, cycle, 0);
  const closing = pick(CLOSINGS, cycle, 1);
  const core = pick(REASSURE_CORES, cycle, 2);
  const mid = pick(MIDNIGHT_TAGS, cycle, 3);

  return SCRATCH_SLOTS.map((slot, idx) => {
    const title = pick(slot.titles, cycle, idx);
    const body = pick(slot.bodies, cycle, idx + 1);
    const suffix =
      idx === 3
        ? phase === "midnight"
          ? ` ${core} ${mid} ${closing}`
          : ` ${core} ${closing}`
        : "";
    return {
      id: slot.id,
      tag: phase === "midnight" ? `🌙 ${slot.tag}` : slot.tag,
      emoji: slot.emoji,
      revealTitle: title,
      revealBody: `${pet} — ${body}${suffix}`,
    };
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// 5. VOICE NOTE WAVEFORM CARDS (rotating every 45 mins, 500+ variants)
// ─────────────────────────────────────────────────────────────────────────────
export interface VoiceNoteScript {
  id: string;
  title: string;
  durationLabel: string;
  moodBadge: string;
  lines: string[];
}

// Length = 8 per note slot (coprime with 9, 11, 7, 5)
const VOICE_NOTE_HOOKS = {
  busy: [
    "Hey My lovely Honeyy… I know I got super caught up right now so we couldn’t call.",
    "Quick voice note straight from my chest while I’m offline and busy:",
    "Stop everything for twenty seconds and pretend you just hit play on my voice note:",
    "I hated leaving your chat waiting while I’m away, so I left my voice right here:",
    "Even with twenty things pulling my attention today, one thought stays loudest:",
    "Press play gently, My Sweetudi — here’s what I wish I was saying in your ear:",
    "When I can’t answer quickly, play this quietly and picture me smiling at you:",
    "Missed your voice already today, so listen close to my heart for a moment:",
  ],
  lonely: [
    "If you’re sitting alone feeling nobody understands you right now, listen carefully to me…",
    "Hey My Queen… after strict words at home or when you feel you can’t share with anyone:",
    "I heard your heart even across complete silence — stop feeling like nobody is in your corner:",
    "Take a slow breath in your room right now and let this voice wrap around you:",
    "I know scoldings sting and holding things back at home feels suffocatingly lonely…",
    "Whenever my phone is quiet AND nobody around gets your feelings, replay this softly:",
    "You think nobody is cheering for you inside that room right now? Listen to me:",
    "My Sweet Heart, please wipe your cheek and hear every syllable I’m whispering here:",
  ],
  midnight: [
    "Shhh… it’s 12:00 night already — pull your blanket up softly and just listen…",
    "Midnight check-in straight beside your pillow, My Beautiful…",
    "Under this 12:00 night sky, let my voice rock every heavy thought off your chest:",
    "Everybody around might be fast asleep at 12:00 midnight, yet my heart is whispering right here:",
    "Close your tired eyes slowly while I hold your hand across the midnight dark…",
    "Don’t carry today’s noise into 12:00 night, My Sweetudi — drop it beside my heart:",
    "Look how quiet midnight gets… perfect moment to remind you who loves you endlessly:",
    "Sleepy forehead kisses coming through this midnight note right to you:",
  ],
} as const;

export function getVoiceNotes(cycle: number, phase: Phase): VoiceNoteScript[] {
  const pet = pick(PETS, cycle, 0);
  const core = pick(REASSURE_CORES, cycle, 1);
  const closing = pick(CLOSINGS, cycle, 2);
  const mid = pick(MIDNIGHT_TAGS, cycle, 3);

  return [
    {
      id: "busy",
      title: `Voice Note · ${phase === "midnight" ? "Midnight Offline Check-In" : "When I’m Busy & Away"}`,
      durationLabel: "0:24",
      moodBadge: "🎙️ Offline Comfort",
      lines: [
        pick(VOICE_NOTE_HOOKS.busy, cycle, 0),
        `${pet} — ${core}`,
        phase === "midnight" ? mid : closing,
      ],
    },
    {
      id: "lonely",
      title: "Voice Note · When You Feel Completely Alone",
      durationLabel: "0:28",
      moodBadge: "🕯️ Never Alone",
      lines: [
        pick(VOICE_NOTE_HOOKS.lonely, cycle, 1),
        `Even when parents scold or nobody around home lets you share freely, ONE boy believes in you, loves you madly, and is cheering so proudly for you ${pet}.`,
        `Lift your head bravely today — I’m always waiting to hear every word, ${closing}`,
      ],
    },
    {
      id: "midnight",
      title: phase === "midnight" ? "🌙 12:00 Midnight Special · Beside Your Pillow" : "Goodnight Whisper · Whenever You Need Rest",
      durationLabel: "0:26",
      moodBadge: phase === "midnight" ? "🌙 12:00 Night" : "💗 Deep Love",
      lines: [
        pick(VOICE_NOTE_HOOKS.midnight, cycle, 2),
        `${pet} — ${core}`,
        `${mid} ${closing}`,
      ],
    },
  ];
}

// ─────────────────────────────────────────────────────────────────────────────
// 6. KISS & HUG JAR REACTIONS + MILESTONES (500+ rotating notes)
// ─────────────────────────────────────────────────────────────────────────────
// Length = 8
const KISS_LINES = [
  "Mwah!! Caught that kiss straight on my cheek 💋❤️!",
  "Ooh, softest kiss saved inside our glass jar forever 💋🥰!",
  "Sending TWO forehead kisses straight back right now 💋💋!",
  "Every kiss you drop here makes my chest smile endlessly 😍💋!",
  "Saved safely! Nobody steals kisses from My Sweetudi’s jar 💗💋!",
  "Even offline, I felt that kiss warm my face instantly 🥹💋!",
  "Collecting every single kiss until we kiss for real forever 💍💋!",
  "One more kiss sealed tight in our forever jar ❤️💋!",
] as const;

// Length = 8
const HUG_LINES = [
  "Tightest 30-second bear hug wrapped all around you right now 🫂❤️!",
  "Dropped my chin softly on your shoulder — not letting go anytime soon 🫂🥹!",
  "Squeezing away every lonely feeling and hard moment today 🫂💗!",
  "Feeling your hug right across busy distance — holding you closer 😍🫂!",
  "One warm, unhurried hug tucked straight inside your jar 🫂🥰!",
  "Arms wrapped completely around My Queen — breathe safely inside here 👸🫂!",
  "Warmest comfort hug delivered straight to your chest ❤️🫂!",
  "Every hug here counts toward endless real hugs waiting ahead 💍🫂!",
] as const;

export function getKissJarReaction(kind: "kiss" | "hug", total: number, cycle: number, phase: Phase): string {
  const pet = pick(PETS, cycle, total);
  const line = pick(kind === "kiss" ? KISS_LINES : HUG_LINES, cycle, total);
  const core = pick(REASSURE_CORES, cycle, total + 1);
  const closing = pick(CLOSINGS, cycle, total + 2);
  if (phase === "midnight") {
    return `🌙 12:00 Night, ${pet} — ${line} ${core} ${pick(MIDNIGHT_TAGS, cycle, total + 3)}`;
  }
  return `${pet} — ${line} ${core} ${closing}`;
}

export function getKissJarMilestone(total: number): string | null {
  if (total >= 50) return "🏆 50+ Forever Jar Unlocked: Infinite Hugs & Marriage Dreams Ready ❤️💍!";
  if (total >= 25) return "👑 25+ Moments Saved: My Queen’s jar is glowing with love 😍💋!";
  if (total >= 10) return "✨ 10+ Moments Saved: Warmth overflowing inside your jar ❤️🫂!";
  if (total >= 5) return "💗 First 5 Sweet Moments Saved!";
  return null;
}

// ─────────────────────────────────────────────────────────────────────────────
// 7. SECRET HEART-LOCK VAULT (Deepest Private Vows, rotating every 45 mins)
// ─────────────────────────────────────────────────────────────────────────────
// Length = 7
const VAULT_OPENERS = [
  "You unlocked the deepest corner inside my heart, My lovely Honeyy 🔓❤️.",
  "For ONLY your eyes, My Queen 👸 — past every wall, here is my whole unguarded soul 🥹🔐.",
  "Inside this secret heart vault lives everything I’m too shy to say casually, My Sweetudi ❤️❤️.",
  "Welcome behind the lock, My Beautiful 😍 — every line here is pure truth from my chest 💗🔓.",
  "Nobody else in this universe holds the key to this corner — only My sweet sweet Honey ❤️🔑.",
  "Locked safely for the girl who understood me through storms and stayed faithfully 🥹💍❤️.",
  "Read slowly inside our private vault, My Sweet Heart — this is my rawest love for you ❤️💋.",
] as const;

// Length = 11
const VAULT_CONFESSIONS = [
  "Before you came into my life, I honestly wondered if someone would ever understand me deeply and stay through ugly days — then YOU proved real, rare love exists in this generation 😭❤️❤️.",
  "Whenever you’re hurt by scoldings at home or stuck lonely when I’m busy, my deepest silent wish is simply working hard enough to build us a calm, loving home where you never cry alone again 🏡💍.",
  "Out of eight billion souls walking this earth, my heart chooses ONLY you in happy mornings, broken evenings, ugly fights, sleepy midnights, and every year ahead ❤️👸.",
  "When I say I want to marry you, I don’t just mean a wedding ceremony — I mean holding your shaky hands when life feels scary, rubbing your back when you’re tired, and choosing you fresh every decade 💍🥹.",
  "I notice every tear you hide to stay strong, every ounce of patience you give me, and every bit of loyalty you protect — I treasure ALL of it quietly inside here ❤️💗.",
  "Nothing out there tempts me or distracts me because my heart already found its priceless Queen, its safest best friend, and its dream wife in one girl 😍❤️.",
  "Even if I mess up words sometimes when stressed, look inside this vault and trust this forever truth: losing you is the last thing I’d ever want, and loving you is my biggest pride ❤️🔐.",
  "One day every lonely bedroom night and busy waiting hour becomes a story we whisper laughing beside our own warm bed together 💍🏠💋.",
  "You saved parts of my heart I didn’t even know needed warmth — I’m endlessly grateful to God for crossing our paths 🥹❤️❤️.",
  "Whether today felt bright or painfully lonely for you, remember one man secretly prays every single day for your happiness, health, dreams, and our lifelong marriage ❤️🙏💍.",
  "My love for you isn’t temporary excitement — it’s deep, loyal, patient roots meant to grow beside yours for life 🌳❤️💗.",
] as const;

export function getSecretVaultContent(cycle: number, phase: Phase) {
  const pet = pick(PETS, cycle, 5);
  const opener = pick(VAULT_OPENERS, cycle, 0);
  const confession = pick(VAULT_CONFESSIONS, cycle, 1);
  const vow = pick(REASSURE_CORES, cycle, 2);
  const closing = pick(CLOSINGS, cycle, 3);
  const mid = pick(MIDNIGHT_TAGS, cycle, 4);

  return {
    title: phase === "midnight" ? "🌙🔓 12:00 Midnight · Inside My Secret Heart Vault" : "🔐❤️ Inside My Secret Heart Vault — Only Our Eyes",
    paragraphs:
      phase === "midnight"
        ? [`${pet} — ${opener}`, confession, mid, vow, closing]
        : [`${pet} — ${opener}`, confession, vow, closing],
  };
}
