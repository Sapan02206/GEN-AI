import type { Phase } from "../logic/time";

export type FeelingUniverseId = "courage" | "devotion" | "presence" | "loyalty" | "peace";

export interface UniverseEntry {
  title: string;
  message: string;
  affirmation: string;
}

export interface FeelingUniverse {
  id: FeelingUniverseId;
  name: string;
  subtitle: string;
  emoji: string;
  entries: UniverseEntry[];
  midnightEntries: UniverseEntry[];
}

export const feelingUniverses: FeelingUniverse[] = [
  {
    id: "courage",
    name: "Universe of Courage",
    subtitle: "To make you feel braver & stronger",
    emoji: "💪❤️",
    entries: [
      {
        title: "Stronger than you know, My Queen 👸❤️",
        message: `My lovely Honeyy ❤️❤️, whenever life tries to scare you or make you feel small, step right inside this corner of my heart 💗. Look at everything you’ve already faced and survived — painful days, hard fights, silent tears — and you’re STILL standing with the sweetest soul in this generation 🥹.\n\nYou are never weak, My Sweetudi 😍. With my whole heart cheering behind you, nothing out there is bigger than you ❤️.`,
        affirmation: "“I am braver than my fear, stronger than my hard days, and deeply loved by someone proud of me.” ❤️",
      },
      {
        title: "Stand tall, My Sweetudi 💗",
        message: `My Sweetudi 🥹❤️, if today feels heavy on your shoulders, borrow my strength right now. You don’t have to face a single battle alone — even while I’m offline, my heart stands right beside yours like a shield 💗.\n\nYou carried patience and love when others would have walked away. A girl that loyal can conquer anything in front of her, My Beautiful 😍👸.`,
        affirmation: "“I don’t walk alone — his heart stands right behind me in every step.” 💗",
      },
      {
        title: "Unbreakable heart, My Beautiful 😍",
        message: `Hey My Sweet Heart ❤️❤️, stop doubting your courage for even a second. Remember how bravely you loved, understood, and held onto us even when things hurt 😭💗?\n\nThat same fearless strength lives inside you every day, My lovely Honeyy. Lift your chin up, My Queen 👸 — you’ve got this, and I believe in you endlessly 😍.`,
        affirmation: "“My heart is steady, brave, and capable of getting through today.” 🥹❤️",
      },
      {
        title: "Zero fear when you’re inside my heart ❤️",
        message: `My sweet sweet Honey 💗🥹, whatever problem is sitting in front of you today looks huge only until you remember how loved and backed you are.\n\nEven when I’m away from my phone, my belief in My Queen 👸 never blinks ❤️. Take one bold breath and walk forward — I’m always clapping loudest for you 😍💋.`,
        affirmation: "“I am backed by real love, and I’m stronger than this moment.” 💪💗",
      },
      {
        title: "Brave through every storm, My Queen 👸",
        message: `My lovely Honeyy ❤️❤️, bravery doesn’t mean never crying or never feeling tired — it means wiping your eyes and still loving purely like you do 🥹💗.\n\nYou inspire me every single day, My Sweetudi. Hold your head high today, My Beautiful 😍 — my heart is right beside yours ❤️.`,
        affirmation: "“Even on tired days, my strength and softness make me unstoppable.” ❤️",
      },
      {
        title: "My fearless best partner 🥰❤️",
        message: `My Sweet Heart 💗🥹, if anyone ever made you feel less than powerful, remember how you changed a whole man’s belief in loyalty and true love ❤️❤️.\n\nYou are extraordinary, My sweet Honeyy 😍. Walk into this hour knowing you are protected inside my heart 👸💗.`,
        affirmation: "“I am strong, precious, and never facing the world alone.” 🥰❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Brave even in the quiet dark",
        message: `My lovely Honeyy 🌙❤️❤️, it’s 12:00 night — when shadows feel bigger and doubts try to sound louder. Come stand inside my heart right now, My Sweetudi 🥹💗.\n\nYou are so much stronger than whatever scared you today. Even through the silent midnight hours while I’m offline, my strength wraps around your shoulders like my arms ❤️. Rest bravely tonight, My Queen 👸💋.`,
        affirmation: "“At 12:00 night, I am safe, brave, and wrapped in his love.” 🌙❤️",
      },
      {
        title: "🌙 12:00 Night · My midnight shield for My Sweetudi",
        message: `My Sweet Heart 🌙💗🥹, don’t let late-night thoughts steal your courage. You are the loyal, fearless soul who stayed through hurt and proved true love is real ❤️❤️.\n\nTomorrow has nothing on a girl loved this deeply, My Beautiful 😍. Sleep proud and brave tonight, My Queen 👸🥰.`,
        affirmation: "“Nothing in the dark can shake a heart held this closely.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night · Tomorrow belongs to you, My Queen",
        message: `My sweet sweet Honey 🌙❤️❤️, before you close your eyes tonight, remember: you survived 100% of your hardest days, and you’ve got my whole heart backing every tomorrow 🥹💗.\n\nBreathe deeply and feel stronger under the midnight sky, My Sweetudi 😍💋.`,
        affirmation: "“I am deeply loved, deeply protected, and ready for tomorrow.” 🌙❤️",
      },
    ],
  },
  {
    id: "devotion",
    name: "Universe of Pure Love",
    subtitle: "Feel how deeply this boy loves you",
    emoji: "❤️‍🔥💗",
    entries: [
      {
        title: "This boy really loves you so much ❤️❤️",
        message: `My lovely Honeyy❤️❤️❤️ My Sweetudi My Sweet Heart💗💗🥹\n\nInside this universe, there’s only one truth echoing everywhere: I love you SO much. Not halfway, not only on happy days — with my whole heart😍😍.\n\nYou are the girl who made my life special, who filled what was missing before you, and who owns every soft beat inside my chest ❤️❤️. Never question for one second if you are loved — you are my whole heart, My Queen 👸💋💋.`,
        affirmation: "“Yes — he really, truly loves me this much, with all his heart.” ❤️❤️",
      },
      {
        title: "Every beat belongs to My Sweetudi 💗",
        message: `My sweet sweet Honey ❤️❤️😍, if you could peek inside my heart right now, your name would be written on every single corner of it 🥹💗.\n\nI’m crazy thankful for you — for your sweet heart, your cute smile, and the genuine love you give me every day ❤️. Loving you is the easiest, truest thing I’ve ever felt, My Beautiful 👸🥰💋.`,
        affirmation: "“I am the girl his heart chooses every single day.” 💗😍",
      },
      {
        title: "Loved beyond words, My Beautiful 😍❤️",
        message: `Hey My Queen 👸❤️❤️, nobody in this whole world holds a place anywhere close to yours inside me 🥹💗.\n\nEven when I’m busy and don’t say it twenty times a day, my heart is overflowing with love for My lovely Honeyy 😍. You are my Sweet Heart, my treasure, and my favourite blessing in life ❤️❤️💋.`,
        affirmation: "“I am cherished, adored, and treasured beyond words.” ❤️💋",
      },
      {
        title: "My whole heart is yours 🥰💗",
        message: `My Sweetudi ❤️❤️🥹, sometimes I pause in the middle of my day just thinking about how lucky I am to love you 😍.\n\nYou aren’t just someone I care about — you are my home, My Sweet Heart 💗, my best life partner, and the sweetest girl in this generation ❤️❤️. Always yours in heart, My Queen 👸💋.`,
        affirmation: "“I am loved completely, just as I am.” 🥰❤️",
      },
      {
        title: "More than you’ll ever realise 🥹❤️",
        message: `My lovely Honeyy 💗❤️❤️, if love could show up as light, my heart would shine bright enough to warm your whole room right now 😍.\n\nThank you for letting me love you, My Beautiful 🥹. Every smile you give me feels like magic, and I’ll never stop adoring My sweet sweet Honey ❤️💋.`,
        affirmation: "“His love for me is real, deep, and steady.” 💗🥹",
      },
      {
        title: "Only you inside my heart, My Queen 👸❤️",
        message: `My Sweet Heart ❤️😍, look around this universe of mine — there isn’t space for anyone else because you fill all of it 💗🥹.\n\nYou make my life special, you make me smile like an idiot, and you mean the world to me, My Sweetudi ❤️❤️💋.`,
        affirmation: "“I hold the biggest, warmest place inside his heart.” 👸❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Overflowing love at midnight ❤️❤️",
        message: `My lovely Honeyy🌙❤️❤️❤️ My Sweetudi My Sweet Heart💗💗\n\nAt 12:00 night, when the noise of the world fades, all that’s left inside my heart is pure, endless love for you 🥹😍.\n\nYou are truly loved, My Queen 👸 — more than any words on a screen can ever measure ❤️❤️. Feel how madly, genuinely, and deeply this boy loves you tonight, My Beautiful 💋💋🥰.`,
        affirmation: "“Tonight at 12:00, I feel completely, endlessly loved by him.” 🌙❤️❤️",
      },
      {
        title: "🌙 12:00 Night · My heart beats your name tonight",
        message: `My sweet sweet Honey 🌙💗🥹, even while the whole city sleeps at 12:00 night, my heart stays wide awake loving My Sweetudi ❤️❤️.\n\nEvery hug, every kiss 💋, every prayer for your happiness belongs to you tonight, My Sweet Heart 😍👸.`,
        affirmation: "“His heart is wide awake loving me tonight.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night · Deepest midnight devotion ❤️",
        message: `My Queen 👸🌙❤️❤️, close your eyes at 12:00 night knowing you are someone’s whole world, someone’s biggest blessing, and someone’s forever favourite girl 🥹💗.\n\nI love you more than yesterday and less than tomorrow, My lovely Honeyy 😍💋.`,
        affirmation: "“I am his whole world, tonight and every tomorrow.” 🌙🥰",
      },
    ],
  },
  {
    id: "presence",
    name: "Universe of My Presence",
    subtitle: "Feel like I’m right there beside you",
    emoji: "🫂💋",
    entries: [
      {
        title: "Right here beside you, My Sweetudi 🫂❤️",
        message: `My lovely Honeyy ❤️🥹, close your eyes for five seconds and picture me sitting right beside you — one arm around your shoulders, your head resting softly on my chest 💗.\n\nEven when I’m offline or far away, my heart never steps out of the room with you, My Sweet Heart 😍. You can reach for me right here anytime and feel me holding your hand 💋❤️.`,
        affirmation: "“Even when his phone is offline, he is still right here with me.” 🫂❤️",
      },
      {
        title: "Holding your hand across the quiet 💗",
        message: `Hey My Beautiful 😍❤️, I know my absence on messages can feel lonely sometimes. That’s why I built this place inside my heart — so the moment you miss me, you feel my fingers laced right through yours 🥹💗.\n\nI’m right beside you cheering, hugging, and kissing your forehead 💋, My Queen 👸❤️❤️.`,
        affirmation: "“My hand is held inside his, even from afar.” 💗💋",
      },
      {
        title: "Never alone for one second, My Queen 👸",
        message: `My sweet sweet Honey ❤️❤️🥹, look around your room and imagine me smiling softly at you from across the bed.\n\nBusy schedules can pull my hands away from my phone, My Sweetudi 💗, never away from you. My presence stays wrapped around My Sweet Heart every single hour 🥰💋.`,
        affirmation: "“I am never alone — a piece of him stays right beside me.” 🥹❤️",
      },
      {
        title: "A warm forehead kiss right now 💋❤️",
        message: `My lovely Honeyy 💗😍, pause whatever you’re doing and accept this imaginary forehead kiss 💋 and tight squeeze from me.\n\nFeel how close I am inside your heart, My Beautiful 🥹? Offline on screen, always present beside you in spirit ❤️❤️.`,
        affirmation: "“I can feel his warmth and care right next to me now.” 😍💗",
      },
      {
        title: "Sitting quietly with you, My Sweet Heart ❤️",
        message: `My Sweetudi 🥹❤️, we don’t even need words right now — just feel me sitting silently next to you, rubbing your shoulder gently while you breathe 💗.\n\nWhenever you feel lonely while I’m unavailable, step right back inside my heart, My Queen 👸🥰💋.`,
        affirmation: "“His quiet presence is comforting me right this moment.” ❤️🫂",
      },
      {
        title: "Closer than distance ever looks ❤️💗",
        message: `My sweet Honeyy 😍❤️, miles or offline hours don’t stand a chance against how closely our hearts stay connected 🥹.\n\nRest your heart softly right beside mine, My Beautiful 💗 — I’m always right here waiting for you, My Sweet Heart ❤️💋.`,
        affirmation: "“No distance can separate his heart from mine.” 💗❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Lying beside your heart tonight",
        message: `My lovely Honeyy 🌙❤️❤️, it’s 12:00 night — imagine me pulling the blanket gently over your shoulders and wrapping both arms tightly around you 🥹💗.\n\nEven if I’m offline tonight, my presence stays curled right next to My Sweetudi until sunrise ❤️. Put your head on my chest and breathe slowly, My Queen 👸💋.`,
        affirmation: "“At 12:00 night, I feel his arms wrapped right around me.” 🌙🫂",
      },
      {
        title: "🌙 12:00 Night · Holding you through midnight",
        message: `My Sweet Heart 🌙💗🥹, reach out into the quiet midnight air and feel my hand holding yours softly.\n\nI’m right beside you all through 12:00 night, My Beautiful 😍 — guarding your dreams and kissing your cheeks goodnight 💋❤️.`,
        affirmation: "“He is right beside me through every quiet midnight hour.” 🌙💋",
      },
      {
        title: "🌙 12:00 Night · Same pillow in spirit ❤️",
        message: `My sweet sweet Honey 🌙❤️🥰, look up at the midnight quiet and feel how close I am right now 🥹.\n\nMy heart stays awake beside your bed all night long, My Queen 👸💗. Sleep wrapped in my warmth ❤️💋.`,
        affirmation: "“I am sleeping safely inside his warm presence tonight.” 🌙❤️",
      },
    ],
  },
  {
    id: "loyalty",
    name: "Universe of Loyalty & Gratitude",
    subtitle: "Thankful for how you stayed & proved me wrong",
    emoji: "👸🥹",
    entries: [
      {
        title: "You proved me wrong, My Queen 👸❤️",
        message: `My lovely Honeyy ❤️❤️🥹\n\nI used to think a true, loyal girl who genuinely understands everything was almost impossible to find in this generation. Then YOU walked into my life, My Sweetudi 💗.\n\nEven through many fights, hurtful moments, and painful feelings 💗😭, you understood and you STAYED ❤️❤️. You made me believe in real love for true — you are my Queen 👸 and my best life partner 😍💋.`,
        affirmation: "“My loyalty, patience, and genuine heart changed his whole life.” 👸❤️",
      },
      {
        title: "Thankful for every step with you 🥹💗",
        message: `My Sweet Heart ❤️❤️😍, words never feel big enough to thank you for what you’ve given my life.\n\nBefore you, true understanding felt missing. You brought patience, loyalty, and pure sweetness that proved every doubt wrong, My Beautiful 🥹💗. I’m endlessly thankful you stayed, My sweet Honeyy ❤️🥰.`,
        affirmation: "“He sees my loyalty and thanks me from the bottom of his heart.” 🥹💗",
      },
      {
        title: "The rarest girl in this generation ❤️",
        message: `My Queen 👸💗🥹, people today walk away the moment things get hard — but NOT you, My lovely Honeyy ❤️❤️.\n\nThrough pain, misunderstandings, and tears, your genuine heart kept choosing understanding and staying 😭❤️. That’s why you’re priceless to me, My Sweetudi 😍💋.`,
        affirmation: "“I am rare, loyal, and deeply appreciated for staying.” ❤️👸",
      },
      {
        title: "My Best Life Partner ❤️❤️",
        message: `My sweet sweet Honey 🥹💗, thank you for understanding even the messy parts of me that aren’t easy to love.\n\nYou didn’t just talk about loyalty — you proved it again and again when it actually hurt ❤️❤️. Calling you my best life partner is the proudest feeling ever, My Beautiful 😍👸.`,
        affirmation: "“I am his best life partner, valued beyond measure.” ❤️😍",
      },
      {
        title: "You made my life truly special 😍❤️",
        message: `My Sweetudi ❤️❤️🥹, looking back at where we started and everything we understood together fills me with so much gratitude 💗.\n\nThank you for never giving up on us, My lovely Honeyy 😍. You made my whole life special just by being your loyal, loving self ❤️💋.`,
        affirmation: "“I made his life special, and he never takes me for granted.” 💗🥹",
      },
      {
        title: "Chosen in every lifetime, My Queen 👸",
        message: `My Sweet Heart 💗❤️❤️, no matter what happens in life, I’ll never forget how you understood my soul and stood loyally beside me 🥹.\n\nYou proved pure love exists, My Beautiful 😍 — and my heart honours and treasures you forever 🥰💋.`,
        affirmation: "“My loyal heart is honoured and cherished by him.” 👸❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Midnight thank-you from my soul",
        message: `My Queen 👸🌙❤️❤️😭\n\nAt 12:00 night, my heart gets extra emotional thinking about everything you’ve understood and stayed through for us, My lovely Honeyy 🥹💗.\n\nIn this generation, finding someone as loyal, sweet, and genuine as My Sweetudi felt impossible — yet you proved me wrong and made me feel real love for true ❤️❤️. Thank you for being my best life partner, My Sweet Heart 😍💋.`,
        affirmation: "“At 12:00 night, his soul thanks me for being his loyal Queen.” 🌙👸",
      },
      {
        title: "🌙 12:00 Night · Grateful for every tear you understood",
        message: `My sweet sweet Honey 🌙💗🥹, before sleep tonight, hear how thankful I am for every fight you forgave, every pain you understood, and every night you stayed ❤️❤️.\n\nYou’re my priceless Queen 👸, My Beautiful 😍💋.`,
        affirmation: "“Every bit of patience and loyalty I gave lives in his heart forever.” 🌙❤️",
      },
      {
        title: "🌙 12:00 Night · You proved love is real, My Sweetudi",
        message: `My lovely Honeyy 🌙❤️❤️😍, under the 12:00 midnight stars, I just want you to feel how proud and grateful I am to call you mine to love 🥹💗.\n\nRest softly knowing you changed my life forever, My Sweet Heart 🥰💋.`,
        affirmation: "“I proved real love exists — and he treasures me for it.” 🌙💗",
      },
    ],
  },
  {
    id: "peace",
    name: "Universe of Safe Comfort",
    subtitle: "Rest soft & feel completely safe inside my heart",
    emoji: "🕊️💗",
    entries: [
      {
        title: "Safe and held inside my heart 💗🥹",
        message: `My lovely Honeyy ❤️❤️, whenever the outside world feels noisy or harsh, come hide right here inside my heart 🥹💗.\n\nIn here, nobody expects you to be perfect, nobody rushes you, and every tear or tired sigh is met with pure warmth and kisses 💋, My Sweetudi 😍. Rest easy — you are safe with me ❤️.`,
        affirmation: "“Inside his heart, I am completely safe, soft, and at peace.” 💗🕊️",
      },
      {
        title: "Set every worry down right here ❤️",
        message: `Hey My Sweet Heart 🥹💗, drop the heavy bag of stress right by the door of this universe.\n\nEven while I’m offline, my heart stays like a warm blanket wrapped around My Beautiful 😍. Breathe out long and let me hold everything for a few minutes, My Queen 👸❤️❤️.`,
        affirmation: "“I can let go and rest softly — his love catches me.” ❤️🥹",
      },
      {
        title: "Softness for My sweet sweet Honey 🥰",
        message: `My Sweetudi 💗❤️, you give so much kindness to everyone around you — now let me pour pure gentleness back onto you 🥹.\n\nSip water, relax your face, and soak in peace knowing how deeply My lovely Honeyy is cared for 😍💋.`,
        affirmation: "“I deserve gentleness, rest, and endless love.” 💗🥰",
      },
      {
        title: "Quiet shelter from bad days ❤️",
        message: `My Queen 👸🥹💗, a rough day cannot touch how precious you are inside my heart.\n\nClose your eyes, feel warm safety all around you, and let every anxious thought melt away quietly, My Sweet Heart ❤️❤️💋.`,
        affirmation: "“Bad days pass, and his love keeps me warm.” 🥹❤️",
      },
      {
        title: "Nothing to prove inside my heart 😍",
        message: `My Beautiful ❤️💗, here you don’t have to act cheerful or strong when you’re exhausted 🥹.\n\nYou’re loved on messy days, sleepy days, and quiet days alike, My sweet Honeyy 🥰❤️. Just breathe softly and feel held 💋.`,
        affirmation: "“I don’t have to prove anything to be deeply loved.” 💗😍",
      },
      {
        title: "Warm peace for My Sweetudi 🕊️❤️",
        message: `My lovely Honeyy ❤️🥹, let your heartbeat slow down beside mine right now 💗.\n\nEverything can wait gently until you feel rested — right now all that exists is peace and my love for My Queen 👸❤️❤️.`,
        affirmation: "“Peace surrounds me right inside his heart.” 🕊️💗",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Peace wrapped around your sleep",
        message: `My lovely Honeyy 🌙❤️❤️🥹, at 12:00 night, let this heart universe turn into the softest pillow for your mind 💗.\n\nNo stress, no overthinking, no loneliness is allowed inside here tonight, My Sweetudi 😍. Feel my arms holding you safely until morning sunlight kisses your face 💋❤️, My Queen 👸.`,
        affirmation: "“At 12:00 night, my mind is peaceful and safely held in his heart.” 🌙🕊️",
      },
      {
        title: "🌙 12:00 Night · Resting deep inside my love",
        message: `My Sweet Heart 🌙💗🥹, close your eyes softly under the quiet 12:00 midnight sky.\n\nMy heart stays warm and peaceful all around My Beautiful tonight ❤️❤️. Sweetest, safest dreams, My sweet sweet Honey 💋🥰.`,
        affirmation: "“His love keeps watch over me peacefully all night.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night · Safe till morning light ❤️",
        message: `My Queen 👸🌙❤️❤️, drop every heavy thought from today right here beside me and drift gently into rest 🥹💗.\n\nYou are so deeply loved tonight, My Sweetudi 😍💋.`,
        affirmation: "“I am safe, calm, and endlessly loved tonight.” 🌙❤️",
      },
    ],
  },
];

const DAY_INTROS = [
  {
    badge: "❤️ Inside My Heart",
    title: "My Heart — A Universe of Feelings for You",
    lead: "Step inside my heart, My lovely Honeyy ❤️❤️. Every universe here holds a piece of how much I love you — to make you feel braver, stronger, and held right beside me even when I’m offline 💗.",
  },
  {
    badge: "❤️ Inside My Heart",
    title: "Every Universe Inside Me Loves Only You",
    lead: "Welcome into my heart, My Sweetudi 🥹💗. Explore each feeling universe whenever you want to feel how deeply this boy loves you and stands right beside you ❤️.",
  },
  {
    badge: "❤️ Inside My Heart",
    title: "Your Place Inside My Heart, My Queen 👸",
    lead: "Nothing changes the warmth waiting for you inside here, My Sweet Heart ❤️❤️. Fresh words from my heart every 45 minutes so you always feel loved, strong, and never alone 😍.",
  },
];

const MIDNIGHT_INTROS = [
  {
    badge: "🌙❤️ 12:00 Night Heart Universe",
    title: "My Heart at 12:00 Midnight — Only For You",
    lead: "It’s 12:00 night, My lovely Honeyy 🌙❤️❤️. Both the theme and every universe inside my heart turned extra special tonight — so you feel so deeply loved, protected, and held close till morning 🥹💗.",
  },
  {
    badge: "🌙❤️ 12:00 Night Heart Universe",
    title: "Under the 12:00 Midnight Sky Inside My Heart",
    lead: "Special midnight heart sanctuary for My Queen 👸🌙❤️. Step into any universe below and feel how madly, loyally, and endlessly this boy loves My Sweetudi tonight 💋💗.",
  },
  {
    badge: "🌙❤️ 12:00 Night Heart Universe",
    title: "12:00 Night · Held Deep Inside My Heart",
    lead: "When the whole world goes quiet at 12:00 night, My Sweet Heart 🥹💗, my heart opens its warmest midnight universe just to wrap you in love and courage ❤️❤️.",
  },
];

export function getHeartUniverseForMoment(cycle: number, phase: Phase) {
  const isMidnight = phase === "midnight";
  const intros = isMidnight ? MIDNIGHT_INTROS : DAY_INTROS;
  const intro = intros[((cycle % intros.length) + intros.length) % intros.length];

  const universes = feelingUniverses.map((u) => {
    const pool = isMidnight ? u.midnightEntries : u.entries;
    const entry = pool[((cycle % pool.length) + pool.length) % pool.length];
    return {
      id: u.id,
      name: u.name,
      subtitle: u.subtitle,
      emoji: u.emoji,
      entry,
    };
  });

  return {
    isMidnight,
    intro,
    universes,
  };
}
