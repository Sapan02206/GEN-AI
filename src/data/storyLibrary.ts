import type { StoryConfig, Chapter } from "../config/story";
import type { StoryTheme } from "../components/StoryMotif";
import type { Phase } from "../logic/time";

interface StorySeed {
  title: string;
  scene: string;
  ch1Title: string;
  ch2Title: string;
  ch3Title: string;
  ch4Title: string;
  finaleTitle: string;
  button: string;
}

function pick<T>(pool: readonly T[], cycle: number, salt = 0): T {
  const n = pool.length;
  return pool[(((cycle + salt) % n) + n) % n];
}

const DAY_THEMES: readonly { theme: StoryTheme; finish: string; last: string; skies: [string, string][] }[] = [
  {
    theme: "stars",
    finish: "Light the last star",
    last: "Go to the last star",
    skies: [["#1b1446", "#3a2a78"], ["#2a1a5e", "#6a3f9a"], ["#2b1840", "#7a3b6e"], ["#171b4a", "#4a3f9a"]],
  },
  {
    theme: "petals",
    finish: "Bloom the final petal",
    last: "Go to the bloom",
    skies: [["#20174f", "#4b3486"], ["#2e1a58", "#7d428e"], ["#381c48", "#9c4d7a"], ["#1a1d4e", "#4e479c"]],
  },
  {
    theme: "sunset",
    finish: "Reach the golden glow",
    last: "Go to the sunset",
    skies: [["#1e1545", "#4c357c"], ["#311c56", "#874a90"], ["#3c204e", "#ad5782"], ["#161a47", "#3f4a99"]],
  },
  {
    theme: "lanterns",
    finish: "Release the last lantern",
    last: "Go to the final lantern",
    skies: [["#23164d", "#55368c"], ["#311a54", "#8a4688"], ["#3e1f4c", "#c0628a"], ["#191b4c", "#4b3e97"]],
  },
  {
    theme: "heartbeat",
    finish: "Feel the last beat",
    last: "Go to the final heart",
    skies: [["#191340", "#422b75"], ["#2c184c", "#7b3d7d"], ["#3c2150", "#b85d87"], ["#171946", "#443d94"]],
  },
  {
    theme: "raindrops",
    finish: "See the clear sky",
    last: "Go to the clear sky",
    skies: [["#1e1549", "#4f378c"], ["#311b59", "#8c4b96"], ["#41214e", "#cc6b8b"], ["#151a48", "#3d4291"]],
  },
];

const MIDNIGHT_THEMES: readonly { theme: StoryTheme; finish: string; last: string; skies: [string, string][] }[] = [
  {
    theme: "moonlight",
    finish: "Hold the midnight moon",
    last: "Go to the midnight moon",
    skies: [["#07091b", "#1c1848"], ["#0b0f2c", "#2b205e"], ["#131036", "#4b2468"], ["#090c22", "#262863"]],
  },
  {
    theme: "aurora",
    finish: "Glow under the aurora",
    last: "Go to the aurora",
    skies: [["#060818", "#1a1746"], ["#0e1131", "#332268"], ["#16123a", "#532a6d"], ["#080d24", "#232a5c"]],
  },
  {
    theme: "midnight-rose",
    finish: "Keep the midnight rose",
    last: "Go to the midnight rose",
    skies: [["#050714", "#181847"], ["#0f1234", "#36256c"], ["#1a143e", "#5b3275"], ["#0c0c24", "#2b225a"]],
  },
];

// 108 Distinct Daytime Story Arcs (no repeats for 108 consecutive cycles!)
const DAY_TITLES: readonly string[] = [
  "The Umbrella We Didn’t Need",
  "Two Cups of Chai in Heavy Rain",
  "The Day Doubt Quietly Left Me",
  "When Silence Turned Into Warmth",
  "How One Smile Stole My Whole Day",
  "The Bus Stop That Felt Like Home",
  "Why I Still Stare When You Laugh",
  "The Messy Kitchen Dream Ahead",
  "Letters Written Between Busy Hours",
  "How You Stayed Through the Storm",
  "The Bench Where Time Slowed Down",
  "One Girl Against an Entire Generation",
  "Sunday Morning Without an Alarm",
  "Hands Held Across Quiet Screens",
  "The Giggle I Replay Every Day",
  "A Crown Built Out of Patience",
  "What I Saw When You Got Tired",
  "The Walk Home Under Amber Lights",
  "Why Your Text Beats Every Cure",
  "Counting Heartbeats Till We Meet",
  "The Day Ego Lost to Our Love",
  "Warm Blanket After a Strict Day",
  "How Faith Survived Every Argument",
  "Two Shadows Sharing One Pavement",
  "The Coffee I Want to Bring You",
  "Every Tear You Never Deserved",
  "A Little Shelter Inside Busy Days",
  "Why Nobody Else Even Comes Close",
  "When Offline Hours Still Feel Warm",
  "The Future Kitchen Full of Laughter",
  "Notes Tucked Inside Your Pocket",
  "How Your Gentleness Healed Me",
  "One Safe Voice in a Noisy Room",
  "The Afternoon I Knew Forever",
  "Why Staying Was the Bravest Choice",
  "Sunlight Catching Your Pretty Face",
  "A Promise Deeper Than Words",
  "Through Hurt and Back to Peace",
  "Grocery Aisles That Felt Like Dates",
  "Why My Chest Beats Louder for You",
  "Holding Space When You Can’t Speak",
  "The Song That Sounds Like Your Hug",
  "Before You Filled What Was Missing",
  "A Jacket Warm Around Your Shoulders",
  "Every Quiet Sacrifice You Made",
  "Waiting Without Losing Faith",
  "When Both Hands Meet Again Soon",
  "The Way You Forgive With Grace",
  "Morning Breeze Through Open Curtains",
  "The Day True Love Proved Me Wrong",
  "One Text Away Even When Offline",
  "Building Peace Out of Hard Days",
  "Why I Brag About Your Loyalty",
  "The Quiet Corner Just for Us Two",
  "A Lifetime Worth Waiting Gently For",
  "Raindrops Racing Down the Window",
  "When You Thought Nobody Was Listening",
  "Two Coffees and Endless Dumb Jokes",
  "How Your Eyes Say What Words Miss",
  "The Evening We Chose Softness First",
  "Carrying Your Heart Like Gold",
  "A Hundred Reasons Inside One Hug",
  "Why Every Season Feels Better With You",
  "Standing Proudly in My Queen’s Corner",
  "From Shy Beginnings to Forever",
  "The Calm Inside Your Favourite Voice",
  "Where Tired Shoulders Always Rest",
  "Turning Tough Weeks Into Stories",
  "A Pocket Sunlight for Grey Afternoons",
  "Why Real Understanding Wins Every Time",
  "Walking Slowly Down Tomorrow’s Street",
  "Every Forehead Kiss I Owe You",
  "The Silence Where Love Spoke Loudest",
  "How One Loyal Heart Changed Everything",
  "Paper Notes Across a Busy World",
  "Even When Words Come Out Clumsy",
  "The Joy Hiding Inside Ordinary Days",
  "One Girl Who Made Life Truly Special",
  "Looking Back When We Are Old and Grey",
  "Why I Protect Your Smile So Hard",
  "Through Every Door Side by Side",
  "Warm Soup, Cozy Socks, and You",
  "When Scoldings Fade Into Safety",
  "The Horizon Painted in Your Favourite Glow",
  "Keeping Every Promise Without Noise",
  "A Safe Landing After Tough Conversations",
  "Why Today Deserves Gentleness Too",
  "Two Lives Stitched Together by Trust",
  "The Moment Fear Lost to Care",
  "Holding Onto What Is Rare and Real",
  "Every Laugh Waiting Inside Our Home",
  "Why You Will Never Walk Truly Alone",
  "Little Miracles Inside Small Check-Ins",
  "Choosing You Over Every Pride",
  "The Warmest Chapter Still Unwritten",
  "Under Blue Skies With One Hand Held",
  "When Patience Bloomed Into Forever",
  "My Quiet Cheerleader, My Queen",
  "Even Across Busy Clocks and Miles",
  "A Love Story Built on Staying",
  "Where Both Our Hearts Feel Safe",
  "Why You Are Worth Every Effort",
  "Morning Light After Long Waiting",
  "Forever Starts Inside Small Moments",
  "Every Hug Saved Inside My Chest",
  "A Garden Built Out of Loyalty",
  "Still Falling Harder Every Single Hour",
  "Written Only for My Sweetudi",
] as const; // 108 unique titles!

// 108 Distinct 12:00 Midnight Story Arcs!
const MIDNIGHT_TITLES: readonly string[] = [
  "🌙 The Rooftop Watching One Moon",
  "🌙 12:00 AM Whispers Beside Your Pillow",
  "🌙 When the Whole Street Falls Asleep",
  "🌙 Footsteps Crossing Silent Midnight",
  "🌙 Under One Silver Blanket Tonight",
  "🌙 Why Midnight Loves Honest Hearts",
  "🌙 A Candle Lit Inside the Dark",
  "🌙 Holding You Past 12:00 Night",
  "🌙 While Everybody Else Sleeps",
  "🌙 Constellation Shaped Like Your Name",
  "🌙 Forehead Kisses Through the Dark",
  "🌙 Quiet Room, Two Beating Hearts",
  "🌙 When Night Thoughts Sound Too Loud",
  "🌙 Midnight Drive With Windows Down",
  "🌙 Leaving Today Beside the Door",
  "🌙 Safe Harbour Past 12 O’Clock",
  "🌙 Why Stars Blink Brighter for You",
  "🌙 One Blanket Wrapped Around Both Souls",
  "🌙 Healing Every Midnight Worry Gently",
  "🌙 Counting Down Till Sunrise Together",
  "🌙 When Loneliness Knocked at Midnight",
  "🌙 A Lullaby Without Making a Sound",
  "🌙 Under Lavender Midnight Clouds",
  "🌙 Two Screens Glowing in the Dark",
  "🌙 The Promise Whispered to Moonbeams",
  "🌙 Why Nighttime Never Beats Our Love",
  "🌙 Resting Tired Eyes on My Chest",
  "🌙 Moonlight Catching Your Soft Crown",
  "🌙 Secret Midnight Balcony Talks",
  "🌙 Gentle Peace for Restless Hours",
  "🌙 How Night Proved How Deeply I Care",
  "🌙 Catching Tears Before They Fall",
  "🌙 Midnight Tea Shared in Silence",
  "🌙 Across the Quiet City Roofs",
  "🌙 Why Tonight Feels So Close to Home",
  "🌙 Every Dream Wearing Your Face",
  "🌙 Holding Hands Through Velvet Darkness",
  "🌙 The Star That Always Points Home",
  "🌙 Letting Go of Strict Day Words",
  "🌙 Midnight Ember Warm Inside My Chest",
  "🌙 Where Sleepless Eyes Find Rest",
  "🌙 Tomorrow Waiting Kindly Outside",
  "🌙 One Soul Awake Protecting Yours",
  "🌙 Beneath the Indigo Night Curtain",
  "🌙 Midnight Gratitude for Staying Real",
  "🌙 Why Morning Always Brings Hope",
  "🌙 Silver Rain on Dark Glass Tonight",
  "🌙 Wrapped Safely Inside My Thoughts",
  "🌙 Whispered Vows Under 12 AM Skies",
  "🌙 Counting Breaths Till Sleep Arrives",
  "🌙 No Darkness Touches True Loyalty",
  "🌙 A Velvet Pocket Just for Midnight",
  "🌙 Midnight Roses Blooming in Silence",
  "🌙 When My Offline Heart Stays Wide Awake",
  "🌙 Two Shadows Under One Constellation",
  "🌙 Soft Words for a Heavy Night",
  "🌙 Watching Over Your Peaceful Rest",
  "🌙 Midnight Letters Inked in Stardust",
  "🌙 Before Your Eyelids Drift Shut",
  "🌙 Every Prayer Sent Into Midnight Air",
  "🌙 Quiet Pride in My Strong Queen",
  "🌙 Holding Past Arguments Gently Tonight",
  "🌙 Why Real Love Shines in the Dark",
  "🌙 Midnight Lanterns Floating Over Sleep",
  "🌙 One Warm Pulse Across Midnight Miles",
  "🌙 Turning Lonely Hours Into Warmth",
  "🌙 Moonlit Promises That Never Fade",
  "🌙 Resting Safe After a Hard Day",
  "🌙 Midnight Sky Filled With Your Smile",
  "🌙 Forever Written Across Night Skies",
  "🌙 Soft Moonlight on Tired Shoulders",
  "🌙 Tonight You Are Held Completely",
  "🌙 Midnight Magic for My Sweet Heart",
  "🌙 Listening Even in Complete Silence",
  "🌙 Why Dusk Turns Into Peace Here",
  "🌙 One Faithful Beat Until Dawn",
  "🌙 Beneath a Million Listening Stars",
  "🌙 Letting Midnight Be Kind to You",
  "🌙 Deepest Devotion at 12:00 Night",
  "🌙 Our Quiet Refuge After Midnight",
  "🌙 Every Tear Answered With Hugs",
  "🌙 Silver Mist Over Calm Dreams",
  "🌙 Until Morning Sun Touches Your Hair",
  "🌙 Midnight Symphony of Two Hearts",
  "🌙 Staying Right Beside Your Pillow",
  "🌙 When Even Shadows Feel Gentle",
  "🌙 Night Bloom for My lovely Honeyy",
  "🌙 Carrying You Gently Into Sleep",
  "🌙 A Starlight Crown for My Queen",
  "🌙 Why Midnight Belongs Only to Us",
  "🌙 Soft Breaths Under Quiet Skies",
  "🌙 Forever Feels Closest Past 12 AM",
  "🌙 Midnight Harbor for a Tired Heart",
  "🌙 Glow Gently Through Tonight’s Dark",
  "🌙 Holding Onto You While Stars Spin",
  "🌙 Warmth Stronger Than Any Night",
  "🌙 Sweetest Dreams for My Future Wife",
  "🌙 Every Star Saying I Love You",
  "🌙 Midnight Shield Around My Sweetudi",
  "🌙 Resting Warm Inside My Heart",
  "🌙 Under Peaceful Aurora Skies",
  "🌙 Till Sunlight Finds Us Smiling",
  "🌙 Always Yours Through 12:00 Night",
  "🌙 Safe, Cherished, and Loved Tonight",
  "🌙 Deep Night Peace for My Beautiful",
  "🌙 One Last Midnight Kiss 💋",
  "🌙 Beside You Till the Sun Wakes",
  "🌙 Endlessly Loved Under Night Stars",
] as const; // 108 unique midnight titles!

// Coprime pools dedicated EXCLUSIVELY to Stories (lengths 5, 7, 8, 9, 11, 13 -> 500+ to 3,000+ unique stories)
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
] as const; // 9

const SCENES_OPEN = [
  "Picture this slow, warm scene unfolding quietly around us right now",
  "Pause the noise of the whole day and step right into this moment with me",
  "Before you arrived, life felt half-written — then you walked in and changed every chapter",
  "Even when hours pull my hands away from my phone, my imagination draws us right here",
  "Look closely at this tiny story living inside my chest every single day",
  "Some feelings don’t fit inside quick chat replies, so I saved them right here as a scene",
  "Close your eyes for three seconds and let this story wrap warmly around your shoulders",
  "Every detail here holds a piece of how deeply and gratefully I see you",
] as const; // 8

const CHAPTER1_BEATS = [
  "We used to feel miles apart from understanding, yet somehow you saw straight into my heart without me having to beg.",
  "In a generation where people treat feelings like disposable tabs, your softness hit my life like calm golden rain.",
  "Nobody else ever paused long enough to notice the tired things behind my voice the way you naturally do.",
  "Sometimes I replay how empty ordinary evenings felt before your laugh started living inside my phone.",
  "Out of eight billion strangers rushing around, somehow the sweetest soul slowed down right beside mine.",
  "It wasn’t fireworks or fake promises that won my heart — it was your genuine, everyday kindness.",
  "From the very first honest talk, something quiet inside me whispered: hold onto her gently.",
  "Even on chaotic busy mornings, thinking of your name turns my stress into a dumb soft smile.",
  "You never needed dramatic speeches to make my world brighter — just being yourself changed everything.",
  "Before you, genuine loyalty felt like a myth people wrote in books; then you stood right in front of me.",
  "Your care showed up in tiny, unselfish ways that nobody else ever bothered to notice or give.",
] as const; // 11

const CHAPTER2_BEATS = [
  "And when storms hit — sharp words, arguments, hurtful misunderstandings — almost anyone else would have walked cleanly away.",
  "Even when days tested our patience and tears stung both of us, you stayed willing to hear my soul.",
  "You didn’t love only the easy, smiling parts of me; you stood beside my imperfect days too ❤️.",
  "And when strict words at home or scoldings make you feel you have no one to open up to, my heart opens wider for you 🕯️.",
  "Whenever busy hours trap me away from texting fast, our real history screams louder than a quiet screen.",
  "Through heavy silences and bruised pride, understanding always walked back into our hands because neither of us gave up.",
  "You taught me that real strength isn’t loud anger — it’s choosing love and patience even while hurting.",
]; // 7

const CHAPTER3_BEATS = [
  "If you’re reading this in a silent room wishing somebody actually listened, remember ONE soul hears your whole heart 🥹.",
  "Right this second, invisible arms are wrapped gently around your back reminding you how deeply proud of you I am.",
  "No passing bad mood, strict rule, or quiet phone gets to steal how precious and special you are in my eyes.",
  "Let every tight knot inside your chest loosen right now — you don’t have to carry life alone anymore.",
  "Keep your chin held gracefully high, My Queen 👸; brighter, softer chapters are walking straight toward us.",
]; // 5

const CHAPTER4_BEATS = [
  "Someday soon, offline screens turn into kitchen laughter, rainy chai together, and falling asleep hand in hand 💍.",
  "Imagine our peaceful home where no scolding or distance ever separates us when you just want a tight hug.",
  "I want decades of slow mornings, forehead kisses before leaving home, and growing grey still adoring your eyes ❤️.",
  "Every lonely wait we endure now becomes the exact bridge carrying us straight into our forever life side by side.",
  "Until I catch you in real arms, tuck these words safely into your pocket and feel me beside every breath 💋.",
  "Loving you isn’t just for sunny weekends — it’s for ordinary Tuesdays, sleepy midnights, and every year ahead.",
  "One day we’ll smile over these quiet waiting chapters while holding hands freely anywhere we want.",
  "Forever starts gently right inside small loyal moments like choosing each other again today.",
  "Even miles away, my heart beats cleanly in time with yours — never fading, never switching off ❤️.",
  "Thank you for trusting me with your heart; I want to spend my whole life proving it was worth every beat.",
  "Always yours in heart, always cheering loudest for your dreams, always grateful for my best life partner 👸.",
  "Keep smiling that gorgeous smile for me — nobody on earth outshines you inside my universe 😍.",
  "Sending a hundred hugs and soft forehead kisses 💋 across whatever sits between us right now ❤️.",
]; // 13

const MIDNIGHT_VERSES = [
  "At 12:00 night, even the quiet ceiling feels warmer knowing the exact same midnight moon watches over us both 🌙.",
  "Drop every hurt word from today beside your bed — midnight here belongs strictly to softness, safety, and forehead kisses 💋.",
  "Even while the whole house is asleep and dreams feel lonely, one heart stays awake holding yours gently till morning light ❤️.",
  "Wrap your blanket tight around your shoulders and imagine my chin resting softly on your hair till sleep arrives 🫂.",
  "Nothing waiting tomorrow morning is scary enough to shake a girl loved this deeply under 12:00 midnight stars 🥹.",
  "Let every tired worry evaporate into midnight air right now — rest your sweet eyes knowing you’re cherished endlessly 💗.",
  "Under dark velvet skies, my loyalty glows even brighter beside your pillow tonight, My Queen 👸🌙.",
]; // 7

const BUTTONS = [
  "Open this story",
  "Turn the page",
  "Read slowly",
  "Step inside",
  "Follow the stars",
] as const; // 5

const CH_TITLES_SET: readonly [string, string, string, string][] = [
  ["Where silence softened", "Standing through storms", "Right beside your heart", "Our tomorrow ahead"],
  ["The spark I noticed", "Loyalty over pride", "Never carrying alone", "Walking into forever"],
  ["Before you walked in", "Healing hurt with grace", "One voice in your corner", "Morning light together"],
  ["How rare you are", "Staying when it hurt", "Warm shelter right here", "Hands held for life"],
  ["Tiny truths I adore", "Patience that proved me wrong", "Listening past the noise", "Every season with you"],
  ["Quiet gratitude", "Stronger after fights", "You make life special", "Counting down to us"],
  ["Seeing your soft soul", "Choosing understanding", "Brave in every hour", "Our peaceful home ahead"],
]; // 7

function buildStorySeed(index: number, isMidnight: boolean): StorySeed {
  const titles = isMidnight ? MIDNIGHT_TITLES : DAY_TITLES;
  const title = titles[index % titles.length];
  const chs = pick(CH_TITLES_SET, index, isMidnight ? 3 : 0);
  const button = pick(BUTTONS, index, isMidnight ? 2 : 0);
  return {
    title,
    scene: pick(SCENES_OPEN, index, 0),
    ch1Title: chs[0],
    ch2Title: chs[1],
    ch3Title: chs[2],
    ch4Title: chs[3],
    finaleTitle: isMidnight ? `🌙 ${title.replace(/^🌙\s*/, "")} · For My Queen 👸` : `${title} ❤️`,
    button: isMidnight ? `🌙 ${button}` : button,
  };
}

export const DAY_STORY_COUNT = DAY_TITLES.length;       // 108
export const MIDNIGHT_STORY_COUNT = MIDNIGHT_TITLES.length; // 108

export function buildDynamicStory(cycle: number, phase: Phase): {
  story: StoryConfig;
  editionId: string;
  isMidnightSpecial: boolean;
} {
  const isMidnightSpecial = phase === "midnight";
  const count = isMidnightSpecial ? MIDNIGHT_STORY_COUNT : DAY_STORY_COUNT;
  const idx = ((cycle % count) + count) % count;

  const paletteList = isMidnightSpecial ? MIDNIGHT_THEMES : DAY_THEMES;
  const themeDef = paletteList[idx % paletteList.length];
  const seed = buildStorySeed(idx, isMidnightSpecial);

  const pet = pick(PETS, cycle, 0);
  const b1 = pick(CHAPTER1_BEATS, cycle, 1);
  const b2 = pick(CHAPTER2_BEATS, cycle, 2);
  const b3 = pick(CHAPTER3_BEATS, cycle, 3);
  const b4 = pick(CHAPTER4_BEATS, cycle, 4);
  const midVerse = pick(MIDNIGHT_VERSES, cycle, 5);
  const opener = pick(SCENES_OPEN, cycle, 6);

  const chapters: Chapter[] = [
    {
      id: `st-${idx}-1`,
      title: seed.ch1Title,
      sky: themeDef.skies[0],
      lines: [
        isMidnightSpecial ? `🌙 Story ${idx + 1} · ${opener}, ${pet}.` : `${opener}, ${pet}.`,
        b1,
        pick(CHAPTER1_BEATS, cycle, 5),
      ],
      yourLines: [],
    },
    {
      id: `st-${idx}-2`,
      title: seed.ch2Title,
      sky: themeDef.skies[1],
      lines: [
        b2,
        pick(CHAPTER2_BEATS, cycle, 4),
        isMidnightSpecial ? midVerse : `Thank you for staying real, loyal, and understanding with all your heart, ${pet}.`,
      ],
      yourLines: [],
    },
    {
      id: `st-${idx}-3`,
      title: seed.ch3Title,
      sky: themeDef.skies[2],
      lines: [
        b3,
        isMidnightSpecial ? pick(MIDNIGHT_VERSES, cycle, 2) : pick(CHAPTER3_BEATS, cycle, 2),
        `Even when screens go quiet, my heart never steps away from yours, ${pet} 💗.`,
      ],
      yourLines: [],
    },
    {
      id: `st-${idx}-4`,
      title: seed.ch4Title,
      sky: themeDef.skies[3],
      lines: [
        b4,
        pick(CHAPTER4_BEATS, cycle, 6),
        isMidnightSpecial ? `🌙 Rest easy under these midnight stars, ${pet} 💋❤️.` : `Carry this warmth into your next hour, ${pet} ❤️💋.`,
      ],
      yourLines: [],
    },
  ];

  const storyConfig: StoryConfig = {
    theme: themeDef.theme,
    finishLabel: themeDef.finish,
    lastActionLabel: themeDef.last,
    intro: {
      kicker: isMidnightSpecial
        ? `🌙 12:00 Night Special · Story #${idx + 1} · For ${pet}`
        : `✨ Story #${idx + 1} · For ${pet}`,
      title: seed.title,
      button: seed.button,
    },
    chapters,
    finale: {
      title: seed.finaleTitle,
      lines: isMidnightSpecial
        ? [midVerse, b4, `Sweetest midnight dreams, ${pet} — loved endlessly tonight 🌙❤️💋.`]
        : [b3, b4, `Always beside you in heart, ${pet} — online or offline ❤️💋.`],
    },
    togetherSince: "",
    voiceNote: "",
    voiceNoteLabel: "Press play. This one's my voice.",
  };

  return {
    story: storyConfig,
    editionId: `${isMidnightSpecial ? "midnight" : "day"}-${cycle}-${idx}`,
    isMidnightSpecial,
  };
}
