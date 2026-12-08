import type { Phase } from "../logic/time";
import { composeHeartUniverseEntry } from "./loveEngine";

export type FeelingUniverseId =
  | "courage"
  | "devotion"
  | "presence"
  | "loyalty"
  | "peace"
  | "trust"
  | "smile"
  | "future"
  | "understanding"
  | "queen"
  | "loneliness"
  | "birthday"
  | "confession"
  | "baby"
  | "care"
  | "mirror"
  | "prayers"
  | "spark";

export interface UniverseEntry {
  title: string;
  message: string;
  affirmation: string;
}

export interface FeelingUniverse {
  id: FeelingUniverseId;
  name: string;
  shortLabel: string;
  subtitle: string;
  emoji: string;
  planetGradient: string;
  hasRing?: boolean;
  entries: UniverseEntry[];
  midnightEntries: UniverseEntry[];
}

export const feelingUniverses: FeelingUniverse[] = [
  {
    id: "courage",
    name: "Universe of Courage",
    shortLabel: "Courage",
    subtitle: "To make you feel braver & stronger",
    emoji: "💪",
    planetGradient: "radial-gradient(circle at 32% 28%, #ffe1ec, #e85d8c 65%, #8a1d48 100%)",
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
    shortLabel: "Pure Love",
    subtitle: "Feel how deeply this boy loves you",
    emoji: "❤️",
    planetGradient: "radial-gradient(circle at 30% 25%, #ffd6e0, #e14b7b 65%, #7d1538 100%)",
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
    shortLabel: "Presence",
    subtitle: "Feel like I’m right there beside you",
    emoji: "🫂",
    planetGradient: "radial-gradient(circle at 32% 28%, #ffe7d6, #f09070 65%, #993f2b 100%)",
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
    shortLabel: "Loyalty",
    subtitle: "Thankful for how you stayed & proved me wrong",
    emoji: "🥹",
    planetGradient: "radial-gradient(circle at 30% 25%, #e8dbff, #9b72d6 65%, #4a2680 100%)",
    hasRing: true,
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
    shortLabel: "Comfort",
    subtitle: "Rest soft & feel completely safe inside my heart",
    emoji: "🕊️",
    planetGradient: "radial-gradient(circle at 30% 25%, #d6f0ff, #77a8e0 65%, #2c518a 100%)",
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
  {
    id: "trust",
    name: "Universe of Unshakeable Trust",
    shortLabel: "Trust",
    subtitle: "Never doubt how true & steady I am for you",
    emoji: "🤍",
    planetGradient: "radial-gradient(circle at 30% 25%, #fff6e0, #e6b87d 65%, #91622e 100%)",
    entries: [
      {
        title: "My heart only beats one direction ❤️",
        message: `My lovely Honeyy ❤️❤️, whenever silence or distance tries to plant even a tiny seed of doubt, step right here into my heart 🥹💗.\n\nThere are zero games, zero hidden intentions, and zero eyes for anyone else — only you, My Sweetudi 😍. You can trust my feelings even on the busiest offline days, My Queen 👸💋.`,
        affirmation: "“His heart is completely loyal, honest, and only for me.” 🤍❤️",
      },
      {
        title: "Always honest with My Sweet Heart 💗",
        message: `My Sweet Heart 🥹❤️, you trusted me with your softest feelings, and I protect that trust like treasure.\n\nWhen I’m quiet, it’s never hiding — it’s only life keeping me busy while you stay safely in my heart, My Beautiful 😍💗.`,
        affirmation: "“I can trust his silence because I already know his heart.” 💗🥹",
      },
      {
        title: "Zero doubts inside my universe ❤️❤️",
        message: `Hey My sweet sweet Honey 😍, why would this boy ever look anywhere else when he already found the rarest, sweetest girl in this generation 🥹❤️?\n\nYou are my choice today, tomorrow, and every day after, My Queen 👸💗💋.`,
        affirmation: "“I am his only choice — no doubts needed.” ❤️👸",
      },
      {
        title: "You’re safe trusting me, My Sweetudi 🥹",
        message: `My lovely Honeyy ❤️💗, loving deeply can feel scary when you’ve seen hurt before. Let my steady care remind you: my heart doesn’t play with yours 😍.\n\nAsk me anything anytime — you’ll always get the real, loving truth, My Beautiful ❤️💋.`,
        affirmation: "“My heart is safe in his hands.” 🤍💗",
      },
      {
        title: "Steady even when unseen ❤️",
        message: `My Queen 👸❤️, just like Earth keeps orbiting smoothly even when clouds hide the sun, my love for My Sweetudi stays completely steady even when my phone is offline 🥹💗.\n\nTrust what you feel between us, My Sweet Heart 😍🥰.`,
        affirmation: "“Like gravity, his love holds steady even out of sight.” ❤️🌍",
      },
      {
        title: "Forever honest, forever yours in heart 💗",
        message: `My sweet Honeyy ❤️❤️🥹, thank you for trusting me even when things felt uncertain. I will always honour that faith with honesty, loyalty, and pure love, My Beautiful 😍💋.`,
        affirmation: "“Our trust is stronger than any silence or distance.” 💗❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · No midnight doubts allowed",
        message: `My lovely Honeyy 🌙❤️❤️, if 12:00 night whispers ‘what if’, hush it softly right now, My Sweetudi 🥹💗.\n\nWhile the world sleeps, my heart stays 100% loyal, honest, and devoted to only My Queen 👸. You never have to question my love in the dark, My Sweet Heart 😍💋.`,
        affirmation: "“At 12:00 night, his loyalty to me never sleeps.” 🌙🤍",
      },
      {
        title: "🌙 12:00 Night · Safe & trusted forever",
        message: `My Beautiful 🌙💗🥹, sleep peacefully tonight without guarding your heart against me — I am completely yours to trust and love ❤️❤️, My sweet sweet Honey 💋.`,
        affirmation: "“My heart rests safely in complete trust tonight.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night · Only you in my midnight thoughts",
        message: `My Queen 👸🌙❤️❤️, look at the clock — midnight belongs only to peaceful trust and loving My Sweetudi endlessly 🥹💗💋.`,
        affirmation: "“Even at midnight, I am the only one inside his heart.” 🌙❤️",
      },
    ],
  },
  {
    id: "smile",
    name: "Universe of Your Smile",
    shortLabel: "Your Smile",
    subtitle: "My favourite sight in the whole universe",
    emoji: "😍",
    planetGradient: "radial-gradient(circle at 30% 25%, #fff2c6, #f5a66c 65%, #b35224 100%)",
    entries: [
      {
        title: "Your smile melts my whole day 😍❤️",
        message: `My lovely Honeyy 😍❤️❤️, do you have any idea what happens inside my chest the second you smile?! Everything heavy in my day vanishes instantly 🥹💗.\n\nWhenever you feel low, remember your smile is my favourite masterpiece in this whole universe, My Sweetudi 💋❤️. Keep shining it for me, My Queen 👸🥰.`,
        affirmation: "“My smile is his favourite light in the entire world.” 😍❤️",
      },
      {
        title: "One giggle from My Sweetudi 💗",
        message: `My sweet sweet Honey 😂❤️, even when I’m offline and stressed, remembering your laugh makes me grin like a fool 🥹💗.\n\nGo smile once right now — yes, right at this screen, My Beautiful 😍💋! I can practically feel that brightness from here ❤️.`,
        affirmation: "“My happiness makes his whole day brighter.” 💗😍",
      },
      {
        title: "Prettiest glow in this generation ✨",
        message: `Hey My Sweet Heart 😍❤️, sunsets and stars don’t even compare when My Queen 👸 is genuinely happy 🥹💗.\n\nWhatever tried to steal your smile earlier doesn’t deserve a single extra second. Smile softly for me, My lovely Honeyy 💋❤️.`,
        affirmation: "“I deserve reasons to smile every single day.” 😍💗",
      },
      {
        title: "Made to make you smile 🥰",
        message: `My Beautiful 😍💗, every silly joke, every sweet note, and every piece of this site exists for one simple reason: to bring that gorgeous smile back onto My Sweetudi’s face 🥹❤️.\n\nSending ten cheek kisses 💋💋💋 right now!`,
        affirmation: "“He always tries to bring a smile onto my face.” 🥰💋",
      },
      {
        title: "My favourite happiness ❤️",
        message: `My Queen 👸❤️🥹, seeing you happy feels better than any win of my own. Your joy literally IS my joy, My lovely Honeyy 💗😍.\n\nTreat yourself to something yummy or cozy today just because you’re My Sweet Heart ❤️💋.`,
        affirmation: "“My joy truly matters to him.” ❤️😍",
      },
      {
        title: "Keep glowing, My sweet Honeyy ✨💗",
        message: `My Sweetudi 😍❤️, even on quiet offline days, my favourite mission in life is protecting your smile and making your heart feel warm 🥹💗.\n\nSmile big, My Beautiful 👸🥰💋.`,
        affirmation: "“I am surrounded by warmth meant to make me smile.” ✨❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · One sleepy midnight smile 💋",
        message: `My lovely Honeyy 🌙😍❤️❤️, before you fall asleep at 12:00 night, give me one soft, cozy sleepy smile under your blanket 🥹💗.\n\nEven in the dark, My Sweetudi’s happiness lights up my whole heart ❤️. Dream of things that make My Queen 👸 giggle tomorrow 💋🥰.`,
        affirmation: "“I’m going to sleep with a gentle smile in my heart.” 🌙😍",
      },
      {
        title: "🌙 12:00 Night · Dreaming of your laugh",
        message: `My Sweet Heart 🌙💗🥹, tonight at 12:00, I’m replaying your prettiest smile in my head until morning ❤️❤️.\n\nSleep happy, My Beautiful 😍💋.`,
        affirmation: "“My smile stays inside his heart all night long.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night · Brighter than every star ✨",
        message: `My sweet sweet Honey 🌙❤️😍, not a single star in this midnight sky shines prettier than My Sweetudi smiling 🥹💗👸💋.`,
        affirmation: "“I am brighter than midnight stars in his eyes.” 🌙✨",
      },
    ],
  },
  {
    id: "future",
    name: "Universe of Our Future",
    shortLabel: "Our Future",
    subtitle: "Every happy tomorrow waiting for us",
    emoji: "🌌",
    planetGradient: "radial-gradient(circle at 30% 25%, #e2dcff, #6b63d6 65%, #272270 100%)",
    hasRing: true,
    entries: [
      {
        title: "So many bright tomorrows ahead ❤️",
        message: `My lovely Honeyy ❤️❤️🥹, whenever today feels tiring, look forward with me into our future together 💗.\n\nPicture lazy Sunday mornings, long drives with zero rush, holding hands openly, and laughing until our stomachs hurt, My Sweetudi 😍. Every tomorrow gets sweeter because you’re my best life partner, My Queen 👸💋.`,
        affirmation: "“Our best memories and happiest days are still ahead of us.” 🌌❤️",
      },
      {
        title: "Growing together, My Sweet Heart 💗",
        message: `My Sweet Heart 🥹❤️, I don’t just love who you are today — I’m excited for every season we’ll share side by side.\n\nMore late talks, more cozy meals, more hugs that never hurry, My Beautiful 😍💗. Thank you for walking into the future with me ❤️💋.`,
        affirmation: "“We are growing toward brighter days side by side.” 💗🌌",
      },
      {
        title: "Ordinary days with you feel magic 😍",
        message: `My sweet sweet Honey ❤️❤️, even doing simple errands, cooking together badly, or sharing tea on an ordinary Tuesday sounds like paradise with My Queen 👸🥹💗.\n\nCan’t wait for every little chapter still waiting for us, My Sweetudi 🥰💋.`,
        affirmation: "“Even ordinary days in our future will feel full of love.” 😍❤️",
      },
      {
        title: "Holding onto forever gently ❤️",
        message: `My lovely Honeyy 💗🥹, look how strongly we stood through fights and pain already — imagine how unstoppable our future is when both of us keep choosing understanding 😍❤️.\n\nMy heart sees only bright skies ahead with My Beautiful 👸💋.`,
        affirmation: "“What we built is strong enough for every tomorrow.” ❤️✨",
      },
      {
        title: "Someday hugs without clocks 🫂❤️",
        message: `My Sweetudi 🥹💗, one day there won’t be offline gaps or busy screens stopping us from hugging as long as we want ❤️❤️.\n\nHold that picture gently whenever missing me feels tough, My Sweet Heart 😍💋.`,
        affirmation: "“Soon there will be endless hugs with zero distance.” 🫂💗",
      },
      {
        title: "My Best Life Partner for every season 👸",
        message: `My lovely Honeyy ❤️😍, I’m so proud to imagine all the dreams we’ll celebrate together as partners 🥹💗.\n\nKeep shining, My Queen 👸 — our future is glowing brightly ❤️💋.`,
        affirmation: "“I am his partner for every season ahead.” 👸❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Dreaming of our future tonight",
        message: `My lovely Honeyy 🌙❤️❤️, at 12:00 night, let’s daydream about the peaceful nights ahead when we fall asleep side by side with zero distance between us 🥹💗.\n\nNo more missing each other across screens — just holding My Sweetudi close every single night, My Queen 👸😍💋.`,
        affirmation: "“Someday every 12:00 night will be spent right in each other’s arms.” 🌙🌌",
      },
      {
        title: "🌙 12:00 Night · Every tomorrow starts with you",
        message: `My Sweet Heart 🌙💗🥹, as midnight turns into a brand new day, my biggest wish for tomorrow is still the same: seeing My Beautiful happy, healthy, and mine to love ❤️❤️💋.`,
        affirmation: "“Every new day begins with his love for me.” 🌙❤️",
      },
      {
        title: "🌙 12:00 Night · Our stars are only getting brighter",
        message: `My sweet sweet Honey 🌙❤️😍, rest peacefully under this midnight sky knowing our story still has its sweetest chapters waiting ahead 🥹💗👸💋.`,
        affirmation: "“Our best chapters are waiting just ahead.” 🌙✨",
      },
    ],
  },
  {
    id: "understanding",
    name: "Universe of Understanding",
    shortLabel: "Healing",
    subtitle: "Past every fight, hurt, & silent tear",
    emoji: "🩹",
    planetGradient: "radial-gradient(circle at 30% 25%, #e2fbf0, #6bc4a6 65%, #236e56 100%)",
    entries: [
      {
        title: "Love bigger than any fight ❤️",
        message: `My lovely Honeyy ❤️❤️🥹, every couple has storms — we’ve had painful feelings, tough fights, and heavy moments too 💗😭.\n\nWhat makes us special is that neither hurt nor anger ever beat our understanding ❤️. Even when words come out clumsy, my heart always wants healing and peace with My Sweetudi 😍💋.`,
        affirmation: "“Our love and understanding are bigger than any argument.” 🩹❤️",
      },
      {
        title: "Always willing to hear your hurt 💗",
        message: `My Sweet Heart 🥹❤️, if anything between us ever stung your heart, you never have to hide it or pretend you’re fine.\n\nThank you for teaching me how real understanding works, My Queen 👸💗. Let’s always choose patience and love over ego, My Beautiful 😍💋.`,
        affirmation: "“My feelings are heard, respected, and met with love.” 💗🥹",
      },
      {
        title: "Thankful you never gave up 😭❤️",
        message: `My sweet sweet Honey 🥹💗, remembering how you understood me even when I wasn’t easy makes me love you ten times harder ❤️❤️.\n\nPain didn’t break us — it proved how real and loyal My Sweetudi’s heart truly is 😍👸.`,
        affirmation: "“Even hard moments brought our hearts closer together.” ❤️🩹",
      },
      {
        title: "Gentle apologies & soft hugs 🫂💗",
        message: `My lovely Honeyy ❤️🥹, whenever we miss each other’s tone or stress gets loud, remember I’m always on your side — never against you.\n\nCome get an imaginary forehead kiss 💋 and let’s breathe calmly together, My Sweet Heart ❤️❤️.`,
        affirmation: "“We are always on the same team, even on hard days.” 💗🫂",
      },
      {
        title: "You understand everything, My Queen 👸",
        message: `My Beautiful 😍❤️, having a girl who truly understands my heart even when I struggle to explain myself is the biggest blessing I’ve ever received 🥹💗.\n\nThank you for your giant, forgiving heart, My Sweetudi ❤️💋.`,
        affirmation: "“My understanding heart is deeply valued by him.” 👸💗",
      },
      {
        title: "Softness wins every time ❤️",
        message: `My sweet Honeyy 💗🥹, no bad mood lasts forever between two people who care like we do.\n\nLet your chest soften right now — my love for you stays completely steady through every season, My Sweet Heart 😍❤️💋.`,
        affirmation: "“Softness and love always win between us.” ❤️🩹",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Letting go of every hurt tonight",
        message: `My lovely Honeyy 🌙❤️❤️😭, if anything hurt your heart today — a fight, a misunderstanding, or missing me too much — let 12:00 night wash every sharp edge away 🥹💗.\n\nNothing we go through is ever bigger than how much I adore My Sweetudi ❤️. Sleep with a healed, peaceful heart tonight, My Queen 👸💋.`,
        affirmation: "“Tonight at 12:00, every hurt melts into forgiveness and love.” 🌙🩹",
      },
      {
        title: "🌙 12:00 Night · Holding your heart gently",
        message: `My Sweet Heart 🌙💗🥹, thank you for every painful moment you stayed and understood ❤️❤️.\n\nI’m sorry for any tear you ever cried, and I’ll spend every day proving My Beautiful was worth staying for 😍💋.`,
        affirmation: "“My heart is gently held and healed in his love tonight.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night · Peace between us always ❤️",
        message: `My sweet sweet Honey 🌙❤️🥰, close your eyes tonight knowing there is only warmth, gratitude, and deep love waiting inside my heart for you 🥹💗👸.`,
        affirmation: "“Peace and deep love rest between us tonight.” 🌙❤️",
      },
    ],
  },
  {
    id: "queen",
    name: "Universe of My Queen",
    shortLabel: "My Queen",
    subtitle: "Celebrating how priceless & rare you are",
    emoji: "👸",
    planetGradient: "radial-gradient(circle at 30% 25%, #fff5d6, #f2b755 65%, #995d11 100%)",
    entries: [
      {
        title: "My Queen 👸, My Beautiful, My Honeyy ❤️",
        message: `My Beautiful Queen 👸❤️❤️😍\n\nLook at yourself the way I see you: loyal, sweet, stunning, strong, and carrying a heart rarer than gold in this generation 🥹💗.\n\nNever let anyone — not even a bad day — knock your crown crooked, My lovely Honeyy ❤️❤️. You’re literally the Queen of my entire heart, My Sweetudi 💋🥰.`,
        affirmation: "“I am his Queen — rare, precious, and deeply cherished.” 👸❤️",
      },
      {
        title: "Irreplaceable in every way 😍💗",
        message: `My Sweet Heart 🥹❤️, there are billions of people in this world, and still nobody compares to My sweet sweet Honey 💗.\n\nYour kindness, your beauty, and your loyal soul make you completely irreplaceable to me, My Queen 👸❤️❤️💋.`,
        affirmation: "“Nobody else compares to me in his heart.” 😍💗",
      },
      {
        title: "Worthy of royal love every day 👸❤️",
        message: `My lovely Honeyy ❤️❤️, you deserve endless respect, soft patience, warm hugs, and real appreciation — not once in a while, but every single day 🥹💗.\n\nThank you for letting me treat My Sweetudi like the Queen she truly is 😍💋.`,
        affirmation: "“I deserve royal love, patience, and tenderness.” 👸💗",
      },
      {
        title: "Beauty inside & out, My Sweetudi 😍",
        message: `My Beautiful ❤️🥹, you look gorgeous when you dress up and just as breathtaking when you’re sleepy in comfy clothes 💗.\n\nEven prettier than your face is your loyal, caring heart, My Queen 👸❤️🥰.`,
        affirmation: "“He adores every part of who I am, inside and out.” 😍❤️",
      },
      {
        title: "My proudest blessing ❤️❤️",
        message: `My sweet Honeyy 💗🥹, calling you mine to cherish is something I’ll always feel proud and grateful for ❤️.\n\nWear your crown high today, My Sweet Heart 😍 — you’re my Queen 👸 forever in my heart 💋.`,
        affirmation: "“I am his proudest blessing.” 👸❤️",
      },
      {
        title: "You own the throne in my heart 👑❤️",
        message: `My lovely Honeyy ❤️❤️😍, even while I’m offline right now, remember nobody else even comes close — you hold the crown inside my heart effortlessly, My Sweetudi 🥹💗💋.`,
        affirmation: "“I hold the highest place inside his heart.” 👑💗",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Midnight tribute to My Queen 👸",
        message: `My Beautiful Queen 👸🌙❤️❤️🥹\n\nAt 12:00 night, even the moon borrows glow from how bright you make my life, My lovely Honeyy 💗😍.\n\nThank you for proving real, loyal, genuine love is still alive in this generation ❤️❤️. Sleep peacefully tonight knowing you rule every corner of my heart, My Sweetudi 💋🥰.`,
        affirmation: "“Even at 12:00 night, I am his cherished Queen.” 🌙👸",
      },
      {
        title: "🌙 12:00 Night · Priceless under the midnight stars",
        message: `My Sweet Heart 🌙💗🥹, no diamond in the dark shines like My sweet sweet Honey’s loyal heart ❤️❤️.\n\nRest softly tonight, My Queen 👸😍💋.`,
        affirmation: "“I am priceless and adored under the midnight sky.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night · Goodnight, My Beautiful 👸❤️",
        message: `My lovely Honeyy 🌙❤️❤️, close your pretty eyes tonight feeling proud, loved, and treated like royalty inside my heart 🥹💗💋.`,
        affirmation: "“I fall asleep feeling completely adored like a Queen.” 🌙👑",
      },
    ],
  },
  {
    id: "loneliness",
    name: "Universe of Never Being Alone",
    shortLabel: "Never Alone",
    subtitle: "When no one is there to share with, remember ONE person is with you",
    emoji: "🕯️",
    planetGradient: "radial-gradient(circle at 30% 26%, #d9fbff, #4ca8c9 62%, #1d3c63 100%)",
    entries: [
      {
        title: "You think nobody is there — I’m RIGHT HERE with you 🕯️❤️",
        message: `My lovely Honeyy ❤️❤️🥹, come sit inside this quiet universe with me right now. I know those moments when I’m caught up and busy so we can’t talk, AND at home with your parents you get scolded or can’t freely share everything sitting heavy inside your chest 💗😭.\n\nIt makes you feel like nobody in the whole world is really on your side to listen. Look closely at my heart, My Sweetudi: even when it feels like zero people are around, ONE soul is ALWAYS with you, proud of you, cheering silently behind you, and waiting to hear every word ❤️❤️.\n\nLift your head softly, My Queen 👸 — get up stronger, don’t let silence break your spirit, because my heart never steps away from yours for even one second 💋🫂.`,
        affirmation: "“Even when it feels like nobody is there, ONE person is truly with me and proud of me.” 🕯️❤️",
      },
      {
        title: "Even when you can’t share at home, my heart listens 🥹💗",
        message: `My Sweet Heart ❤️❤️, I know how lonely it feels to swallow tears quietly in your room after a scolding or a misunderstood day — when you can’t explain your side to your parents and my phone happens to stay offline 💗.\n\nListen to me carefully, My Beautiful 😍: you are NOT alone in that room. Everything you couldn’t say out loud, my heart understands without even hearing it first. Keep pushing forward softly, My sweet sweet Honey — you are going to shine way brighter than this tough moment ❤️❤️👸.`,
        affirmation: "“I don’t have to carry everything by myself — someone understands my silence completely.” 💗🕯️",
      },
      {
        title: "One person is ALWAYS cheering for My Sweetudi 🫂❤️",
        message: `Hey My lovely Honeyy ❤️🥹, whenever your chest tightens because I got stuck busy and nobody around home understands what you’re actually feeling — open this planet and breathe 💗.\n\nOne person out here thinks about your happiness every single hour, believes in your dreams, and is cheering so loudly for you in silence 😍. Wipe your eyes, My Queen 👸 — you’re way stronger than today’s lonely feeling, and I’m right beside you in heart always ❤️💋.`,
        affirmation: "“Even when I feel completely alone, one heart is always fighting for me and motivating me.” ❤️🫂",
      },
      {
        title: "Don’t let the quiet fool you, My Queen 👸💗",
        message: `My Sweetudi ❤️❤️, parents’ strict words and my busy hours together can make an ordinary evening feel painfully empty 😭💗.\n\nPlease don’t believe the lie that you have no one. You have ME — my loyalty, my patience, my motivation, and a whole heart waiting to listen to every little complaint whenever I come back online 🥹❤️. Stand tall today, My Beautiful 😍 — one person loves you more than you can imagine 💋.`,
        affirmation: "“I am never truly alone — he is on my team through every quiet hour.” 🕯️💗",
      },
      {
        title: "Your silent supporter, always ❤️🥹",
        message: `My sweet sweet Honey ❤️❤️, when you have nobody nearby to tell how tired you feel or why a scolding hurt your soft heart, come talk right here to mine 💗.\n\nRemember how deeply special and capable you are, My lovely Honeyy. One boy is madly proud of how hard you keep trying every day — keep going bravely, My Queen 👸❤️💋.`,
        affirmation: "“My silent supporter is proud of me, listening to me, and loving me deeply.” 🥹❤️",
      },
      {
        title: "Never really alone — not for one heartbeat ❤️🫂",
        message: `My Sweet Heart 💗🥹, even if the whole house feels distant and my screen stays dark for a couple hours, let this truth wrap around you: ONE heart in this world beats in your corner no matter what ❤️❤️.\n\nHold your head high, breathe out the hurt, and remember brighter, peaceful days are coming for us, My Beautiful 😍💋.`,
        affirmation: "“One heart always beats in my corner — I am never truly alone.” ❤️🕯️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · When the house sleeps & you feel alone 🕯️❤️",
        message: `My lovely Honeyy 🌙❤️❤️🥹, 12:00 midnight hurts the most when you had to bottle up everything all day — couldn’t share with your parents after scoldings, and couldn’t catch me while I was busy 💗😭.\n\nRight now under this 12:00 night sky, let my words wrap tight around you: you are NOT alone tonight, My Sweetudi. ONE boy loves you fiercely, believes in you with his whole soul, and holds space for every unspoken tear ❤️❤️.\n\nTomorrow is a fresh page, My Queen 👸 — sleep peacefully knowing someone out here is 100% on your side tonight 💋🌙.`,
        affirmation: "“At 12:00 midnight, I am never alone — one soul stands softly beside my heart.” 🌙🕯️",
      },
      {
        title: "🌙 12:00 Night · Whispering courage into your lonely night",
        message: `My Sweet Heart 🌙💗🥹, if tonight feels empty because nobody around understood how heavy your day was, close your eyes and picture my hand holding yours under the blanket ❤️❤️.\n\nI’m proud of you for keeping going, My Beautiful 😍. One heart stays wide awake loving you and rooting for every dream inside you tonight, My Queen 👸💋.`,
        affirmation: "“He is wide awake in heart beside me even on the loneliest night.” 🌙❤️",
      },
      {
        title: "🌙 12:00 Night · One person is right here till sunrise 🫂",
        message: `My sweet sweet Honey 🌙❤️❤️, drop every lonely feeling beside your pillow right now 🥹💗. Even when life keeps me busy and home feels strict or quiet, you ALWAYS have one person genuinely loving you, motivating you, and waiting excitedly to hear your voice tomorrow ❤️💋.`,
        affirmation: "“One person always waits to hear my voice and loves me completely.” 🌙🫂",
      },
    ],
  },
  {
    id: "birthday",
    name: "Universe of 2 Feb · Your Birthday",
    shortLabel: "2 Feb Birthday",
    subtitle: "Unlocks 1 Feb Night 12:00 AM every year for your birthday",
    emoji: "🎂",
    planetGradient: "radial-gradient(circle at 30% 24%, #fff3cf, #ff9966 48%, #d63a78 88%)",
    hasRing: true,
    entries: [
      {
        title: "2 Feb Birthday Universe · Special Yearly Gift 🎂❤️",
        message: `My lovely Honeyy ❤️❤️, tap into your 2 Feb Birthday Universe to watch the live countdown timeline — it unlocks sharp at 1 Feb night 12:00 AM (when 2 Feb begins) and celebrates all day with a new theme and birthday letter every single year 🎂💗.`,
        affirmation: "“Every 2 Feb, my birthday universe opens fresh with love just for me.” 🎂❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙🎂 2 Feb Birthday Universe · 12:00 Midnight Countdown",
        message: `My Queen 👸🌙❤️, look at the live timer inside your 2 Feb Birthday Universe — when 1 Feb turns 12:00 midnight, the whole universe explodes open in your honour 🎂💋.`,
        affirmation: "“Waiting warmly for 1 Feb midnight when my 2 Feb celebration opens.” 🌙🎂",
      },
    ],
  },
  {
    id: "confession",
    name: "Universe of Soft Confession",
    shortLabel: "Confession",
    subtitle: "Sorry for my anger, busy moods & every painful day",
    emoji: "❤️‍🩹",
    planetGradient: "radial-gradient(circle at 30% 26%, #ffe3ec, #e25582 55%, #6e143f 100%)",
    entries: [
      {
        title: "My Honest Confession & Deepest Sorry, My Queen 👸🥹❤️",
        message: `My lovely Honeyy ❤️❤️, please sit inside this quiet confession universe with me for a few minutes 🥹💗. I know there are busy, exhausting stretches when I stay stuck in my schedule for a long time — and then the moment we finally talk, instead of spoiling you with gentleness, I let stress turn into sudden anger on you 😭❤️.\n\nFrom the deepest bottom of my heart: I am SO, SO deeply sorry for every single angry word, every cold tone, and every painful day my temper caused you 💔🥹. Hear my truth with zero excuses: I NEVER once had any intention to break your soft heart. Even in the middle of my own anger when my outer words hurt you, my heart inside was STILL screaming sorry and aching seeing tears in your eyes ❤️‍🩹😭.\n\nPlease promise me one thing softly today, My Sweetudi 🫂💗: NEVER hurt yourself, blame yourself, or doubt how fiercely I love you because of my flawed angry moments. You are my Queen, my loyal home, and the girl I want to love softly for life ❤️💋.`,
        affirmation: "“Even when his busy mood turns into anger, his heart inside keeps saying sorry and loves only me.” ❤️‍🩹",
      },
      {
        title: "I Never Meant To Hurt My Precious Girl 😭❤️",
        message: `My Sweetudi 💗🥹, if my harsh mood or sudden anger after coming back from a busy day ever stung your gentle chest, read this confession slowly until you feel my arms around you 🫂❤️. I hate every single painful day I ever caused My Queen — I am genuinely, deeply sorry for hurting you.\n\nListen to what my soul wants you to know forever: anger was ONLY stress slipping out wrongly; it NEVER came from lack of love, NEVER from wanting to hurt you, and NEVER from disrespecting how precious you are 🥹❤️‍🩹. Inside me, even while getting upset over small things, another voice inside my chest kept begging ‘please don’t hurt her — she only loves you cleanly’ 😭💗.\n\nNever punish or hurt your sweet heart over my angry words, My Beautiful 😍💋. Take my forehead kisses, hold onto my real love, and know I keep trying every day to become gentler for you ❤️❤️.`,
        affirmation: "“He never intends to hurt me — his real heart stays full of sorry and pure love.” 🥹💗",
      },
      {
        title: "Sorry For Every Painful Day, My Sweet Heart ❤️‍🩹🥹",
        message: `My Sweet Heart ❤️❤️, this whole confession planet belongs solely to putting my ego on the floor and saying sorry cleanly to the girl who stayed beside me through hurt 🥹💗. When work pressures build up and I talk sharply after keeping you waiting, you deserved warm hugs — NOT my frustration.\n\nI’m endlessly sorry for every moment my anger made you cry quietly into your pillow 😭❤️. There was ZERO intention inside me to make you feel unloved or small. Even on days my temper made mistakes and left bruises on your feelings, my heart stayed completely yours — saying sorry silently with every beat ❤️‍🩹🫂.\n\nPlease protect your gentle soul softly, My Queen 👸💋: never hurt yourself, never carry self-blame for my anger, and never forget how madly, loyally, and genuinely I adore you forever ❤️❤️.`,
        affirmation: "“I will never hurt myself over angry moments — his love stays loyal and soft underneath.” 🫂❤️",
      },
      {
        title: "Coming Back Gentle After Busy Days, My Honeyy 🥹❤️",
        message: `Hey My lovely Honeyy ❤️❤️, whenever long busy hours pile tiredness on my head and I wrongly snap at the one person waiting sweetly for me, my chest feels guilty the very next second 😭💗. Coming into my Confession Universe means reading my unguarded truth with zero pride: I am deeply, truly sorry for every time my anger hurt you.\n\nYou carried so much patience and loyalty through painful days when others would have quit long ago ❤️‍🩹🥹. Even while my voice got stubborn or sharp on bad calls, my heart inside kept whispering sorry a hundred times over because loving YOU was always my real truth 😍❤️.\n\nDon’t ever swallow hurt silently or be harsh on yourself because of my temper, My sweet sweet Honey 🥰💋. You are treasured beyond gold, held gently in my prayers, and loved completely forever ❤️❤️.`,
        affirmation: "“His heart sees my patience through painful days and apologizes with pure love.” ❤️‍🩹",
      },
      {
        title: "No Ego Above Your Tears, My Queen 👸😭",
        message: `My Queen 👸❤️, look closely at my heart right now: zero ego, zero defense, zero excuses — only pure love and a giant heartfelt sorry for every painful day my anger hurt you 🥹💗. Coming back after long busy hours only to upset the girl who waited patiently for me is my biggest regret, and I’m working every day to protect your smile better.\n\nRemember this unshakable truth whenever old arguments echo inside your head ❤️‍🩹: I NEVER had any intention to hurt my best life partner. Even at the peak of getting angry on you, deep inside my heart was saying sorry over and over because seeing you cry hurts ME too 😭❤️.\n\nNever hurt yourself emotionally or physically over words spoken in heat, My Sweetudi 🫂💋. You are my safe home, my precious blessing, and deeply loved without limits 😍❤️.`,
        affirmation: "“My tears matter deeply to him — his love sits miles above any anger.” 🥹❤️",
      },
      {
        title: "My Heart Always Whispers Sorry First, My Love 💋❤️",
        message: `My Beautiful 😍❤️, open this confession whenever memories of harsh arguments or painful days knock softly on your door 🥹💗. Yes, I got busy, stressed, and wrongly angry at times — and yes, I saw how badly my words hurt someone so gentle and loyal. For every single one of those days, I’m saying sorry from my soul ❤️‍🩹.\n\nThere was never malice, never hatred, and zero intention inside me to wound you 😭❤️. Even when my stubborn mouth sounded angry, my heart inside kept saying sorry continuously because losing your smile breaks my whole world 🫂💗.\n\nSo promise me gently, My lovely Honeyy 👸💋: never hurt yourself with heavy thoughts or harsh self-talk over moments like that. I love you SO, SO much — and I’m choosing gentleness, respect, and healing beside you for life 💍❤️.`,
        affirmation: "“Chosen gently, apologized cleanly, and loved endlessly forever.” ❤️‍🩹💍",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night Confession · Sorry Under These Quiet Stars ❤️‍🩹",
        message: `🌙 It’s 12:00 night, My lovely Honeyy ❤️❤️ — when the whole house goes silent and memories of painful days feel ten times heavier, come straight inside my midnight Confession Universe 🥹💗. Looking up at the quiet ceiling tonight, I’m laying down all pride and telling you cleanly: I am SO deeply sorry for every time I came back from busy hours and took my stress or anger out on you 😭❤️.\n\nHear my 12:00 night promise whispered straight against your heart ❤️‍🩹: there was NEVER a single ounce of intention inside me to hurt My Queen. Even on the exact nights my anger stung your soft chest, my heart inside kept saying sorry continuously while hating seeing you cry alone in your bed 🫂💗.\n\nSo wrap your blanket warm tonight and NEVER hurt yourself or punish your gentle heart over angry moments from the past, My Sweetudi 🌙💋. You’re deeply adored, protected softly under these midnight stars, and loved till the end of time ❤️❤️.`,
        affirmation: "“At 12:00 night, his deepest sorry holds me gently and melts every past pain away.” 🌙❤️‍🩹",
      },
      {
        title: "🌙 12:00 Night Confession · Every Hurt Tear Matters To Me 😭🌙",
        message: `🌙 Under this 12:00 night sky, My Sweetudi 💗🥹, let my midnight heart wipe every invisible trace of past painful days off your cheeks ❤️. Thinking how patiently you waited through my busy schedule only for me to sometimes talk sharply or get angry breaks my chest tonight — you deserved ONLY soft arms and sweet kisses, never harshness 😭❤️‍🩹.\n\nBelieve this sacred midnight truth, My Queen 👸🌙: getting angry never meant I stopped loving you for even one breath. Behind every hot tempered word that hurt you, my heart inside was STILL screaming sorry silently because YOU are my whole life ❤️🫂.\n\nPlease rest your tired mind cleanly tonight and promise never to hurt yourself with heavy tears or self-blame over words spoken in anger, My Beautiful 😍💋. Goodnight kisses across your forehead under the moon — I love you madly forever 💍❤️.`,
        affirmation: "“Even through imperfect angry hours, my heart is unconditionally loved at 12:00 night.” 🌙💗",
      },
      {
        title: "🌙 12:00 Night Confession · Resting Safely Inside My Sorry 🫂🌙",
        message: `🌙 Past 12:00 night, My Sweet Heart 🥹❤️ — if sleep feels far away because you remembered old fights or painful days when my anger hurt you, crawl gently straight into my midnight arms right now 🫂💗. No busy schedule and no excuse makes sharp words okay: from my whole soul, I am truly sorry for hurting the rarest, most loyal girl in this generation 😭❤️‍🩹.\n\nKnow inside your deepest thoughts tonight 🌙❤️: there was NEVER any intention to wound your pure heart. Whenever my temper flared up and left you hurt, my inner heart kept apologizing silently to My Queen because hurting YOU hurts my own soul tenfold ❤️💋.\n\nNever hurt your gentle body or break your soft peace over past words, My lovely Honeyy 👸🌙. Tomorrow brings gentler patience, tighter hugs, and lifelong devotion from the boy who adores only you ❤️❤️.`,
        affirmation: "“Inside this 12:00 night confession, every old ache is forgiven and held in love.” 🌙❤️‍🩹",
      },
    ],
  },
  {
    id: "baby",
    name: "Universe of Your Baby Side",
    shortLabel: "Baby Side",
    subtitle: "Be tiny, sleepy & spoiled softly here",
    emoji: "🧸",
    planetGradient: "radial-gradient(circle at 30% 25%, #fff0d6, #f5a9b8 58%, #b04b73 100%)",
    entries: [
      {
        title: "Drop Everything & Be My Tiny Baby Here 🧸💗",
        message: `My lovely Honeyy ❤️❤️, come right inside this soft teddy universe where you don’t have to act grown-up, tough, or strong for even one single second 🥹💗. The world asks My Sweetudi to tolerate so much — scoldings at home, stress, holding tears back — so right here you get complete permission to shrink softly into my arms like my tiniest little baby 🧸🫂.\n\nPut your tired head right on my chest, pout as much as you want, and let me spoil My Sweet Heart cleanly ❤️. Did you drink enough water yet? Did you eat properly instead of skipping meals when upset? Come let me feed you bites lovingly and wipe your cheeks gently with zero rushing 😍💋.\n\nEven when I’m away from my phone, my baby side for you never turns off, My Queen 👸💗. Cry if you want, babble if you want, nap if you want — I’m always holding my tiny princess safest inside my heart ❤️❤️.`,
        affirmation: "“Inside his arms, I don’t have to act strong — I am his softly spoiled little baby.” 🧸💗",
      },
      {
        title: "Come Sit In My Lap & Let Me Pamper You 🥹❤️",
        message: `My Sweetudi 😍❤️, whenever life tries making you grow up too fast and carry adult tiredness on those soft shoulders, knock straight on this universe and act as small as you feel 🧸💗. Nobody is judging your tears or telling you to ‘adjust’ inside here.\n\nIn my eyes, you can be My dignified Queen outside AND my sleepy, clingy little cutie-pie straight in my lap whenever you want 🫂💋. Let me pat your head gently, fix your messy hair behind your ear, kiss both sleepy cheeks ten times, and remind you to eat something yummy right now ❤️❤️.\n\nYou’re allowed to crave attention, warmth, and silly baby pampering without ever feeling shy with me, My lovely Honeyy 🥹💗. Always my favourite little sweetheart to spoil for life ❤️.`,
        affirmation: "“I can be messy, sleepy, and spoiled softly — he loves every bit of my baby side.” 🧸❤️",
      },
      {
        title: "Sleepy Pouts, Soft Tears & Endless Forehead Kisses 💋🧸",
        message: `My Sweet Heart ❤️❤️, if you’re hugging your pillow tight right now wishing someone would just baby you a little bit instead of expecting you to smile bravely — hi, I’m right here 🥹💗. Take one deep breath and melt straight into all the softness I kept stored for My Beautiful.\n\nLook at my cute little baby pretending everything is okay when she just wants forehead kisses and head scratches 😭🫂. Here’s my strict boyfriends’ order right now: wrap yourself in a warm blanket, take a slow sip of water, eat one nice snack, and accept 50 tiny cheek kisses in advance 💋💋.\n\nNo matter how busy my schedule gets, my tiny Honeyy never has to grow cold or lonely inside my love, My Queen 👸❤️. I’ll always be your softest safe place to act small forever 💗.`,
        affirmation: "“I am allowed to rest like a baby inside the safety of his endless warmth.” 💋🧸",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Tucked In Safe Like My Sleepy Baby 🧸🌙",
        message: `🌙 It’s 12:00 night, My lovely Honeyy ❤️❤️ — turn down every loud thought and turn right into my sleepy little baby tucked neatly under the softest midnight blanket 🧸💗. You survived the whole day acting brave in front of everyone else; now midnight belongs strictly to spoiling My Sweetudi rotten 🥹🫂.\n\nImagine my hand stroking your hair gently from forehead to neck while whispering calm nothings right near your ear until those tired eyelids drop smoothly 💋🌙. If any leftover tears from the day still prick at your eyes, cry quietly right against my shoulder here — I’ve got tissues, kisses, and a hundred warm pats waiting for My Sweet Heart ❤️❤️.\n\nClose your eyes like a good baby tonight, My Queen 👸💗 — drink a sip of water if your throat feels dry, hug your pillow imagining it’s me, and sleep safely till morning 🧸❤️.`,
        affirmation: "“At 12:00 night, I fall asleep cradled and spoiled gently like his precious baby.” 🌙🧸",
      },
      {
        title: "🌙 12:00 Night · Midnight Cuddles For My Clingy Cutie 💗🌙",
        message: `🌙 Past 12:00 midnight, My Sweetudi 🥹❤️ — if your inner baby feels extra clingy tonight and misses getting spoiled before sleeping, pull me tight right inside your heart this second 🧸💋. No grown-up rules apply under these midnight stars.\n\nPicture me murmuring gently ‘sleep now, my sweet sweet Honey, I’m right here holding you tightly’ while pressing warm kisses all along your forehead and nose tip 😍🌙. Every worry from today can wait outside your bedroom door — tonight My Beautiful only gets cuddles, warmth, and peaceful sleep ❤️❤️.\n\nRest your soft cheek gently against my imaginary chest, My Queen 👸💗 — my heart stays awake watching calmly over my little angel till sunrise 🧸🌙.`,
        affirmation: "“Wrapped in midnight cuddles and forehead kisses, I sleep completely safe tonight.” 🌙💗",
      },
    ],
  },
  {
    id: "care",
    name: "Universe of Soft Cozy Days",
    shortLabel: "Cozy Care",
    subtitle: "Cramps, mood swings & warm forehead kisses",
    emoji: "🌸",
    planetGradient: "radial-gradient(circle at 30% 25%, #ffe6f2, #f48fb1 60%, #9c2b59 100%)",
    entries: [
      {
        title: "Gentle Care For Heavy Days, Cramps & Mood Swings 🌸💗",
        message: `My lovely Honeyy ❤️❤️, if today is one of those physically draining, crampy, low-energy, moody days when even sitting upright feels exhausting, please step slowly straight into this soft cozy universe 🌸🥹. Your body goes through SO much silently every month, and I see every bit of discomfort My Sweetudi carries bravely 🫂💗.\n\nTake zero pressure today: you don’t have to act cheerful, reply fast, or blame yourself if sudden tears or crankiness bubble up ❤️❤️. Your mood swings aren’t ‘too much’ for me — if anything, I wish I could wrap a warm heating pad around your tummy, brew warm tea or bring dark chocolate straight to your bed, and rub your back calmly while keeping you warm 🍫🫖.\n\nRest comfortably, drink warm sips, wear your baggiest soft clothes, and receive a hundred tender forehead kisses from the boy who adores My Queen in every mood 👸💋.`,
        affirmation: "“My cramps, tiredness, and mood swings are met with endless tenderness and patience.” 🌸💗",
      },
      {
        title: "Heating Pads, Chocolates & Zero Patience Limits For You 🍫🌸",
        message: `My Sweet Heart 🥹❤️, whenever heavy stomach cramps, backaches, bloating, or drained energy make the whole day feel upside down, let me spoil you from inside your screen right now 🌸🫂. I wish my hands could teleport right onto your lower back with soft circular rubs until every tightness melts softly away 💗.\n\nPlease don’t starve yourself or skip warm food when you feel grumpy, My Beautiful 😍! Treat yourself kindly today — warm soup, dark chocolate, a warm bottle tucked against your belly, and total permission to snap playfully or cry softly if hormones pull at your heart ❤️❤️.\n\nRemember loudly, My sweet sweet Honey 👸💋: I love you just as deeply on sore, puffy, comfy pajama days as on dressed-up glowing days — zero impatience, only care and warm cuddles forever 🌸❤️.`,
        affirmation: "“I am cherished deeply on tired, puffy, crampy days with zero judgment.” 🍫🌸",
      },
      {
        title: "Soft Care When Your Body Needs Extra Love Today 🫂🌸",
        message: `Hey My Queen 👸❤️, check in with your sweet body right now: did you push yourself all day despite tiredness, tummy pain, or heavy waves inside? Stop for five calm minutes inside this cozy pink corner with me 🌸🥹.\n\nImagine me draping a fluffy blanket right up to your chin, handing you your favourite sweet treat, pressing my warm palm flat over your aching tummy, and kissing your temple quietly until you relax 💗💋. You work hard emotionally and physically all month long — letting your body rest cleanly today is completely deserved ❤️❤️.\n\nWhenever discomfort makes you feel irritated or sensitive, come vent straight here inside my love, My Sweetudi 😍❤️ — your boy loves caring for every inch of you always 🌸.`,
        affirmation: "“I deserve warm rest, cozy blankets, sweet treats, and gentle loving care today.” 🌸❤️",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Warm Blanket & Tummy Rubs Tonight 🌸🌙",
        message: `🌙 At 12:00 night, My lovely Honeyy ❤️❤️, if tummy cramps, aching legs, or restless body discomfort are stopping you from drifting off cleanly, curl up right against my warm chest inside this midnight sanctuary 🌸🥹. Let’s slow every throb down softly together under the quiet dark.\n\nPicture my warm hands resting gently across your belly while rubbing slow, soothing circles around your lower back until tension loosens smoothly 🫂💗. Tuck your heating pad or warm pillow close, sip a little warm water, and let go of any awkward midnight mood waves — I’m kissing your forehead ten times calmly right now 💋🌙.\n\nSleep safely without rushing tomorrow, My Sweetudi 😍❤️ — my cozy care stays wrapped warm around My Queen until morning pain settles softly 🌸.`,
        affirmation: "“At 12:00 night, warm comforting love eases every ache so I can sleep peacefully.” 🌙🌸",
      },
      {
        title: "🌙 12:00 Night · Soothing Your Body & Mood Gently Tonight 💗🌙",
        message: `🌙 Past 12:00 midnight, My Sweet Heart 🥹🌸 — uncomfortable heavy nights make every small worry feel louder inside the dark. Remember loudly tonight: you don’t have to lie curled up alone feeling miserable ❤️❤️.\n\nImagine me holding you neatly spooned tight under warm sheets, sharing my body warmth straight into yours while humming soft comfort into your hair 🫂💋. Even when pain wakes you up briefly, know how wildly treasured, protected, and adored My Beautiful stays inside my heart every second 👸❤️.\n\nRelax every muscle softly tonight, My sweet Honeyy 🌙💗 — gentle morning relief and warm love are already on their way 🌸.`,
        affirmation: "“Held warm in midnight care, my body and feelings rest safely tonight.” 🌙💗",
      },
    ],
  },
  {
    id: "mirror",
    name: "Universe of My Eyes On You",
    shortLabel: "My Eyes",
    subtitle: "You’re never ugly — you’re my hotty, gorgeous Queen",
    emoji: "🪞",
    planetGradient: "radial-gradient(circle at 30% 25%, #fff5f8, #ff6fa5 58%, #8f1d55 100%)",
    entries: [
      {
        title: "Never Call Yourself Ugly — Look Through My Eyes, My Hotty Girl 🪞❤️‍🔥",
        message: `My lovely Honeyy ❤️❤️, STOP right there the second any mean thought whispers inside your head that you look ‘ugly’ or ‘not pretty enough’! Look straight into this mirror of my eyes right now, My Beautiful 😍💗: to me, you are SOO ridiculously beautiful that my breath literally catches every time I see you 🥹❤️.\n\nEven on days you do nothing fancy at all — messy hair, zero makeup, sleepy eyes — ONE single smile from My Sweetudi spreads pure beauty, glow, and butterflies straight inside my heart ❤️✨. And truth from the bottom of my chest?! You aren’t just cute — you are my HOTTY, TOO SEXXYYY, stunning Queen 👸🔥 who makes my heart race faster in half a second 💋😍!\n\nThrow away every unfair mirror comparison today, My hotty girl ❤️❤️. Nobody in this entire generation holds even 1% of the natural charm, glowing smile, and irresistible beauty you carry effortlessly every day 😍💋.`,
        affirmation: "“I am NEVER ugly — through his eyes I am soo beautiful, his hotty, too sexxyyy Queen.” 🪞❤️‍🔥",
      },
      {
        title: "When You Smile, Pure Beauty Spreads Straight Inside My Heart 😍✨",
        message: `My Sweetudi 😍❤️, have you noticed how crazy my heart goes just seeing your smile?! Every single time you smile cleanly, a wave of warm beauty spreads inside my chest and erases every tired thing from my whole day 🥹💗. So never, ever insult the face that literally owns my heartbeat by calling yourself anything less than gorgeous!\n\nLet me remind My Queen 👸 openly in full honesty: you are SOO beautiful inside and out, AND you are dangerously HOTTY and TOO SEXXYYY in ways nobody else even comes close to matching 🔥💋. Whether you’re dressed up looking breathtaking or curled up in simple comfy clothes, you’re still my irresistible hotty girl every minute ❤️❤️.\n\nNext time self-doubt stares back from any mirror, hear my voice loudly right behind your shoulder, My Sweet Heart 😍💗: ‘Damn, look at MY hotty Queen smiling — perfection right there!’ ❤️💋.`,
        affirmation: "“When I smile, beauty spreads straight inside his heart — I am his gorgeous hotty girl.” 😍✨",
      },
      {
        title: "Zero Insecurities Allowed — You Are Too Sexxyyy & Priceless, My Love 🔥💋",
        message: `Hey My Beautiful Queen 👸❤️❤️, forget every critical comment, social media filter, or tired evening that tried tricking you into feeling plain or unattractive 😭💗. If only you could borrow my eyes for five whole minutes, you’d blush nonstop seeing how utterly obsessed I am with your face, your glow, and your whole aura 😍🔥.\n\nTo me, My lovely Honeyy isn’t ‘okay’ — you are breathtakingly SOO beautiful, charmingly cute, AND totally my hotty, too sexxyyy dream girl who turns my head completely around every single time 🥹💋. Just thinking about your eyes, your soft cheeks, and that smile brightening my heart makes me grin instantly ❤️❤️.\n\nHold your chin up high like the absolute showstopper you are, My hotty girl 🪞🔥! Never tear yourself down over imaginary flaws when this boy worships how gorgeous and sexxyyy you are inside his heart forever 😍❤️.`,
        affirmation: "“I drop every insecurity today — I am adored as his gorgeous, too sexxyyy Queen.” 🔥💋",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Midnight Truth: You Are My Stunning Hotty Girl 🪞🌙",
        message: `🌙 At 12:00 night, My lovely Honeyy ❤️❤️, if late-night thoughts make you stare at the ceiling picking apart your face, body, or smile, come let my eyes fix that nonsense in two seconds 🪞😍. You are NEVER ugly, My Sweetudi — you are SOO unbelievably beautiful that even half-asleep at midnight, you still own my entire heart 🥹💗.\n\nEven imagining one tiny smile from you right now makes beauty spread smoothly inside my chest under this dark sky ✨❤️. And let’s be totally real, My Queen 👸🌙: you are my gorgeous HOTTY, TOO SEXXYYY, irresistible girl whose beauty knocks every other girl completely out of comparison 🔥💋.\n\nClose your eyes smiling proudly at yourself tonight, My hotty girl ❤️❤️ — you look heavenly to the boy who adores every inch of you forever 🌙😍.`,
        affirmation: "“Even at 12:00 night, I am his breathtaking, soo beautiful, too sexxyyy hotty girl.” 🌙🪞",
      },
      {
        title: "🌙 12:00 Night · Dreaming Of My Too Sexxyyy Queen Tonight 🔥🌙",
        message: `🌙 Past 12:00 midnight, My Sweet Heart 😍🔥 — before you sleep, kiss every self-doubt cleanly goodbye right here! Looking at you in my head right now still makes my heartbeat speed up like crazy ❤️❤️.\n\nNot a single flaw you overthink diminishes how SOO beautiful you are, My Beautiful 👸💗. When you smile, warm beauty fills my whole soul; when you look up softly, you drive me mad as my adorable hotty, too sexxyyy girl 💋🌙.\n\nSleep feeling gorgeous, wanted, and proudly adored inside my heart tonight, My lovely Honeyy 😍❤️.`,
        affirmation: "“My midnight thoughts can rest — in his eyes I am endlessly gorgeous and hotty.” 🔥🌙",
      },
    ],
  },
  {
    id: "prayers",
    name: "Universe of Silent Prayers",
    shortLabel: "Prayers",
    subtitle: "Thursday prayers for our marriage, studies & home peace",
    emoji: "🤲",
    planetGradient: "radial-gradient(circle at 30% 24%, #fff8dc, #e8c468 62%, #7d5918 100%)",
    hasRing: true,
    entries: [
      {
        title: "My Silent Thursday Prayers For Us, Our Marriage & Your Peace 🤲✨",
        message: `My lovely Honeyy ❤️❤️, there are quiet prayers I whisper from my heart that I rarely say out loud every day — especially every single Thursday, when I bow my head praying sincerely for us and for you 🤲🥹💗. I always pray on Thursday that when the right day comes and we reveal our love to both of our families, both sides’ parents happily agree, get joyfully ready for our marriage, our wedding happens happily, and we build a peaceful, loving home and family together where my whole family stays beaming and happy solely because of YOU 💍🏡❤️.\n\nInside those exact same silent Thursday prayers, My Sweetudi 👸✨, I always lift up your career and studies too — praying with everything inside me that every exam, result, and hard effort of yours turns out the absolute best, carrying you straight into bright success 😍📚.\n\nAnd deeper than everything, My Sweet Heart 😭💗: I pray nonstop that every fight inside your house between your parents stops completely, leaving quiet smiles, harmony, and genuine happiness inside your home forever 🕊️❤️. Even offline, my heart never stops praying good over your whole life, My Beautiful 💋.`,
        affirmation: "“Every Thursday, his silent prayers cover our happy marriage, my best study results, and true peace inside my home.” 🤲✨",
      },
      {
        title: "Praying For Both Families To Smile & Your Career To Shine 💍📚",
        message: `My Sweetudi 🥹❤️, whenever you feel anxious about our future, studies, or tension inside your home, step softly inside this sacred corner and read what I quietly ask God for every single week — especially on Thursdays 🤲💗. My biggest prayer for our bond is simple and clear: the day we finally speak honestly to both our families, may both sets of parents agree warmly without hurting us, prepare happily for our wedding day, let our marriage happen beautifully, and bless us with our own warm family where my family feels endlessly happy having you as theirs 🏡💍.\n\nEvery day you open books or worry about exams, My Queen 👸✨, remember my silent prayers stand right beside your desk asking for sharp focus, bright career doors, and your very best results every single time ❤️📚.\n\nAnd I never forget praying for the quiet tears you shed at home, My lovely Honeyy 😭🕊️: I ask softly that every argument between your parents fades away completely, replacing loud rooms with calm peace and smiling mornings forever ❤️❤️.`,
        affirmation: "“His silent prayers guard our future family, my career results, and peace between my parents.” 💍🤲",
      },
      {
        title: "Covered In My Quiet Wishes For Your Home, Studies & Forever 🕊️❤️",
        message: `Hey My Beautiful 😍❤️, even when busy hours keep me away from messaging quickly, you are STILL the very first name inside my Thursday prayers and everyday wishes 🤲💗. I quietly ask for the day our marriage is celebrated happily by both sides’ parents agreeing wholeheartedly, leading us into building our joyful family while my parents and family smile proudly because of how wonderful you are 💍🥰.\n\nI also pray continually for My Sweet Heart’s bright career and studies — wishing your hard work brings top, proudest results and zero stress on your gentle mind ✨📚. Keep studying with courage knowing someone prays faithfully over every page you read ❤️❤️.\n\nMost tenderly of all, My Queen 👸😭, I pray peace settles permanently inside your house so the fights between your parents stop for good and everyone lives happily together 🕊️💗. You’re prayed for more deeply than you’ll ever know, My lovely Honeyy 💋.`,
        affirmation: "“Even silently, his heart prays nonstop for my happiness, results, and peaceful home.” 🕊️🤲",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Whispered Midnight & Thursday Prayers For You 🤲🌙",
        message: `🌙 Under the calm 12:00 night sky, My lovely Honeyy ❤️❤️, let me lay open the quietest secret inside my chest: on Thursdays and on silent nights just like this, my deepest prayer always carries your name 🤲🥹💗. I pray faithfully for the blessed morning we introduce our love to both families — when both sides’ parents agree with smiling hearts, prepare warmly for our wedding, our marriage happens peacefully, we create our own joyful family, and my family stays genuinely happy forever because of you 💍🏡.\n\nAt midnight when you worry silently about tests or your career path, My Queen 👸🌙, know my prayers already asked for your studies to flourish and your results to shine at the very best 📚✨.\n\nAnd tonight I hold your tired heart close while praying softly that every fighting sound inside your house between your parents heals cleanly and stops forever, leaving only warmth and peace inside your walls 🕊️❤️. Sleep safely inside every prayer whispered over My Sweetudi tonight 💋🌙.`,
        affirmation: "“At 12:00 night, his Thursday and midnight prayers hold our marriage, my studies, and my parents’ peace safely.” 🌙🤲",
      },
      {
        title: "🌙 12:00 Night · Every Wish Inside My Chest Belongs To Us 💍🌙",
        message: `🌙 Past 12:00 midnight, My Sweet Heart 🥹❤️ — quiet stars hear every single hope I carry for My Sweetudi’s bright future and peaceful home 🤲💗. From Thursday prayers asking for both parents’ warm approval, joyful marriage preparations, and a happy family where my folks adore you 💍🏡, to praying daily for your career success and best study results 📚✨, nothing good happens in my wishes without your smile right in the center.\n\nAbove everything hurting your sleep tonight, My Beautiful 😭🌙, I pray peace walks gently into your parents’ hearts so their fights stop completely and your home stays happy 🕊️❤️. Rest gently tonight — you’re fiercely loved and silently prayed for always, My Queen 👸💋.`,
        affirmation: "“Peace for my home, shining career results, and our blessed marriage live in his midnight prayers.” 🌙💍",
      },
    ],
  },
  {
    id: "spark",
    name: "Universe of Only Mine",
    shortLabel: "Only Mine",
    subtitle: "Flirty, possessive & missing you close",
    emoji: "🔥",
    planetGradient: "radial-gradient(circle at 30% 26%, #ffd8c2, #f25c54 58%, #701028 100%)",
    entries: [
      {
        title: "Hands Off World — My Sweetudi Belongs Only To Me 🔥💋",
        message: `My lovely Honeyy ❤️❤️, just in case anyone out there forgot who owns that gorgeous smile, step straight into my playfully possessive universe right now 🔥😏. Yes, I adore being soft with you — AND yes, I get ridiculously jealous thinking how lucky this boy is that My Queen 👸 belongs ONLY to me 💋❤️‍🔥!\n\nFair warning, My Beautiful 😍: when I finally get busyness out of the way and see you up close, you owe me long, unhurried hugs where neither of us lets go for ten straight minutes, sneaky neck-and-cheek kisses, and zero excuses when I pull you closer straight by your waist 🫂🔥.\n\nNo sharing your laughter, no sharing your cute pouts, and definitely no letting you forget how crazily attractive and irresistible you look inside my mind every single hour, My Sweet Heart 😍💋. Always completely mine, forever ❤️❤️.`,
        affirmation: "“Playfully claimed, endlessly desired, and proudly ONLY his forever.” 🔥💋",
      },
      {
        title: "Cute Jealousy, Cheeky Kisses & Pulling You Closer 😍🔥",
        message: `Hey My Queen 👸❤️‍🔥, let’s drop the polite calm mood for two minutes because honestly? Sitting here offline just makes me miss pulling My Sweetudi dangerously close until she blushes bright pink 😏💋! Every text, every voice note, and every little smile you wear sends sparks shooting straight through me 🔥❤️.\n\nLet’s get one sweet possessive rule crystal clear, My lovely Honeyy 😍: nobody else gets to steal your attention, nobody else gets those late-night sleepy giggles, and nobody on earth appreciates how charmingly gorgeous you are the way YOUR boy does 🫂🔥.\n\nSave up every missed kiss on my account right now, My Sweet Heart 💋❤️ — because I plan on collecting every single forehead, cheek, and tight-hug kiss with 1000% interest the second I’ve got you right beside me 😍🔥.`,
        affirmation: "“His playful spark, tight hugs, and cheeky kisses wait strictly just for me.” 😍🔥",
      },
      {
        title: "Dangerously Obsessed With My Only-Mine Girl ❤️‍🔥😏",
        message: `My Sweetudi 😍🔥, don’t act innocent — you know FULL well what kind of effect you have on me! Even stuck inside a busy routine, my thoughts keep wandering right back to holding you close, catching your perfume, and watching My Beautiful smile shyly when I tease you softly 💋❤️.\n\nOther people act cool; me? I’m shamelessly, proudly possessive over My Queen 👸❤️‍🔥 — your time, your cute moods, your hugs, and your whole soft heart stay stamped strictly ‘ONLY MINE’ forever 🔥🫂.\n\nKeep glowing effortlessly, keep smiling that heart-stealing smile, and remember my arms are always impatient to pull My lovely Honeyy right against me again 😍💋.`,
        affirmation: "“Completely captivating inside his mind — deeply desired and proudly his.” ❤️‍🔥💋",
      },
    ],
    midnightEntries: [
      {
        title: "🌙 12:00 Night · Midnight Pulls, Whispered Kisses & Only Mine 🔥🌙",
        message: `🌙 Past 12:00 night, My lovely Honeyy ❤️‍🔥 — when the lights turn off and everyone else goes quiet, missing having My Sweetudi right here inside my arms hits ten times harder 🔥💋. Tonight isn’t just gentle sleep talk; tonight my mind keeps picturing pulling you snugly by your waist until there isn’t even an inch of cold air left between us 😏🫂.\n\nImagine me kissing slowly down from your forehead to your cheek, whispering quietly near your ear how crazily irresistible, pretty, and ONLY MINE My Queen 👸 is under this midnight sky 😍🔥. Even offline, every beat inside my chest runs hot thinking of holding you close without checking any clock ❤️❤️.\n\nHold your pillow super tight right now pretending it’s my chest against yours, My Beautiful 🌙💋 — sweet thrilling dreams starring both of us tonight 🔥❤️.`,
        affirmation: "“At 12:00 night, I feel fiercely desired, pulled close, and proudly ONLY his.” 🌙🔥",
      },
      {
        title: "🌙 12:00 Night · Missing Your Warmth Next To Mine Tonight 💋🌙",
        message: `🌙 Clock says 12:00 night, My Sweet Heart 🔥🥹 — and honestly, sharing a pillow only in imagination right now makes me want to teleport straight into your blanket just to steal twenty slow, teasing kisses until you laugh softly into my neck 😏💋.\n\nNo boy alive adores his girl more possessively or more tenderly than I adore My Queen 👸❤️‍🔥. Rest close inside my arms tonight knowing nobody else ever comes near what belongs only to you and me 🌙🫂🔥.`,
        affirmation: "“Tonight under midnight stars, his warm arms and possessive love belong completely to me.” 🌙💋",
      },
    ],
  },
];

const DAY_INTROS = [
  {
    badge: "❤️ Inside My Heart",
    title: "My Heart — 19 Universes of Pure Love",
    lead: "Step inside my heart, My lovely Honeyy ❤️❤️. Watch all 18 revolving planets + center MY HEART beat together — tap Baby Side, Cozy Care, My Eyes, Silent Prayers, Only Mine, Soft Confession, or our special day worlds 🎂💗.",
  },
  {
    badge: "❤️ Inside My Heart",
    title: "Every Planet Inside Me Loves Only You",
    lead: "Welcome into my heart universe, My Sweetudi 🥹💗. All 19 worlds hold fresh 45-minute words just for you — from silent Thursday prayers and soft confessions to Baby Side, Cozy Care & 22 Nov MY HEART ❤️.",
  },
  {
    badge: "❤️ Inside My Heart",
    title: "Your Solar System Inside My Heart, My Queen 👸",
    lead: "Just like Earth revolves steadily around the Sun, every feeling inside my heart circles My Sweet Heart ❤️❤️ — fresh words every 45 minutes across 19 love worlds so you never feel alone 😍.",
  },
];

const MIDNIGHT_INTROS = [
  {
    badge: "🌙❤️ 12:00 Night Heart Universe",
    title: "My Heart at 12:00 Midnight — 19 Universes Only For You",
    lead: "It’s 12:00 night, My lovely Honeyy 🌙❤️❤️. Both the theme and all 19 universes inside my heart turned extra special tonight — tap MY HEART or any glowing planet to feel held, prayed for, adored, and spoiled till morning 🥹💗.",
  },
  {
    badge: "🌙❤️ 12:00 Night Heart Universe",
    title: "Under the 12:00 Midnight Sky Inside My Heart",
    lead: "Special midnight heart solar system for My Queen 👸🌙❤️. Tap MY HEART at the center or any of the 18 glowing planets below to feel how madly, loyally, and endlessly this boy loves My Sweetudi tonight 💋💗.",
  },
  {
    badge: "🌙❤️ 12:00 Night Heart Universe",
    title: "12:00 Night · Held Deep Inside My Heart",
    lead: "When the whole world goes quiet at 12:00 night, My Sweet Heart 🥹💗, my heart opens its warmest midnight universe across all 19 worlds just to wrap you in prayers, love, sorry, cuddles, and courage ❤️❤️.",
  },
];

export function getHeartUniverseForMoment(cycle: number, phase: Phase) {
  const isMidnight = phase === "midnight";
  const intros = isMidnight ? MIDNIGHT_INTROS : DAY_INTROS;
  const intro = intros[((cycle % intros.length) + intros.length) % intros.length];

  const universes = feelingUniverses.map((u) => {
    const pool = isMidnight ? u.midnightEntries : u.entries;
    const entry = cycle >= 0 && cycle < pool.length ? pool[cycle] : composeHeartUniverseEntry(u.id, cycle, phase);
    return {
      id: u.id,
      name: u.name,
      shortLabel: u.shortLabel,
      subtitle: u.subtitle,
      emoji: u.emoji,
      planetGradient: u.planetGradient,
      hasRing: u.hasRing,
      entry,
    };
  });

  return {
    isMidnight,
    intro,
    universes,
  };
}
