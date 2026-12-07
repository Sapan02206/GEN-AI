import type { Phase } from "../logic/time";
import type { Letter, VisualStyle } from "../types";
import { composeLetter } from "./loveEngine";

export interface LetterVariant {
  title: string;
  body: string;
}

export interface RotatingLetter {
  id: string;
  occasion: string;
  accent: VisualStyle;
  variants: LetterVariant[];
  midnightVariants: LetterVariant[];
}

/**
 * The ten "Open when…" letters.
 * - Daytime / evening rotates through 8 distinct loving variants per letter (80 total)
 *   so she doesn't see repeats every 45 minutes.
 * - At 12:00 night (`phase === "midnight"`), each letter switches to special 12:00 AM
 *   midnight love variants (30 total) written specifically for the late night hours.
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

If you’re opening this right now, it means you’re missing me, My Sweetudi💗, and I wish I could pull you straight into a tight hug. Even if I’m offline or not available to reply this second, never think you’re alone — my heart is right there beside you🥹❤️.

Before you, something true and gentle was missing from my life. Knowing someone like you misses me makes me smile with the softest feeling in the world😍😍.

Put on a song you like, take a deep breath, and feel me holding your hand, My Queen 👸❤️❤️.

{signoff}`,
      },
      {
        title: "Offline on screen, never in my heart",
        body: `My sweet sweet Honey❤️❤️🥹

I know how quiet it feels when you want to talk to me and I’m away from my phone. Believe me, My Beautiful😍, being busy never means you slipped out of my mind for even one second.

Even while I’m unavailable, a part of me is always sitting next to you, smiling just thinking about how sweet and genuine you are💗💗.

Hug your pillow tight and pretend it’s me, My Sweet Heart❤️. I’m still right here with you, always loving you🥰💋.

{signoff}`,
      },
      {
        title: "My heart never logs off",
        body: `Hey My Queen 👸❤️❤️

If the silence feels a little too loud right now, read this slowly: I’m still right here with you, My lovely Honeyy💗🥹. Phones go offline and days get busy, but my love doesn’t have an off switch.

You proved to me that genuine, loyal love is real in this generation, My Sweetudi😍😍. Every day with you makes my life special.

Keep this little kiss 💋 until I’m back in your messages, My Sweet Heart❤️❤️❤️.

{signoff}`,
      },
      {
        title: "Counting the moments back to you",
        body: `My Beautiful {nickname}❤️❤️🥰

Missing me only shows how real what we have is, My sweet Honeyy💗. I left this letter here to sit with you whenever I can’t pick up right away.

Though I’m offline right this minute, my thoughts keep wandering straight back to you, My Sweetudi🥹❤️. You’re my best life partner — the loyal girl who understands everything.

Drink some water and hold onto this: you are deeply loved right now💗💋❤️.

{signoff}`,
      },
      {
        title: "Closer than any screen",
        body: `My Sweetudi❤️❤️😍

Distance and busy hours can keep my phone quiet, My lovely Honeyy💗, but they can never move me away from your heart.

Whenever you miss me, look at how much love I tucked inside this space just for you🥹. You’re my Sweet Heart, my comfort, and my favourite person in the entire world❤️.

Smile softly for me — I’m coming right back to you as soon as I’m free🥰💋.

{signoff}`,
      },
      {
        title: "A warm hug waiting here",
        body: `My Queen 👸💗❤️

I hate making my Sweetudi wait for a reply when she’s missing me🥹. So while I’m tied up right now, let these words wrap around you like my arms.

You made my life feel full and special in ways nobody else ever could, My Beautiful😍😍. Even on quiet offline hours, you mean everything to me.

Save all your little stories for me — I can’t wait to hear every single one, My lovely Honeyy❤️❤️💋.

{signoff}`,
      },
      {
        title: "In my thoughts all day",
        body: `My Sweet Heart❤️❤️🥹

Even when I’m away and can’t text, your name still pops into my head and makes me smile out of nowhere, My sweet sweet Honey💗.

That’s what happens when you find someone genuinely sweet and loyal in this generation — someone like My Queen 👸😍😍.

Be gentle with yourself until we talk next, My Sweetudi. My heart is right beside yours❤️🥰.

{signoff}`,
      },
      {
        title: "Never truly apart",
        body: `My lovely Honeyy💗❤️

Missing someone you love is a soft little ache, My Beautiful🥹. I wish I could drop everything and hug you right this second.

Remember how we’ve always understood each other even through distance, fights, and tough days? Nothing changes that, My Sweetudi❤️❤️.

Stay cozy, play your favourite music, and feel my love sitting right next to you, My Sweet Heart😍💋.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Missing me under the moon",
        body: `My lovely Honeyy🌙❤️❤️❤️

It’s past 12:00 night, and if you’re missing me in the quiet dark right now, My Sweetudi🥹💗, come rest straight inside my heart.

Midnight makes everything feel deeper and quieter, doesn’t it? Even if I’m offline or sleeping tonight, my love is wide awake wrapping itself around you like a warm blanket❤️❤️.

Look at the dark ceiling and imagine my hand holding yours gently, My Sweet Heart😍. You are my Queen 👸, my midnight comfort, and my whole world. Close your eyes knowing I’m right beside you all night💋🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · My heart stays awake with you",
        body: `My Sweetudi🌙💗🥹

If it’s 12:00 night and you wish I was texting you right now, My Beautiful❤️, please feel how close I am to you in spirit.

You’re the loyal, sweet girl who proved to me that real understanding exists — and on quiet nights like this, I feel even more thankful for you😍😍.

Put your phone down softly after this, My sweet sweet Honey❤️. Imagine me kissing your forehead 💋 and staying right next to your pillow until morning, My Queen 👸💗.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Never lonely in the dark",
        body: `My Sweet Heart🌙❤️❤️

No matter how late the clock gets tonight, My lovely Honeyy🥹, you are not alone under this sky.

Even while I’m unavailable at 12:00 night, my thoughts and prayers sit right beside your bed keeping you safe and warm💗🥰. You made my life special in ways I’ll never stop thanking you for.

Hug your blanket close, My Sweetudi😍, and pretend it’s me holding you tight till sunrise💋❤️.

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

I can picture your sweet head spinning with a hundred scenarios right now. Come here, My lovely Honeyy💗 — let’s slow everything down together. Even if I’m offline right now, I’m holding your hand through this.

A scary thought is NOT the truth, My Sweet Heart❤️. When you feel tired or miss me, your mind paints dark pictures over empty spaces. Don’t trust anxious guesses over what is real between us.

You’ve understood me through fights and pain, and I love your genuine heart deeply😍😍. Ask me directly when I’m back — never fight an imaginary fear alone, My Queen 👸💗.

{signoff}`,
      },
      {
        title: "You don’t have to carry it alone",
        body: `Hey My Sweet Heart💗❤️

Stop and breathe with me for a second, My lovely Honeyy🥹. Even when I’m away from my phone and can’t reassure you live, I’m right here telling you gently: you are safe, and you are deeply loved🥰.

Overthinking tries to fill my quiet hours with doubts, My Beautiful😍. My silence is never anger — it’s just life keeping my hands busy for a bit.

Take care of only the next ten minutes, My Sweetudi❤️. Try the ‘Slow down’ page, and ask me any real question when I return💗💋.

{signoff}`,
      },
      {
        title: "Real love over loud worries",
        body: `My sweet sweet Honey❤️❤️🥹

Your brain is working overtime right now, isn’t it? Let me remind My Queen 👸💗 of what is true: you are the loyal, understanding, beautiful girl who made me believe in real love again. No anxious thought can change that.

Even if I’m unavailable right this second, I haven’t gone anywhere in my heart❤️.

Drop your shoulders, take one slow breath, and trust what you’ve felt with me, My Sweetudi😍🥰.

{signoff}`,
      },
      {
        title: "Close a few tabs, My Beautiful",
        body: `My lovely {nickname}💗❤️

I wish I could kiss your forehead 💋 and tell those noisy thoughts to hush. Since I’m offline right now, let these words hold you instead, My Sweetudi🥹❤️.

You don’t need to solve everything today or predict every tomorrow. Your heart cares deeply, which is why your mind gets loud — and I adore how deeply you care, My Sweet Heart😍😍.

Drink water, breathe slow, and remember I’m right beside you, My Queen 👸💗🥰.

{signoff}`,
      },
      {
        title: "Stop guessing, My Sweetudi",
        body: `My lovely Honeyy❤️❤️

When your thoughts start inventing worst-case stories while I’m offline, pause right here, My Sweetudi🥹💗.

Remember how many times we worked through hard conversations and came out closer? You don’t need to guess what’s in my heart — my heart is completely yours, My Beautiful😍.

Park the worry in the journal for now and breathe easily, My Queen 👸❤️💋.

{signoff}`,
      },
      {
        title: "A gentle pause for your mind",
        body: `Hey My Queen 👸💗

Loud thoughts lie when you’re exhausted, My sweet Honeyy🥹. Just because a worry keeps repeating doesn’t make it real.

Look at the truth you already know: I’m thankful for you, I adore your loyal soul, and you make my life special ❤️❤️.

Let the noisy thoughts pass like clouds while I sit gently beside you, My Sweet Heart😍😍.

{signoff}`,
      },
      {
        title: "Breathe past the what-ifs",
        body: `My Beautiful {nickname}🥹❤️

Every time a ‘what if’ scares you today, replace it softly with: ‘what if he loves me even more than I think?’ Because I truly do, My Sweetudi💗🥰.

Even when I can’t answer messages immediately, my care for you stays steady and warm❤️❤️.

Unclench your jaw, take three slow breaths, and feel safe with me, My lovely Honeyy💋.

{signoff}`,
      },
      {
        title: "Your peace matters to me",
        body: `My Sweet Heart❤️💗

Don’t let overthinking steal the peace you deserve today, My Queen 👸🥹. You’re carrying enough without fighting imaginary problems too.

Whenever you doubt anything between us while I’m offline, save the question for me — I’d always rather talk with love than have My Sweetudi hurting silently😍😍.

Rest your mind a little right now, My sweet sweet Honey❤️❤️💋.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Don’t trust midnight worries",
        body: `My Sweetudi🌙❤️❤️🥹

It’s 12:00 night, and late-night brains love turning small worries into giant monsters, My lovely Honeyy💗. Please don’t listen to what your tired mind whispers after midnight.

Right now at 12:00 night, here is the only fact that matters: you are my loyal Queen 👸, my best life partner, and I adore you deeply❤️❤️.

Put those loud thoughts down beside your bed until morning light, My Sweet Heart😍. Even offline tonight, I’m holding your hand through the dark💋🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Hush that busy head",
        body: `My lovely Honeyy🌙💗🥹

Still awake overthinking at 12:00 night, My Beautiful❤️? Come rest your head right against my heart for a minute.

Nothing gets fixed cleanly at midnight — everything looks ten times scarier in the dark. Whatever feels heavy right now, we’ll face it gently together in daylight😍😍.

Breathe in slowly, drop your shoulders, and trust my love tonight, My Sweetudi👸❤️💋.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Safe in my heart tonight",
        body: `My sweet sweet Honey🌙❤️❤️

When 12:00 night brings lonely or anxious thoughts, remember who stood beside me through pain and fights and proved real love is true — YOU, My Queen 👸💗🥹.

No midnight doubt is stronger than the bond we built. Let your mind rest tonight, My Sweet Heart🥰. I’m still right here with you till morning❤️💋.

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

Today feels heavy, doesn’t it? Come rest right here with me, My lovely Honeyy💗. Even if I’m offline or unreachable right now, feel me sitting quietly beside you, asking nothing of you at all.

You don’t have to act cheerful or strong — especially not for me, My Sweet Heart❤️. Today it’s okay to just breathe and be held softly.

Drink a sip of water and be gentle with the girl I adore so much😍😍, My Queen 👸💗❤️.

{signoff}`,
      },
      {
        title: "When the day feels too heavy",
        body: `My lovely Honeyy💗🥹

I’m sorry today is weighing on your heart, My Beautiful❤️. If I could teleport next to you right now, I’d pull you into the longest hug and let you rest on my shoulder without a single word.

Even while I’m unavailable, my care wraps around you, My Sweet Heart🥰🥰. Low days don’t shrink how precious you are to me.

Be extra soft with yourself today, My Sweetudi💗💋.

{signoff}`,
      },
      {
        title: "Just let me hold space for you",
        body: `My Queen 👸❤️🥹

Low days are real and exhausting, My lovely Honeyy💗, and you don’t have to explain why you feel heavy.

I’m still right there with you even offline, cheering softly and loving every piece of you — not only on bright days, but on quiet, tired days too😍😍❤️.

Do just one tiny kind thing for yourself right now, My Sweetudi🥰💗.

{signoff}`,
      },
      {
        title: "My heart is sitting next to yours",
        body: `My sweet {nickname}❤️❤️💗

If tears or tiredness visit today, let them come without judging yourself, My Sweet Heart🥹. You’ve understood me through pain and hard moments — you deserve endless gentleness right back.

Even though I’m not available to call this moment, I haven’t left your side in spirit, My lovely Honeyy❤️❤️.

Wrap up warm and rest your heart — I’m right here with you, My Beautiful😍👸💗💋.

{signoff}`,
      },
      {
        title: "Softness for My Beautiful",
        body: `My Beautiful 😍❤️

Some days take all your energy just to exist, My Sweetudi🥹💗. On those days, remember you never have to impress me or earn my love.

You’re already my Queen 👸, my best partner, and my favourite person — even wrapped in a blanket doing nothing at all❤️❤️.

Take things one tiny breath at a time, My lovely Honeyy🥰💋.

{signoff}`,
      },
      {
        title: "Even heavy days pass, My Queen",
        body: `Hey My Sweet Heart💗🥹

When your mood drops low and everything feels grey, lean gently on what’s true: you are deeply loved by someone who values every piece of your heart❤️.

Even offline right now, I’m wishing I could hold your face in my hands and kiss away the sadness, My sweet Honeyy💋😍.

Please rest and take care of yourself for me today, My Sweetudi❤️❤️.

{signoff}`,
      },
      {
        title: "Zero pressure from me",
        body: `My lovely Honeyy❤️❤️🥹

You don’t need to reply fast, smile for anyone, or fix everything today, My Queen 👸💗.

Let the world slow down for an hour while you rest. Thank you for always being so strong and loyal — today let me be the quiet comfort holding you, My Beautiful😍😍❤️.

{signoff}`,
      },
      {
        title: "Still my brightest blessing",
        body: `My sweet sweet Honey💗❤️

A sad or tired day doesn’t make you weak, My Sweetudi🥹. It just means your gentle heart carried a lot recently.

If it feels bigger than you can carry alone, talk to someone close in person too, okay? And know that even offline, my whole heart is wrapping you in love, My Sweet Heart👸❤️❤️🥰.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Holding you through late sadness",
        body: `My lovely Honeyy🌙❤️❤️🥹

Feeling low at 12:00 night hurts extra quietly, My Sweetudi💗. Wish I was right beside your bed pulling you onto my chest so you wouldn’t have to cry or feel heavy alone.

Even though I’m offline at midnight, please feel my love wrapped all around you right now❤️❤️. You mean everything to me, My Sweet Heart😍.

Let tomorrow look after itself. Tonight at 12:00, just rest softly in my love, My Queen 👸💋💗.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · You don’t have to be strong tonight",
        body: `My Sweetudi🌙💗😭

If today ended heavy and it’s already 12:00 night, let go of holding everything together, My Beautiful❤️.

You have understood my pain, stood beside me through fights, and loved me loyally — tonight let me quietly hold your heart in return🥹💗.

Close your eyes softly, My sweet sweet Honey🥰. Tomorrow brings fresh light, and I’m right beside you through the night❤️❤️💋.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Soft warmth in the dark",
        body: `My Queen 👸🌙❤️

Midnight sadness lies by making you feel small and alone, My lovely Honeyy🥹. Never believe that for a second — you’re the brightest, most precious part of my life💗.

Even offline at 12:00 night, I’m sending a quiet, endless hug straight to your heart😍😍. Rest gently tonight, My Sweet Heart❤️💋.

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

Still awake when the world is quiet? I wish I could be right next to you until your eyes got heavy, My Sweetudi🥹💗. Even though I’m offline tonight, my heart is keeping watch beside you.

Lower your screen brightness now, My Sweet Heart❤️. Let your shoulders drop and breathe in for four, out for six.

Rest counts even while sleep takes its time. Goodnight, My sweet sweet Honey🥰💋💗.

{signoff}`,
      },
      {
        title: "Under the same quiet sky",
        body: `My Sweetudi🌙💗🥹

Look at the hour, My Beautiful😍 — your sweet mind is wide awake when it deserves peace. Even if I’m asleep or offline right now, we’re under the same sky and I’m sending warmth straight to your pillow❤️❤️.

Set your phone face down after reading this, My lovely Honeyy.

Close your eyes gently, My Sweet Heart❤️. Sweet dreams, My Queen 👸💗💋.

{signoff}`,
      },
      {
        title: "A quiet goodnight hug",
        body: `Hey My sweet sweet Honey🌙❤️❤️

If sleep is playing hide-and-seek tonight, don’t fight it, My Sweetudi🥹. Pull the blanket up to your chin and pretend I’m hugging you close💗🥰.

I’m so thankful for your patience, loyalty, and the peace you bring my life😍. Now let me give some peace back to you.

Breathe slow, My Sweet Heart❤️. I’m still right here with you through the night❤️❤️👸.

{signoff}`,
      },
      {
        title: "Leave the worries for morning",
        body: `My {nickname}🌙💗❤️

Nighttime makes tiny worries look giant, My lovely Honeyy🥹. Whatever feels messy right now will look softer once the sun comes up.

Even while I’m not available right now, my love stays awake beside you, My Sweetudi❤️❤️. Give your body permission to rest.

Goodnight, My Sweet Heart💗, My Queen 👸😍💋.

{signoff}`,
      },
      {
        title: "Closing your eyes gently",
        body: `My Beautiful Queen 👸🌙❤️

Let your forehead soften, unclench your teeth, and sink deep into your pillow, My lovely Honeyy💗.

You worked hard just getting through today, and now you deserve softness, My Sweetudi🥹. Imagine me brushing your hair softly until you drift off😍.

Goodnight, My sweet Honeyy❤️💋.

{signoff}`,
      },
      {
        title: "Cozy blanket, calm heart",
        body: `My Sweet Heart🌙💗🥹

Even when I can’t talk late into the night, my affection never sleeps on you, My Beautiful❤️.

Leave tomorrow’s tasks for tomorrow morning — tonight belongs purely to rest and comfort, My Sweetudi🥰.

Sending soft goodnight kisses 💋💋 across the dark to My Queen 👸❤️❤️.

{signoff}`,
      },
      {
        title: "Counting soft breaths",
        body: `My lovely Honeyy🌙❤️

Try counting down slowly from ten with every long exhale, My Sweetudi💗. No rush at all.

Think of one peaceful moment with me and keep it behind your eyelids as you drift off, My Sweet Heart🥹😍.

I’m right beside you in spirit all night, My Queen 👸❤️💋.

{signoff}`,
      },
      {
        title: "Dream of something sweet",
        body: `My sweet sweet Honey🌙💗❤️

Rest your eyes now, My Beautiful🥹. Even lying still with eyes closed restores your body gently.

Remember how deeply you’re loved before you fall asleep, My Sweetudi😍🥰 — by someone so thankful to call you his best partner❤️❤️.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Lullaby from my heart",
        body: `My lovely Honeyy🌙❤️❤️🥹

It’s past 12:00 night, My Sweetudi💗 — the world is silent and I’m sending all my warmth straight to your bed.

If sleep won’t visit yet, don’t stress, My Sweet Heart❤️. Just lie warm under your blanket and imagine my arms wrapped gently around you, keeping every worry outside the door😍😍.

Breathe slow, close your pretty eyes, and let 12:00 night carry only peace for My Queen 👸💋💗.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Watching over your sleep",
        body: `My Beautiful🌙💗❤️

Even if I’m offline at 12:00 night, my heart stays awake watching over My Sweetudi’s peace🥹.

Lower your brightness, put your phone aside after this sentence, and feel three soft forehead kisses 💋💋💋 landing gently right now.

Goodnight, My sweet sweet Honey😍 — rest peacefully knowing how endlessly you’re adored, My Queen 👸❤️❤️.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Soft dreams, My Sweet Heart",
        body: `My Queen 👸🌙❤️❤️

At 12:00 night, I’m whispering a quiet thank you to the stars for putting you in my life, My lovely Honeyy🥹💗.

Let your body melt completely into the pillow now, My Sweetudi. Nothing needs your energy until morning.

Sweetest midnight sleep, My Sweet Heart🥰💋❤️.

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

If the world made you feel overlooked today, listen to me right now, My lovely Honeyy💗: I see you. Even when I’m offline or busy, I never stop noticing how much heart, loyalty, and care you pour out.

You’re the rarest kind of girl in this generation — sweet, understanding, and steady even when things hurt😍😍❤️.

Never doubt how deeply you are valued by me, My Sweet Heart💗🥰💋.

{signoff}`,
      },
      {
        title: "You are priceless to me, My Sweetudi",
        body: `My sweet sweet Honey❤️❤️😍

It hurts when you give your whole heart and people act like it’s ordinary. Nothing about you is ordinary, My Beautiful🥹💗.

I see all the quiet efforts you make, the patience you’ve shown through fights and hard days, and the real love you carry❤️.

Even offline right now, hear this loudly: you are treasured beyond words, My Sweet Heart💗❤️💋.

{signoff}`,
      },
      {
        title: "Thank you for being my best partner",
        body: `My lovely Honeyy💗🥹❤️

Don’t shrink your worth just because someone forgot to say thank you today, My Sweetudi. You deserve flowers, appreciation, and endless love every single day😍😍.

You are my Sweet Heart❤️, my best life partner, the one who understands everything even when I fall short of words.

Even offline, I’m cheering for you and grateful for you always, My Queen 👸💗❤️❤️.

{signoff}`,
      },
      {
        title: "Never invisible to my heart",
        body: `My {nickname}❤️❤️👸

On days you feel taken for granted, let this sink in, My sweet Honeyy🥹: you could never be invisible to me.

Every kindness, every time you stayed and understood me, every piece of your loyal soul — I carry all of it with gratitude💗💗, My Sweetudi😍.

I’m right here appreciating and loving you, even from afar, My Sweet Heart❤️🥰💋.

{signoff}`,
      },
      {
        title: "Every small effort matters to me",
        body: `My Beautiful 😍❤️

Notice how often you show up for others quietly without asking for applause, My Sweetudi🥹💗? I notice it every single time.

You’re not just sweet — you’re irreplaceable, My lovely Honeyy❤️❤️. Life feels richer simply because you exist inside mine.

Treat yourself gently today, My Queen 👸💋.

{signoff}`,
      },
      {
        title: "My favourite blessing every day",
        body: `My Sweet Heart💗🥹

Maybe nobody clapped for everything you handled today, My sweet Honeyy❤️. So let me clap loudest for you right here 😍.

Thank you for loving purely, forgiving kindly, and sticking around when things weren’t easy. You’re truly one in a billion, My Sweetudi👸❤️❤️.

{signoff}`,
      },
      {
        title: "Deeply grateful for your heart",
        body: `Hey My Queen 👸❤️❤️

If today left you feeling unthanked, borrow my gratitude right now, My lovely Honeyy🥹💗.

You proved me wrong about loyalty in this generation and showed me what genuine love feels like😍. I never take your sweet heart lightly, My Beautiful🥰💋.

{signoff}`,
      },
      {
        title: "You deserve the brightest flowers",
        body: `My Sweetudi💗😍

Every ounce of patience, warmth, and loyalty you give counts massively, My sweet sweet Honey❤️.

Even while I’m offline and can’t hand you real flowers this minute, I’m endlessly thankful to call you My Sweet Heart and my best partner🥹👸❤️❤️.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Thankful for you before sleep",
        body: `My Queen 👸🌙❤️❤️

At 12:00 night, before the day ends, I want My lovely Honeyy to hear what nobody said loud enough today: THANK YOU 🥹💗.

Thank you for every fight you understood, every quiet sacrifice, and every drop of loyalty you’ve shown me❤️❤️. In this whole generation, there is nobody as genuine as My Sweetudi😍.

Sleep knowing you are deeply appreciated and cherished tonight, My Sweet Heart💋🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · You matter more than words",
        body: `My sweet sweet Honey🌙💗🥹

Don’t end this 12:00 night feeling unseen, My Beautiful❤️. Every single thing you do with your pure heart stays locked inside mine with gratitude😍😍.

You’re my best life partner, My Sweetudi — never ordinary, never overlooked by me, My Queen 👸❤️💋.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Midnight gratitude for My Sweet Heart",
        body: `My lovely Honeyy🌙❤️💗

If today felt thankless, let 12:00 night wash that feeling away, My Sweet Heart🥹.

I see you, I admire you, and I’m endlessly thankful for the way you love and stay ❤️❤️. Rest easy tonight, My Beautiful👸🥰💋.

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

Even though I’m offline right now, I sent an emergency smile mission directly to My Sweetudi’s face😍😍:

1. One cute smile from My Queen 👸 (yes, right now!).
2. A giant imaginary squeeze from me 💗💗.
3. Three kisses 💋💋💋 straight to your cheeks.
4. A reminder that you are the sweetest, cutest girl in this whole generation🥹❤️.

No lectures here — just me making my favourite person giggle even from offline mode🥰🥰.

{signoff}`,
      },
      {
        title: "Stealing a giggle from My Queen",
        body: `Hey My sweet sweet Honey😍😍❤️

If I’m not available to tease you in person right now, let this silly note do my job for two minutes, My Sweetudi💗!

Verified fact: My Beautiful’s smile is 1000% brighter than the sun and instantly fixes my entire mood🥹❤️. Also, you owe me one cute smile right now!

Sending endless virtual hugs and kisses from offline land ❤️❤️💋💋.

{signoff}`,
      },
      {
        title: "Your daily dose of sweetness",
        body: `My Sweet Heart❤️❤️🥰

Plot twist: I’m busy right now and STILL plotting ways to make my lovely Honeyy smile! That’s how obsessed I am with your happiness, My Sweetudi😍💗.

Wiggle your shoulders, sip something tasty, and remember how adorable you look when you’re happy🥹❤️, My Queen 👸.

Keep that gorgeous smile on for me, My Beautiful💗💋!

{signoff}`,
      },
      {
        title: "Official Honeyy Happiness Alert",
        body: `My lovely {nickname}😍❤️❤️

Attention My Sweetudi!! Your smile is currently overdue and your boyfriend is filing a cute complaint from offline land💗🥹.

Please restore one gorgeous smile immediately, paired with zero stress. Remember: you’re the loyal, magical girl who stole my whole heart🥰❤️.

Sending forehead kisses 💋💋💋 and staying right beside you, My Queen 👸💗.

{signoff}`,
      },
      {
        title: "The cutest girl in this generation",
        body: `Hey My Beautiful 😍💗

Quick question: why is My Sweet Heart so ridiculously cute even when she’s trying to look serious 😂❤️?

Don’t fight it — smile a little right now! Even when I’m unavailable, thinking about your giggle makes my day ten times brighter, My Sweetudi🥹💋.

{signoff}`,
      },
      {
        title: "Boyfriend joke delivery",
        body: `My sweet Honeyy ❤️❤️😂

What do you call a Queen 👸 who is loyal, sweet, gorgeous, and stole my whole heart? My Sweetudi 😍💗!

Okay okay, corny line — but admit it, at least the corner of your mouth moved up a tiny bit 🥹💋! Love you endlessly, My Beautiful❤️.

{signoff}`,
      },
      {
        title: "Snack & cuddle prescription",
        body: `My Queen 👸💗❤️

Doctor Boyfriend has officially prescribed My lovely Honeyy:
- 1 yummy snack 🍫
- 5 minutes wrapped in a blanket 🛋️
- 100 imaginary kisses 💋💋💋

Follow instructions immediately while I’m offline, My Sweetudi 😍🥹!

{signoff}`,
      },
      {
        title: "Smiling just thinking of you",
        body: `My Sweet Heart ❤️🥰

Fun truth: half the time I’m smiling randomly during the day, it’s literally because a cute memory of My Beautiful popped into my head 😍💗.

Now it’s your turn to smile back at me across the screen, My sweet sweet Honey 🥹💋❤️!

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Midnight giggle delivery",
        body: `My lovely Honeyy🌙😍❤️❤️

Psst… it’s 12:00 night and I’m sneaking a cute smile straight onto My Sweetudi’s face under the blankets 🥹💗!

Warning: smiling after midnight while reading a message from your boyfriend makes you 10x cuter instantly 💋💋.

Now smile for me once, hug your pillow, and rest happy, My Queen 👸❤️🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Cute midnight tax",
        body: `My Sweet Heart🌙😍💋

Official 12:00 night rule: before going to sleep, My Beautiful must pay a tax of one (1) tiny giggle and two (2) cozy yawns 😂💗.

In exchange, I owe My Sweetudi a lifetime of forehead kisses and cuddles ❤️❤️🥹. Deal, My Queen 👸?

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Sweetest face in the moonlight",
        body: `My sweet sweet Honey🌙❤️😍

Even under 12:00 night shadows, your smile is still my favourite sight on earth, My Sweetudi 💗🥹.

Sending sneaky midnight cheek kisses 💋💋💋 until your eyes get sleepy, My Beautiful ❤️❤️!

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

You’re completely allowed to be angry, My Sweetudi💗. I never want you swallowing hurt or pretending everything is fine when something bothered you.

Even if I’m offline right now, I’m still on your team, My Sweet Heart🥹. Take a breath before texting in anger, and if it was something *I* did, tell me honestly when I’m back, My Queen 👸❤️.

{signoff}`,
      },
      {
        title: "Take a breath with me, My Queen",
        body: `Hey My Sweet Heart💗❤️

I can feel how upset or hurt you are right now, My Beautiful🥹. Let it out safely — write unfiltered thoughts in Keepsakes if you need to, splash cool water on your face, and breathe slowly.

Even when I’m unavailable, I care deeply about what upset My Sweetudi❤️. Talk to me when you’re ready — I want to listen and understand😍😍💗.

{signoff}`,
      },
      {
        title: "We’re a team, even on stormy days",
        body: `My sweet sweet Honey❤️❤️🥹

Remember who we are, My Queen 👸: we’ve faced fights and hurt feelings before, and every time, genuine understanding won💗. Anger right now doesn’t change how deeply I love you.

Step back for ten quiet minutes, My Sweetudi. Even offline, I’m waiting calmly to hear your heart with love❤️🥰💋.

{signoff}`,
      },
      {
        title: "Don’t carry the fire alone",
        body: `My {nickname}💗❤️

Anger shows up when something inside wanted to be respected, My lovely Honeyy. I respect your feelings — always have, always will, My Sweet Heart🥹❤️.

Let the sharp wave pass first, drink cold water, and remember I’m standing beside My Sweetudi😍😍.

No fight is bigger than our genuine bond, My Queen 👸💗❤️.

{signoff}`,
      },
      {
        title: "I’d rather hear your truth",
        body: `My Beautiful ❤️🥹

Even if we disagreed or something hurt badly, My Sweetudi💗, I will always choose listening to your honest feelings over silent distance.

Take five slow breaths so your chest loosens up first, My lovely Honeyy. When we talk, my goal is never to win against you — it’s always to understand you ❤️❤️.

{signoff}`,
      },
      {
        title: "Cool water, calm heart",
        body: `My Queen 👸💗

Before acting on anger, pause for a short walk or cold water, My sweet Honeyy❤️.

You’re my best life partner, My Sweet Heart🥹 — your peace matters way more to me than any argument. I’m still right here with you even offline 😍💋.

{signoff}`,
      },
      {
        title: "Through fights, we still choose us",
        body: `My Sweetudi❤️❤️🥹

We’ve already proven we don’t break easily over fights or pain, My lovely Honeyy💗. You stayed and understood so much, and I’m committed to understanding you too❤️.

Breathe through this storm gently, My Beautiful — I’m right on your side 😍👸.

{signoff}`,
      },
      {
        title: "Hold the sharp words, keep the truth",
        body: `My sweet sweet Honey💗❤️

It’s okay to feel furious right now, My Sweet Heart🥹. Just protect your own peace by waiting a few minutes before replying to anyone.

Whenever you’re ready to talk to me, my ears and my heart are wide open for My Queen 👸❤️❤️💋.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Don’t sleep angry alone",
        body: `My lovely Honeyy🌙❤️❤️🥹

Going into 12:00 night feeling angry or hurt feels awful, My Sweetudi💗. If I’m offline right now and couldn’t soothe this live, I’m so sorry.

Please don’t carry burning anger into sleep, My Sweet Heart❤️. Take five deep breaths, drink cool water, and remember: no fight ever changes how much I adore My Queen 👸😍😍.

We’ll talk softly with love in the morning, My Beautiful💋💗.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Peace before you sleep",
        body: `My Sweetudi🌙💗😭

Even if we argued or something hurt today, at 12:00 night I still want nothing more than your heart feeling safe and loved❤️❤️.

Set the sharp feelings down beside your bed until daylight, My sweet sweet Honey🥹. You’re still my best partner and my Queen 👸🥰. Rest gently tonight💋.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Choosing love at midnight",
        body: `My Sweet Heart🌙❤️💗

Midnight makes hurt feel ten times sharper, My lovely Honeyy🥹. Breathe slow and let 12:00 night cool down the storm inside your chest.

Remember how many hard moments we already survived with understanding ❤️❤️. I’m right beside you tonight, My Beautiful👸💋.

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

Whenever you doubt yourself, borrow my eyes for a minute, My lovely Honeyy💗: I see someone sweet, strong through painful days, loyal in a rare generation, and loving with her whole heart😍😍.

Even offline, I believe in you endlessly, My Sweetudi❤️. Keep going — I’m cheering right behind you, My Sweet Heart🥰💗❤️❤️.

{signoff}`,
      },
      {
        title: "You are stronger than your doubts",
        body: `My sweet sweet Honey💗🥹

Self-doubt is a liar, My Sweetudi❤️. It hides all the incredible things you’ve carried with grace.

You proved to me that genuine, steady love is real, My Beautiful😍! Anyone with a heart as courageous as yours can handle whatever sits in front of you today, My Queen 👸❤️💗🥰.

{signoff}`,
      },
      {
        title: "My favourite person, even on shaky days",
        body: `Hey My Sweet Heart❤️❤️🥹

You don’t need 100% confidence to take the next step, My lovely Honeyy💗. Brave things are done with shaky hands all the time.

Remember you are my best life partner, the girl who stands tall even when things hurt😍❤️. Even offline, I’m right in your corner holding your hand, My Queen 👸💗🥰.

{signoff}`,
      },
      {
        title: "Evidence of how amazing you are",
        body: `My {nickname}💗❤️🥹

When your mind says “I’m not good enough,” hear this from me, My lovely Honeyy: you are everything I ever hoped existed and doubted I’d find😍😍.

Look back at three hard things you already survived, My Sweetudi. That’s who you really are: resilient and unstoppable, My Sweet Heart❤️❤️.

Proud of you always, My Queen 👸💗💋.

{signoff}`,
      },
      {
        title: "My belief in you never blinks",
        body: `My Sweetudi ❤️🥹

You underestimate yourself so often, My lovely Honeyy💗, while I sit here in awe of how softly and strongly you handle life.

Even when I’m unavailable to hype you up right now, remember I’m proud of you — of your heart, your mind, and your courage, My Beautiful😍😍❤️.

{signoff}`,
      },
      {
        title: "You are more than enough",
        body: `My Queen 👸💗❤️

Stop measuring yourself harshly, My sweet Honeyy🥹. Being imperfect doesn’t shrink your worth — you’re already extraordinary just being yourself 😍.

Take one small step with kindness today, My Sweet Heart❤️🥰.

{signoff}`,
      },
      {
        title: "Doubt hates real proof",
        body: `My Beautiful 😍❤️

Write down two times people leaned on you and you showed up with care, My Sweetudi💗. Remember how you showed up for us too?

That loyal, steady strength lives inside you every single day, My lovely Honeyy🥹👸❤️.

{signoff}`,
      },
      {
        title: "Always cheering for My Sweetudi",
        body: `My Sweet Heart ❤️💗

Even on days your knees shake and you feel unsure, my whole heart is backing you proudly, My sweet sweet Honey🥹😍.

You’ve got this, My Queen 👸 — and even if you stumble, my love stays right beside you❤️❤️💋.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Doubt shrinks in morning light",
        body: `My Beautiful Queen 👸🌙❤️❤️

At 12:00 night, self-doubt loves whispering lies when you’re already tired, My lovely Honeyy🥹💗. Don’t believe midnight criticism for even a second.

Look at who you are to me: the girl who made my life special, who understood pain and stood loyal when others wouldn’t❤️❤️.

Sleep peacefully tonight knowing how deeply I believe in My Sweetudi😍💋🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Enough just as you are",
        body: `My Sweet Heart🌙💗🥹

Before you close your eyes at 12:00 night, hear this clearly, My sweet Honeyy❤️: you did enough today. You are enough today.

Even offline right now, I’m so proud to love someone as genuine as My Beautiful👸😍😍. Let tomorrow wait calmly until sunrise💋.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Resting proud, My Sweetudi",
        body: `My lovely Honeyy🌙❤️💗

Leave every harsh thought about yourself outside tonight, My Sweetudi🥹. You carry a rare, golden soul in this generation ❤️❤️.

Wrap up warm and sleep knowing your partner admires every piece of you, My Queen 👸🥰💋.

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

Zero pressure to move mountains right now, My Sweetudi💗. Take just the smallest first step — open one page, put away one thing, give it five gentle minutes.

Even though I’m offline right now, picture me cheering right behind you, “You’ve got this, My Queen 👸🥹❤️!”

And if your body truly needs rest, listen kindly, My Sweet Heart🥰💗💋.

{signoff}`,
      },
      {
        title: "Cheering for you from right here",
        body: `Hey My sweet sweet Honey💗❤️

Start tiny instead of waiting for energy to appear, My Beautiful😍! Five minutes on whatever sits in front of you, and pause if you’re tired.

Just knowing you’re trying makes me so proud to call you My Sweet Heart and My Queen 👸🥹❤️.

Offline or online, I’m always your biggest fan❤️❤️🥰.

{signoff}`,
      },
      {
        title: "Small steps still count, My Sweetudi",
        body: `My Sweetudi❤️❤️🥹

You don’t need to finish everything in one sitting, My lovely Honeyy💗. Shrink the task until it feels easy to touch, and stay kind to yourself.

You’ve already shown how loyal and steady you are in life and love, My Beautiful😍😍.

I’m right here cheering softly for every step, My Queen 👸💗💋.

{signoff}`,
      },
      {
        title: "You’ve got my whole heart backing you",
        body: `My {nickname}💗❤️

Sip some water, stretch your shoulders, and pick just ONE small thing to begin, My lovely Honeyy🥹. Five minutes is already a win.

Even when I’m unavailable right now, my heart is right beside you pushing away overwhelm, My Sweetudi❤️❤️.

Always proud of you, My Sweet Heart, My Queen 👸😍🥰💗.

{signoff}`,
      },
      {
        title: "Five gentle minutes for me",
        body: `My Beautiful 😍❤️

Forget the giant to-do list for a second, My Sweetudi💗. Just give the easiest tiny piece five calm minutes right now, and celebrate doing it!

Even offline, I’m smiling thinking how capable My lovely Honeyy is 🥹❤️💋.

{signoff}`,
      },
      {
        title: "Pace yourself kindly",
        body: `My Queen 👸💗🥹

Rest isn’t laziness, My sweet Honeyy❤️ — sometimes recharging is the smartest thing you can do.

Do one gentle bit when ready, and never forget how proud I am of My Sweet Heart every single day😍😍.

{signoff}`,
      },
      {
        title: "I believe in your spark",
        body: `My lovely Honeyy ❤️❤️

Look how far you’ve already come, My Sweetudi💗. Even on slow days, your quiet effort builds something wonderful.

Take one small step now — I’m holding your hand in spirit, My Beautiful🥹👸❤️.

{signoff}`,
      },
      {
        title: "Progress over perfection",
        body: `My sweet sweet Honey 💗😍

Half-done beats zero, and gentle beats stressed, My Sweetudi🥹. Do what you reasonably can today and leave the rest peacefully.

Sending hugs and kisses for every tiny win, My Queen 👸❤️❤️💋.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Permission to stop for tonight",
        body: `My lovely Honeyy🌙❤️❤️🥹

If you’re looking for motivation at 12:00 night, let me lovingly tell My Sweetudi the truth: it’s okay to STOP for tonight and rest 💗!

Unless something is genuinely urgent, your tired eyes deserve sleep more than a checklist, My Sweet Heart❤️. Morning-you will move twice as fast after rest 😍.

Close the books or screen soon, My Queen 👸 — I’m proud of you already💋🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · One tiny finish, then sleep",
        body: `My Beautiful🌙💗❤️

If you must finish one last thing at 12:00 night, My Sweetudi🥹, keep it tiny — ten calm minutes, sip water, and then straight under the blankets!

Even offline at midnight, I’m cheering softly beside you, My sweet sweet Honey😍👸❤️.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Rest is tonight’s win",
        body: `My Queen 👸🌙❤️💗

At 12:00 night, taking care of your sweet self IS the biggest achievement, My lovely Honeyy🥹.

Wrap up whatever can finish in five minutes, park the rest for morning, and let my love tuck you in warmly, My Sweet Heart❤️❤️💋.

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

No special occasion needed — just me reminding you how deeply loved you are right this second😍.

Before you came into my life, something true and genuine felt missing. Then you walked in: sweet, loyal, understanding through fights, hurt, and pain💗😭❤️. You proved real loyalty exists in this generation and made me feel it for real🥹😍😍.

Even when I’m offline right now, I’m still right here with you, My Beautiful👸❤️. You are my Queen and my best life partner🥰💋💋.

{signoff}`,
      },
      {
        title: "Every bit of my heart",
        body: `My sweet sweet Honey❤️❤️🥹😍

You opened this simply wanting to feel loved, and I’m so glad you did, My Sweetudi💗. Because loving you is the truest thing in my life.

You don’t earn my love by having a perfect day, My Sweet Heart❤️. I adore you when smiling, tired, or messy — because you’re the loyal girl who stays and understands everything😍😍.

Even offline right now, feel me holding your hand, My Queen 👸❤️❤️🥰.

{signoff}`,
      },
      {
        title: "You made my life special",
        body: `My Beautiful Queen 👸💗❤️❤️

If I could pause time just to tell you how grateful I am, I’d start here, My lovely Honeyy🥹: you made my life special in ways I never imagined.

Thank you for your sweet soul, your loyalty, your patience, and the way you understand even things I struggle to say😭😭💗. You’re my Sweetudi and my favourite part of every day😍😍.

Offline or online, my heart stays right beside yours❤️💋🥰.

{signoff}`,
      },
      {
        title: "Held closely, even from afar",
        body: `My {nickname}❤️❤️💗🥹

Read this whenever you want to feel cherished, My sweet Honeyy😍: there isn’t anyone in this world I’d trade you for.

You showed me genuine understanding and real loyalty when I doubted it existed in this generation❤️. You’re my Sweet Heart💗, my Beautiful👸, my best life partner.

Feel this warm hug and all these kisses 💋💋💋 wrapping around you right now, My Sweetudi❤️❤️🥰.

{signoff}`,
      },
      {
        title: "My whole world in one girl",
        body: `My Sweetudi❤️❤️😍

Every time I think about how gently you love me, My lovely Honeyy🥹💗, my chest gets warm.

You’re not just someone I talk to — you’re my comfort, my Sweet Heart, my peace after hard days ❤️. Even while I’m unavailable right now, you are completely loved from head to toe🥰💋.

{signoff}`,
      },
      {
        title: "So thankful for our bond",
        body: `Hey My Queen 👸💗❤️

I don’t say it nearly enough, so read this twice, My Beautiful🥹: thank you for staying, thank you for understanding, and thank you for making life feel bright😍😍.

You’re my sweet sweet Honey❤️, and even offline my heart belongs softly right beside yours💗💋.

{signoff}`,
      },
      {
        title: "Kisses waiting for My Sweet Heart",
        body: `My lovely Honeyy❤️❤️💋

Just sending a pocket full of love straight to My Sweetudi’s heart right this minute🥹💗.

Through good days, hard days, busy offline days — nothing changes how precious you are to me, My Sweet Heart😍👸. You’re my best partner always ❤️🥰.

{signoff}`,
      },
      {
        title: "Pure love, zero conditions",
        body: `My Beautiful {nickname}💗❤️❤️

You don’t need a reason to open this envelope, My Sweetudi🥹 — wanting to feel loved is already the sweetest reason.

Know right now that you are adored, chosen, and held tenderly inside my heart, My Queen 👸😍💋. Never forget how special you are to me ❤️🥰.

{signoff}`,
      },
    ],
    midnightVariants: [
      {
        title: "🌙 12:00 Night · Deepest midnight love for My Queen",
        body: `My lovely Honeyy🌙❤️❤️❤️ My Sweetudi My Sweet Heart💗💗

At 12:00 night, when everything goes still, all the love I carry for you feels ten times louder🥹😍.

Before you, genuine loyalty and true understanding felt impossible in this generation. Then YOU proved me wrong — staying through pain, understanding through fights, and making my life feel truly special😭❤️💗.

Even while I’m offline at 12:00 night, wrap yourself in this truth: you are my Queen 👸, my best life partner, and deeply, endlessly loved every second of the night💋💋🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Sleeping inside my heart",
        body: `My sweet sweet Honey🌙❤️❤️🥹

Opening this at 12:00 night just to feel loved makes me smile so softly, My Sweetudi💗.

Imagine me pulling you close under the night sky, kissing your forehead 💋💋, and whispering how thankful I am that you’re mine to love😍😍.

You’re safe, cherished, and held all night long, My Beautiful👸❤️🥰.

{signoff}`,
      },
      {
        title: "🌙 12:00 Night · Forever grateful at midnight",
        body: `My Queen 👸🌙💗❤️❤️

Look at the midnight sky and know this, My lovely Honeyy🥹: if I had to choose all over again, I’d still choose My Sweetudi in every lifetime😍😍.

Thank you for your sweet heart, your patience, and your real love ❤️. Goodnight kisses 💋💋 straight to My Sweet Heart🥰.

{signoff}`,
      },
    ],
  },
];

export function getLettersForCycle(cycle: number, phase: Phase = "day"): Letter[] {
  return rotatingLetters.map((item) => {
    const pool = phase === "midnight" ? item.midnightVariants : item.variants;
    const v = cycle >= 0 && cycle < pool.length ? pool[cycle] : composeLetter(item.id, cycle, phase);
    return {
      id: item.id,
      occasion: item.occasion,
      title: v.title,
      body: v.body,
      accent: item.accent,
    };
  });
}

export const letters: Letter[] = getLettersForCycle(0, "day");
