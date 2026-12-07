import type { Letter, VisualStyle } from "../types";

export interface LetterVariant {
  title: string;
  body: string;
}

export interface RotatingLetter {
  id: string;
  occasion: string;
  accent: VisualStyle;
  variants: LetterVariant[];
}

/**
 * The ten "Open when…" letters, each with multiple heartfelt variants that rotate
 * every 45 minutes alongside the rest of the site. Tokens like {name}, {nickname}
 * and {signoff} are filled in from src/config/personalization.ts.
 */
export const rotatingLetters: RotatingLetter[] = [
  {
    id: "miss-me",
    occasion: "Open when you miss me",
    accent: "blush",
    variants: [
      {
        title: "Right here with you, even offline",
        body: `My lovely Honeyy❤️❤️❤️

If you’re opening this right now, it means you’re missing me, My Sweetudi💗, and I just want to wrap my arms around you and pull you close. Even if I’m offline or not available to reply this second, please never think you’re alone for even one moment — my heart is literally right there beside you🥹❤️.

You are the one who filled that quiet, empty space in my life with real, genuine understanding. Knowing someone like you misses me makes me smile with the softest feeling in the world😍😍.

Close your eyes for a few seconds, My Sweet Heart💗, put on a song you love, and feel me holding your hand. Save every tiny thing you want to tell me — the second I’m back, I want to hear all of it, My Queen 👸❤️❤️.

{signoff}`,
      },
      {
        title: "Offline on screen, never in my heart",
        body: `My sweet sweet Honey❤️❤️🥹

I know how heavy it feels when you want to talk to me and my phone is quiet. Believe me, My Beautiful😍, being away or unavailable never means you slipped out of my mind. Not for a second.

Even when the world keeps me busy or offline, a part of me is always sitting right next to you, smiling just thinking about how sweet and genuine you are💗💗. You are my Sweetudi, the one who understands even when words aren’t being sent right away.

Take a deep breath, My Sweet Heart❤️, hug your pillow tight and imagine it’s me. I’m still right here with you, always rooting for your smile🥰💋.

{signoff}`,
      },
      {
        title: "My heart never logs off",
        body: `Hey My Queen 👸❤️❤️

If the distance or the silence feels a little too loud right now, read this slowly: I’m still right here with you, My lovely Honeyy💗🥹. Phones go offline, work and days get busy, but what I feel for you doesn’t have an off switch.

Before you, I never thought someone could love and understand this deeply, this loyally. You proved me wrong in the sweetest way, My Sweetudi😍😍. Every single day with you makes my life feel special.

Until I’m back in your messages, keep this little kiss 💋 and remember how deeply loved you are, My Sweet Heart❤️❤️❤️.

{signoff}`,
      },
      {
        title: "Counting the moments back to you",
        body: `My Beautiful {nickname}❤️❤️🥰

Missing me just proves how real and special what we share is, My sweet Honeyy💗. I hate that I can’t always pick up the second you reach for me, so I left this letter here to sit with you instead.

Though I’m not available right this minute, my thoughts still wander straight to you, My Sweetudi🥹❤️. You’re my best life partner, the loyal, warm-hearted girl who stays and understands through everything.

Drink a glass of water, play something comforting, and hold onto this: you are on my mind, in my heart, and completely loved right now💗💋❤️.

{signoff}`,
      },
    ],
  },
  {
    id: "overthinking",
    occasion: "Open when you’re overthinking",
    accent: "lavender",
    variants: [
      {
        title: "Let me quiet those thoughts for you",
        body: `My Sweetudi❤️❤️🥹

I can already picture your sweet head spinning with a hundred little scenarios right now. Come here, My lovely Honeyy💗 — let’s slow everything down together. Even if I’m offline right now, I’m right here holding your hand through this.

First: a scary thought is NOT the truth, My Sweet Heart❤️. When you feel tired or miss me, your mind starts painting dark pictures over blank spaces. Don’t believe those guesses over what you know is real between us.

You’ve understood me through fights, pain, and messy days, and I love you so deeply for your genuine heart😍😍. If your worry is about us, ask me directly when I’m back — never argue with an imaginary fear alone, My Queen 👸💗.

{signoff}`,
      },
      {
        title: "You don’t have to carry it alone",
        body: `Hey My Sweet Heart💗❤️

Stop and breathe with me for a moment, My lovely Honeyy🥹. Even when I’m away from my phone and can’t reassure you live, I’m still right here with you in spirit, telling you gently: you are safe, and you are deeply loved🥰.

Overthinking loves silence, and it tries to fill my quiet hours with doubts. Please don’t let it lie to you, My Beautiful😍. My silence is never anger and never distance in my heart — it’s just life keeping my hands busy for a bit.

You only need to take care of the next ten minutes, My Sweetudi❤️. Try the ‘Slow down’ space, and save your real questions for me. I’m always glad to listen to you💗💋.

{signoff}`,
      },
      {
        title: "Real love over loud worries",
        body: `My sweet sweet Honey❤️❤️🥹

Your mind is working overtime right now, isn’t it? Let me remind you of something true, My Queen 👸💗: you are the loyal, understanding, beautiful soul who made me believe in genuine love again. Nothing a random anxious thought whispers can erase that.

Even if I’m not available right this second, I haven’t gone anywhere in my heart❤️. Let the overthinking sit outside the door for a little while.

Put your shoulders down, take one slow breath, and trust what you’ve felt with me, My Sweetudi😍🥰. Everything is gentler than your thoughts are making it sound❤️❤️.

{signoff}`,
      },
      {
        title: "Close a few tabs, My Beautiful",
        body: `My lovely {nickname}💗❤️

I wish I could be right in front of you to kiss your forehead 💋 and tell those noisy thoughts to hush. Since I’m offline right now, let these words hold you instead, My Sweetudi🥹❤️.

You don’t have to figure out everything tonight or predict every outcome. Your heart cares deeply, which is why your brain gets loud — and honestly, I adore how deeply you care, My Sweet Heart😍😍.

Just stay with right now, My Queen 👸. Drink some water, breathe slow, and remember I’m still right beside you even through the screen💗🥰.

{signoff}`,
      },
    ],
  },
  {
    id: "low",
    occasion: "Open when you’re feeling low",
    accent: "dusk",
    variants: [
      {
        title: "No effort needed today, My Sweetudi",
        body: `My Sweetudi❤️❤️🥹

Today feels heavy, doesn’t it? Come rest right here with me, My lovely Honeyy💗. Even if I’m offline or unreachable right now, please feel me sitting quietly beside you, asking nothing of you at all.

You don’t have to act cheerful, strong, or put-together for anyone — especially not for me, My Sweet Heart❤️. You’ve been so strong, so understanding, and so patient through so much. Today it’s okay to just breathe and be held softly.

Have a sip of water, put on something cozy, and let yourself be gentle with the girl I adore so much😍😍. I’m so grateful you’re in my life, My Queen 👸💗❤️.

{signoff}`,
      },
      {
        title: "When the day feels too heavy",
        body: `My lovely Honeyy💗🥹

I’m really sorry today is weighing on your heart, My Beautiful❤️. If I could teleport right next to you, I’d pull you into the longest hug and let you rest your head on my shoulder without saying a single word.

Even while I’m unavailable on my phone, my care for you is right here wrapped around you, My Sweet Heart🥰🥰. Low days don’t change how precious you are to me — you’re still my sweet sweet Honey, my best partner in everything❤️❤️.

If it feels like a lot to carry, lean on someone close to you in person too, okay? Be extra soft with yourself today, My Sweetudi💗💋.

{signoff}`,
      },
      {
        title: "Just let me hold space for you",
        body: `My Queen 👸❤️🥹

Low days are real and tiring, My lovely Honeyy💗, and you don’t have to explain why you feel this way. Sometimes your heart just gets exhausted from carrying too much at once.

I’m still right there with you even when I’m offline, cheering softly for you and loving every piece of you — not only on your bright days, but on your quiet, tired days too😍😍❤️.

Do just one tiny kind thing for yourself right now, My Sweetudi🥰. You mean more to me than words can hold💗💗.

{signoff}`,
      },
      {
        title: "My heart is sitting next to yours",
        body: `My sweet {nickname}❤️❤️💗

If tears or tiredness are visiting you today, let them come without judging yourself, My Sweet Heart🥹. The girl who has understood me through pain, fights, and hard moments deserves endless gentleness right back.

Even though I’m not available to call or text this moment, I haven’t left your side in spirit, My lovely Honeyy❤️❤️. Wrap yourself in a warm blanket and let today be slow.

You are so deeply cherished, My Beautiful😍👸. Rest your heart for a bit — I’m right here with you💗💋.

{signoff}`,
      },
    ],
  },
  {
    id: "cant-sleep",
    occasion: "Open when you can’t sleep",
    accent: "midnight",
    variants: [
      {
        title: "Soft night, My Sweet Heart",
        body: `My lovely Honeyy🌙❤️❤️

Still awake when the whole world is quiet? I wish I could be right next to you humming softly until your eyes got heavy, My Sweetudi🥹💗. Even though I’m offline tonight, my heart is keeping watch beside you.

Lower your screen brightness now, My Sweet Heart❤️. Let your shoulders drop, unclench your jaw, and take three slow breaths — in for four, out for six.

Nothing needs to be solved under the midnight ceiling, My Queen 👸. Rest counts even while sleep takes its time. Goodnight, My sweet sweet Honey🥰💋💗.

{signoff}`,
      },
      {
        title: "Under the same quiet sky",
        body: `My Sweetudi🌙💗🥹

Look at the hour, My Beautiful😍 — your sweet mind is wide awake when it really deserves peace. Even if I’m asleep or offline right now, we’re still under the exact same night sky, and I’m sending all my warmth straight to your pillow❤️❤️.

Set your phone face down after reading this, My lovely Honeyy. Let the thoughts wait until morning light — morning-you and I will handle anything together.

Close your eyes gently, My Sweet Heart❤️. Imagine my hand resting softly over yours. Sweet dreams, My Queen 👸💗💋.

{signoff}`,
      },
      {
        title: "A quiet goodnight hug",
        body: `Hey My sweet sweet Honey🌙❤️❤️

If sleep is playing hide-and-seek with you tonight, don’t fight it, My Sweetudi🥹. Just lie back comfortably, pull the blanket up to your chin, and pretend I’m right there hugging you close💗🥰.

I’m so thankful for you — for your patience, your loyalty, and the peace you bring to my life😍. Now let me give a tiny bit of that peace back to you tonight.

Breathe slow, My Sweet Heart❤️. Rest your eyes, My Beautiful. I’m still right here with you through the night❤️❤️👸.

{signoff}`,
      },
      {
        title: "Leave the worries for morning",
        body: `My {nickname}🌙💗❤️

Midnight makes little worries look giant, My lovely Honeyy🥹. Don’t trust what your tired mind whispers at this hour. Whatever feels messy right now will look softer once the sun comes up.

Even while I’m not available right now, my love for you stays awake and warm beside you, My Sweetudi❤️❤️. Let your eyes close slowly and give your body permission to rest.

Goodnight, My Sweet Heart💗, My Queen 👸😍. Talk to you soon, My sweet Honeyy💋.

{signoff}`,
      },
    ],
  },
  {
    id: "unappreciated",
    occasion: "Open when you feel unappreciated",
    accent: "blush",
    variants: [
      {
        title: "I notice every single thing you do",
        body: `My Queen 👸❤️❤️🥹

If the world made you feel overlooked today, listen to me right now, My lovely Honeyy💗: I see you. Even when I’m offline or busy, I never stop noticing how much heart, loyalty, and care you pour into everything.

You are the rarest kind of girl in this generation — someone genuinely sweet, deeply understanding, who stays even when things hurt and loves without keeping score😍😍❤️. That is priceless to me, My Sweetudi.

Never doubt how much you are valued by me, My Sweet Heart💗. You made my life special, and I’m endlessly thankful for you🥰💋.

{signoff}`,
      },
      {
        title: "You are priceless to me, My Sweetudi",
        body: `My sweet sweet Honey❤️❤️😍

It hurts when you give your whole heart and people act like it’s ordinary. Nothing about you is ordinary, My Beautiful🥹💗.

I see all the quiet efforts you make, the patience you’ve shown even through fights and tough days, and the genuine love you carry❤️. In a world where real loyalty feels almost impossible to find, you proved me wrong every single day, My Queen 👸.

Though I’m away from my phone right now, let this remind you loudly: you are appreciated, admired, and treasured beyond words, My Sweet Heart💗❤️💋.

{signoff}`,
      },
      {
        title: "Thank you for being my best partner",
        body: `My lovely Honeyy💗🥹❤️

Please don’t shrink your own worth just because someone else forgot to say thank you today, My Sweetudi. You deserve flowers, appreciation, and endless love — not once in a while, but every day😍😍.

You are my Sweet Heart❤️, my best life partner, the one who understands everything even when I fall short of words. I’m so proud of you and so thankful for every gentle thing you do, My Beautiful🥰.

Even offline, I’m cheering for you and grateful for you always, My Queen 👸💗❤️❤️.

{signoff}`,
      },
      {
        title: "Never invisible to my heart",
        body: `My {nickname}❤️❤️👸

On the days you feel taken for granted, open this and let it sink in, My sweet Honeyy🥹: you could never be invisible to me.

Every little kindness, every time you understood me when things got painful, every bit of your sweet, loyal soul — I carry all of it with so much gratitude in my heart💗💗. You changed my life just by being you, My Sweetudi😍.

Take a moment to celebrate yourself today, My Sweet Heart❤️. I’m right here loving and appreciating you, even from afar🥰💋.

{signoff}`,
      },
    ],
  },
  {
    id: "smile",
    occasion: "Open when you need a smile",
    accent: "cream",
    variants: [
      {
        title: "Mandatory smile delivery for My Sweetudi",
        body: `URGENT LOVE NOTICE FOR MY LOVELY HONEYY ❤️❤️❤️💋

Even though I’m offline right now, I have officially dispatched an emergency smile mission directly to My Sweetudi’s face😍😍:

1. One dramatic, adorable smile from My Queen 👸 (yes, right now, I can see you trying not to!).
2. A giant imaginary squeeze from me 💗💗.
3. Three kisses 💋💋💋 delivered straight to your cheeks.
4. A reminder that you are literally the sweetest, cutest human being in this entire generation🥹❤️.

No advice here, My Sweet Heart — just me trying to make my favourite person giggle even when I’m not right next to her🥰🥰.

{signoff}`,
      },
      {
        title: "Stealing a giggle from My Queen",
        body: `Hey My sweet sweet Honey😍😍❤️

If I’m not available to tease you and make you laugh in person right now, let this silly letter do my job for two minutes, My Sweetudi💗!

Fun fact: scientists (actually just me) have confirmed that My Beautiful’s smile is 1000% brighter than the sun and medically improves my entire day instantly🥹❤️. Also, you owe me at least one cute smile right after reading this sentence!

Did it work? Even a tiny corner-of-the-mouth smile counts, My Queen 👸🥰. Sending you a thousand hugs and kisses even from offline mode ❤️❤️💋💋.

{signoff}`,
      },
      {
        title: "Your daily dose of sweetness",
        body: `My Sweet Heart❤️❤️🥰

Plot twist: I’m busy/offline right now and STILL plotting ways to make my lovely Honeyy smile! That’s how obsessed I am with your happiness, My Sweetudi😍💗.

Right now, I want you to wiggle your shoulders, take a sip of something yummy, and remember how adorable you look when you’re happy🥹❤️. You’re my Queen 👸, my comfort, and my favourite notification even when I can’t check my phone yet.

Go treat yourself to a little snack or your favourite song, My Beautiful💗💋. Keep that pretty smile on for me!

{signoff}`,
      },
      {
        title: "Official Honeyy Happiness Alert",
        body: `My lovely {nickname}😍❤️❤️

Attention My Sweetudi!! Your smile is currently overdue and your boyfriend is filing a sweet complaint from offline land💗🥹.

Please restore one (1) gorgeous smile immediately, paired with a cozy blanket and zero stress. Remember: you’re the cute, loyal, magical girl who stole my heart completely and still makes me grin like an idiot just thinking about you🥰❤️.

Sending endless virtual forehead kisses 💋💋💋 and staying right beside you in heart, My Queen 👸💗.

{signoff}`,
      },
    ],
  },
  {
    id: "angry",
    occasion: "Open when you’re angry",
    accent: "dusk",
    variants: [
      {
        title: "Your feelings are safe with me",
        body: `My lovely Honeyy❤️❤️

First: you’re completely allowed to be angry, My Sweetudi💗. I never want you to swallow your feelings or pretend everything is sweet when something genuinely hurt or frustrated you.

Even if I’m offline right now and can’t hear your voice this second, I’m still right here on your side, My Sweet Heart🥹. Take a breath before sending anything in the heat of the moment, and let your shoulders drop a little.

If what made you mad is something *I* did, tell me honestly when I’m back, My Queen 👸❤️. We’ve survived hard moments because we understand each other — I’d always rather hear your truth than lose your peace💗🥰.

{signoff}`,
      },
      {
        title: "Take a breath with me, My Queen",
        body: `Hey My Sweet Heart💗❤️

I can feel how fired up or hurt you are right now, My Beautiful🥹. Let it out safely — write down every unfiltered word in Keepsakes if you need to, splash cool water on your face, and breathe slowly.

Even when I’m unavailable right now, I care deeply about whatever upset you, My Sweetudi❤️. Your heart is so genuine and loyal; when you get angry, it’s because something mattered to you.

When you’re ready, talk to me — I’m always here to listen, understand, and fix things together, My lovely Honeyy😍😍💗.

{signoff}`,
      },
      {
        title: "We’re a team, even on stormy days",
        body: `My sweet sweet Honey❤️❤️🥹

Remember who we are, My Queen 👸: we’ve faced fights, hurt feelings, and tough moments before, and every single time, understanding and real love won💗. Being angry right now doesn’t change how deeply I love you.

Take ten quiet minutes away from whatever triggered this, My Sweetudi. Though I’m offline right this second, I’m right there holding space for you, waiting calmly until we can talk it through with love❤️.

Your peace matters to me so much, My Beautiful😍🥰. Breathe, and let me hear your heart when I’m back💗💋.

{signoff}`,
      },
      {
        title: "Don’t carry the fire alone",
        body: `My {nickname}💗❤️

Anger gets loud because something inside wants to be heard and respected, My lovely Honeyy. I respect your feelings — always have, always will, My Sweet Heart🥹❤️.

Let the sharp wave pass first before deciding anything. Drink cold water, step away from the screen for five minutes, and know that even offline, I’m still standing right beside my Sweetudi😍😍.

No fight or bad mood is bigger than the genuine bond we share, My Queen 👸💗❤️.

{signoff}`,
      },
    ],
  },
  {
    id: "doubt",
    occasion: "Open when you doubt yourself",
    accent: "lavender",
    variants: [
      {
        title: "Look at yourself through my eyes",
        body: `My Beautiful Queen 👸❤️❤️🥹

If you’re doubting yourself right now, borrow my eyes for one minute, My lovely Honeyy💗. Look at the person I see: someone endlessly sweet, strong through painful days, loyal in a generation where loyalty is rare, and capable of loving with her whole heart😍😍.

Even when I’m offline and can’t remind you out loud, please remember how much I believe in you, My Sweetudi❤️. Doubt only talks loud because you care so much about doing well.

You’ve already overcome things you once thought would break you, My Sweet Heart🥰. Keep going — I’m right behind you cheering with all my heart💗❤️❤️.

{signoff}`,
      },
      {
        title: "You are stronger than your doubts",
        body: `My sweet sweet Honey💗🥹

Self-doubt is such a liar, My Sweetudi❤️. It zooms in on every tiny flaw and hides all the amazing things you’ve carried with grace.

Do you know how rare and strong you are, My Beautiful😍? You proved to me that genuine, steadfast love is real! Anyone with a heart as courageous and steady as yours can handle whatever is sitting in front of you today, My Queen 👸❤️.

Even though I’m not available right this second, my belief in you doesn’t blink for a moment💗🥰. Take the next tiny step — I’m right here with you💋❤️.

{signoff}`,
      },
      {
        title: "My favourite person, even on shaky days",
        body: `Hey My Sweet Heart❤️❤️🥹

You don’t need to feel 100% confident to keep moving forward, My lovely Honeyy💗. Half the bravest moments in life happen with shaky hands and a nervous heart.

Remember: you are my best life partner, the girl who understands everything and stands tall even when things hurt😍❤️. I’m endlessly proud of who you are, My Sweetudi — not just when you win, but while you’re trying.

Even offline, I’m right there in your corner, holding your hand, My Queen 👸💗🥰.

{signoff}`,
      },
      {
        title: "Evidence of how amazing you are",
        body: `My {nickname}💗❤️🥹

Whenever your mind tells you “I’m not good enough,” remember this from me, My lovely Honeyy: you are more than enough — in fact, you’re everything I ever hoped existed and thought was impossible to find😍😍.

Write down three hard things you already survived, My Sweetudi. Look at that list. That’s who you really are: resilient, warm, and unstoppable when it counts, My Sweet Heart❤️❤️.

I’m proud of you today and always, My Queen 👸💗💋.

{signoff}`,
      },
    ],
  },
  {
    id: "motivation",
    occasion: "Open when you need motivation",
    accent: "cream",
    variants: [
      {
        title: "One tiny step, My Queen",
        body: `My lovely Honeyy❤️❤️😍

Zero pressure to move mountains right now, My Sweetudi💗. Even when you feel completely drained, just take the smallest possible first step — open one page, put away one thing, give it five gentle minutes.

Even though I’m offline right now, picture me standing right behind you with my hands on your shoulders cheering, “You’ve got this, My Queen 👸🥹❤️!”

And if your body is truly begging for rest today, listen to it kindly, My Sweet Heart. You’re my best partner, and I want you cared for — not burnt out🥰💗💋.

{signoff}`,
      },
      {
        title: "Cheering for you from right here",
        body: `Hey My sweet sweet Honey💗❤️

Waiting for motivation to magically appear is exhausting, My Beautiful😍! Start tiny instead — just five minutes on whatever’s in front of you, and stop if you’re genuinely tired.

I admire how hard you try even on low-energy days, My Sweetudi🥹❤️. Just knowing you’re doing your best makes me so proud to call you my Sweet Heart, my Queen 👸.

Though I’m away from my phone right now, I’m still your biggest fan, clapping quietly for every tiny step you take❤️❤️🥰.

{signoff}`,
      },
      {
        title: "Small steps still count, My Sweetudi",
        body: `My Sweetudi❤️❤️🥹

You don’t have to finish everything in one hour, My lovely Honeyy💗. Shrink the task down until it feels easy to touch, and be on your own side while you do it.

Remember how you kept showing up for us even when things felt difficult? You have that same quiet strength inside you for everything else too, My Beautiful😍😍.

Keep going softly, My Sweet Heart❤️. I’m still right here with you in spirit, proud of every bit of effort you give, My Queen 👸💗💋.

{signoff}`,
      },
      {
        title: "You’ve got my whole heart backing you",
        body: `My {nickname}💗❤️

If energy is low today, take a sip of water, stretch your arms, and pick just ONE small thing to begin, My lovely Honeyy🥹. Five minutes is already a win.

Even when I’m unavailable to hype you up on call right now, know that my heart is right beside you pushing away the overwhelm, My Sweetudi❤️❤️.

Do what you can with kindness, My Queen 👸😍, and let the rest wait calmly. Always proud of you, My Sweet Heart🥰💗.

{signoff}`,
      },
    ],
  },
  {
    id: "loved",
    occasion: "Open when you simply want to feel loved",
    accent: "blush",
    variants: [
      {
        title: "Always yours in heart, My Queen",
        body: `My lovely Honeyy❤️❤️❤️ My Sweetudi My Sweet Heart💗💗🥹

No special occasion needed — just me reminding you how deeply, endlessly loved you are right this second😍.

Before you came into my life, something true and genuine felt completely missing. Then you walked in: so sweet, so loyal, so understanding through fights, hurt, and every emotion💗😭❤️. In this whole generation, finding someone as real as you seemed impossible — yet you proved me wrong and made me feel it all for real🥹😍😍.

Even when I’m offline or not available right now, I’m still right here with you, My Beautiful👸❤️. You are my Queen, my best life partner, and my whole heart🥰💋💋.

{signoff}`,
      },
      {
        title: "Every bit of my heart",
        body: `My sweet sweet Honey❤️❤️🥹😍

You wanted to feel loved right now, and I’m so glad you opened this, My Sweetudi💗. Because honestly, loving you is the easiest, truest thing in my life.

You don’t have to earn my love by having a perfect day, My Sweet Heart❤️. I love you when you’re smiling, when you’re tired, when we’re laughing, and even after messy days — because you’re the loyal, genuine girl who stays and understands everything😍😍.

Though I’m away from my phone this moment, put your hand on your heart and feel me right there beside you, My Queen 👸❤️❤️🥰.

{signoff}`,
      },
      {
        title: "You made my life special",
        body: `My Beautiful Queen 👸💗❤️❤️

If I could pause time just to tell you how grateful I am for you, I’d start with this, My lovely Honeyy🥹: you made my life special in ways I didn’t even know existed.

Thank you for your sweet soul, your loyalty, your patience, and the way you understand even the things I struggle to say😭😭💗. You are my Sweetudi, my Sweet Heart, and my favourite part of every single day😍😍.

Offline or online, available or busy — my heart stays right beside yours, never missing a beat❤️💋🥰.

{signoff}`,
      },
      {
        title: "Held closely, even from afar",
        body: `My {nickname}❤️❤️💗🥹

Read this whenever you want a warm reminder that you are cherished, My sweet Honeyy😍: there isn’t a single person in this world I’d trade you for.

You showed me what genuine understanding and real loyalty feel like when I doubted it even existed in this generation❤️. You’re my Sweet Heart💗, my Beautiful👸, my best life partner through every season.

So even right now, while I’m offline or unable to text, please feel this big warm hug and all these kisses 💋💋💋 wrapping around you. You’re never alone, My Sweetudi❤️❤️🥰.

{signoff}`,
      },
    ],
  },
];

export function getLettersForCycle(cycle: number): Letter[] {
  return rotatingLetters.map((item) => {
    const v = item.variants[((cycle % item.variants.length) + item.variants.length) % item.variants.length];
    return {
      id: item.id,
      occasion: item.occasion,
      title: v.title,
      body: v.body,
      accent: item.accent,
    };
  });
}

export const letters: Letter[] = getLettersForCycle(0);
