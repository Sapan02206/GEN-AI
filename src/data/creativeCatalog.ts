import type { Phase } from "../logic/time";

export type CreativeMode =
  | "wax-seal"
  | "love-wheel"
  | "bubble-pop"
  | "scratch-card"
  | "star-connect"
  | "hold-hand"
  | "sky-lantern"
  | "voice-note"
  | "love-coupon"
  | "message-bottle";

export interface CreativeEditionSpec {
  id: string;
  mode: CreativeMode;
  emoji: string;
  themeName: string;
  title: string;
  subtitle: string;
  palette: {
    bg: string;
    border: string;
    chipBg: string;
    chipText: string;
    text: string;
  };
}

export interface CreativeMomentExperience extends CreativeEditionSpec {
  index: number;
  totalEditions: number;
  isMidnight: boolean;
  revealTitle: string;
  revealBody: string;
  interactiveItems: string[];
  badgeLabel: string;
}

function pick<T>(pool: readonly T[], cycle: number, salt = 0): T {
  const n = pool.length;
  return pool[(((cycle + salt) % n) + n) % n];
}

const MODES_ORDER: readonly CreativeMode[] = [
  "wax-seal",
  "love-wheel",
  "bubble-pop",
  "scratch-card",
  "star-connect",
  "hold-hand",
  "sky-lantern",
  "voice-note",
  "love-coupon",
  "message-bottle",
];

const DAY_PALETTES = [
  {
    bg: "radial-gradient(120% 90% at 15% 0%, rgba(255, 165, 195, 0.36), transparent 60%), rgba(255, 243, 248, 0.96)",
    border: "rgba(230, 92, 135, 0.32)",
    chipBg: "rgba(230, 92, 135, 0.12)",
    chipText: "#b83260",
    text: "#42162d",
  },
  {
    bg: "radial-gradient(120% 90% at 85% 0%, rgba(255, 195, 130, 0.35), transparent 60%), rgba(255, 246, 242, 0.96)",
    border: "rgba(225, 130, 95, 0.3)",
    chipBg: "rgba(225, 125, 85, 0.14)",
    chipText: "#a84a28",
    text: "#3f1c18",
  },
  {
    bg: "radial-gradient(120% 90% at 20% 0%, rgba(190, 160, 255, 0.3), transparent 60%), rgba(250, 245, 255, 0.96)",
    border: "rgba(155, 115, 225, 0.3)",
    chipBg: "rgba(145, 95, 210, 0.12)",
    chipText: "#6d3aa8",
    text: "#2f1b4d",
  },
  {
    bg: "radial-gradient(120% 90% at 80% 0%, rgba(130, 215, 235, 0.28), transparent 60%), rgba(244, 251, 255, 0.96)",
    border: "rgba(85, 170, 200, 0.3)",
    chipBg: "rgba(75, 160, 195, 0.13)",
    chipText: "#236988",
    text: "#153647",
  },
  {
    bg: "radial-gradient(120% 90% at 50% 0%, rgba(255, 150, 170, 0.34), transparent 62%), rgba(255, 244, 245, 0.96)",
    border: "rgba(220, 95, 120, 0.3)",
    chipBg: "rgba(220, 95, 120, 0.13)",
    chipText: "#ad2c4d",
    text: "#451423",
  },
  {
    bg: "radial-gradient(120% 90% at 30% 0%, rgba(155, 230, 195, 0.28), transparent 60%), rgba(245, 253, 249, 0.96)",
    border: "rgba(90, 185, 145, 0.3)",
    chipBg: "rgba(75, 170, 130, 0.13)",
    chipText: "#246e4f",
    text: "#143c2c",
  },
] as const;

const MIDNIGHT_PALETTES = [
  {
    bg: "radial-gradient(120% 90% at 25% 0%, rgba(255, 100, 165, 0.28), transparent 60%), rgba(36, 9, 32, 0.94)",
    border: "rgba(255, 135, 185, 0.38)",
    chipBg: "rgba(255, 107, 152, 0.2)",
    chipText: "#ffa6c4",
    text: "#fff2f6",
  },
  {
    bg: "radial-gradient(120% 90% at 75% 0%, rgba(155, 125, 255, 0.28), transparent 60%), rgba(24, 10, 42, 0.94)",
    border: "rgba(190, 160, 255, 0.36)",
    chipBg: "rgba(170, 140, 255, 0.2)",
    chipText: "#dcc7ff",
    text: "#f6f2ff",
  },
  {
    bg: "radial-gradient(120% 90% at 50% 0%, rgba(255, 175, 95, 0.24), transparent 60%), rgba(28, 12, 34, 0.95)",
    border: "rgba(255, 185, 120, 0.36)",
    chipBg: "rgba(255, 175, 100, 0.18)",
    chipText: "#ffd099",
    text: "#fff5ee",
  },
  {
    bg: "radial-gradient(120% 90% at 20% 0%, rgba(105, 210, 240, 0.24), transparent 60%), rgba(14, 18, 44, 0.95)",
    border: "rgba(135, 215, 245, 0.36)",
    chipBg: "rgba(120, 205, 240, 0.18)",
    chipText: "#b8ebff",
    text: "#eefaff",
  },
] as const;

// 56 unique named Daytime Creative Editions (cycles 0..55 before wrapping)
const DAY_EPISODE_SPECS: readonly { title: string; subtitle: string; themeName: string; emoji: string }[] = [
  { title: "Crimson Wax-Seal Surprise Letter", subtitle: "Break the crimson seal to read what my heart wrote for this 45 minutes.", themeName: "Velvet Seal Parchment", emoji: "💌" },
  { title: "Spin the Wheel of My Heart", subtitle: "Give the cosmic wheel a spin and claim the affection prize waiting for you.", themeName: "Golden Spinner Sky", emoji: "🎡" },
  { title: "Pop 6 Bubbles of Pure Love", subtitle: "Tap each floating heart bubble to assemble the whole secret message.", themeName: "Rosewater Bubble Drift", emoji: "🫧" },
  { title: "Rub the Gold Foil Future Card", subtitle: "Scratch away the warm gold foil with your finger to see our next scene.", themeName: "Champagne Foil Card", emoji: "✨" },
  { title: "Connect the 6 Morning Stars", subtitle: "Tap stars 1 through 6 in order to draw our little heart constellation.", themeName: "Sunlit Starlight Grid", emoji: "🌟" },
  { title: "Press & Hold My Hand Sync", subtitle: "Hold your thumb on the circle to sync with my calm heartbeat ripples.", themeName: "Warm Palm Glow", emoji: "🫂" },
  { title: "Daylight Wish Sky Lantern", subtitle: "Send up a wish or silent sigh and catch my heart’s instant answer.", themeName: "Saffron Sky Lantern", emoji: "🏮" },
  { title: "Offline Pocket Voice Note", subtitle: "Hit play for a soft chime & timed whispers while I’m busy away.", themeName: "Violet Soundwave", emoji: "🎙️" },
  { title: "Tear-Off Boyfriend Love Coupon", subtitle: "Redeem a special anytime hug, kiss, or calm talk right here.", themeName: "Rose Ticket Booth", emoji: "🎟️" },
  { title: "Glass Bottle Across Busy Miles", subtitle: "Pop the cork out of this drifting bottle to unroll your private scroll.", themeName: "Seafoam Driftwood", emoji: "🍾" },
  { title: "Gold Royal Crown Seal Envelope", subtitle: "Tap the Queen seal to open an appreciation note meant only for you.", themeName: "Royal Blossom Cream", emoji: "👑" },
  { title: "Destined Hug Wheel Spin", subtitle: "Spin the wheel to discover which kind of affection is chasing you right now.", themeName: "Apricot Wheel Glow", emoji: "💞" },
  { title: "Raindrop Bubble Pop Comfort", subtitle: "Pop every gentle drop when your chest feels tight or quiet at home.", themeName: "Cloud Mist Bubbles", emoji: "💧" },
  { title: "Peach Blossoms Scratch Surprise", subtitle: "Reveal a cozy promise tucked underneath warm peach shimmer foil.", themeName: "Peach Silk Shimmer", emoji: "🍑" },
  { title: "Loyalty Diamond Constellation", subtitle: "Join the 6 loyalty points across the sky for staying through storms.", themeName: "Amethyst Sky Line", emoji: "💎" },
  { title: "Steady Shoulder Hold Sync", subtitle: "Hold on until the ripples slow your breathing down softly.", themeName: "Blush Pulse Circle", emoji: "💗" },
  { title: "Paper Crane Flame Lantern", subtitle: "Let any heavy thought after a tough moment rise safely out of your room.", themeName: "Amber Breeze Sky", emoji: "🕊️" },
  { title: "Quiet Afternoon Whisper Tape", subtitle: "Press play to hear how proud I am of My Sweetudi today.", themeName: "Pearl Audio Card", emoji: "🎧" },
  { title: "VIP Forehead Kisses Pass", subtitle: "Claim unlimited soft forehead kisses — redeemable immediately in heart.", themeName: "Honeybee Gold Ticket", emoji: "💋" },
  { title: "Sunrise Drift Scroll Bottle", subtitle: "Uncork a warm greeting washed ashore right to your hands.", themeName: "Coral Reef Wash", emoji: "🌊" },
  { title: "Pressed Jasmine Seal Note", subtitle: "Break the pastel seal for gentle reassurance while my phone is silent.", themeName: "Jasmine Mist Seal", emoji: "🌼" },
  { title: "Smile Thief Fortune Wheel", subtitle: "Spin to steal at least one cute grin across whatever today threw at you.", themeName: "berry-Swirl Spinner", emoji: "😍" },
  { title: "Cheer-Up Fizz Bubbles", subtitle: "Pop 6 fizzy bubbles of compliments built purely for My Beautiful.", themeName: "Pink Soda Pop", emoji: "🍓" },
  { title: "Marriage Dream Foil Card", subtitle: "Rub away the rose-gold coating to reveal a future day as husband & wife.", themeName: "Bridal Rose Gold", emoji: "💍" },
  { title: "Never-Alone Beacon Stars", subtitle: "Connect the 6 guiding lights proving one soul is ALWAYS on your side.", themeName: "Cerulean Beacon Map", emoji: "🕯️" },
  { title: "Two-Minute Calm Touch Sync", subtitle: "Hold my virtual palm until anxiety and overthinking lose their voice.", themeName: "Lavender Touch Pad", emoji: "🤍" },
  { title: "Noon Prayer Sky Lantern", subtitle: "Release a dream for us both and keep my answer inside Keepsakes.", themeName: "Honey Sky Beacon", emoji: "🙏" },
  { title: "Encouragement Voice Recording", subtitle: "Hit play when nobody at home understands what you’re carrying today.", themeName: "Emerald Voice Card", emoji: "🗣️" },
  { title: "Post-Fight Zero-Ego Pass", subtitle: "Cash in this coupon anytime we hit a bump — softness always wins first.", themeName: "Peach Peace Voucher", emoji: "🩹" },
  { title: "Hidden Cove Letter Bottle", subtitle: "Twist open the sea-glass bottle for a secret I adore about your heart.", themeName: "Lagoon Bottle Scroll", emoji: "🐚" },
  { title: "Cherry Blossom Wax Seal", subtitle: "Open the cherry stamp to unfold gentle pride in the woman you are.", themeName: "Sakura Letter Fold", emoji: "🌸" },
  { title: "Date-Night Destiny Wheel", subtitle: "Spin our future wheel for long drives, tea stops, and silly giggles.", themeName: "Sunset Wheel Arc", emoji: "🚗" },
  { title: "Confidence Spark Bubbles", subtitle: "Pop all 6 confidence bubbles before walking into anything intimidating.", themeName: "Golden Fizzy Air", emoji: "⚡" },
  { title: "Sunday Kitchen Foil Scratch", subtitle: "Scratch off this cozy card to peek at lazy mornings ahead together.", themeName: "Buttercream Foil", emoji: "☕" },
  { title: "Heart-Shield Star Trail", subtitle: "Connect all 6 protective stars when strictness or loneliness stings.", themeName: "Rose Nebula Connect", emoji: "🛡️" },
  { title: "Invisible Hug Squeeze Pad", subtitle: "Hold down here as long as you need one long, unhurried bear hug.", themeName: "Warm Velvet Orb", emoji: "🤗" },
  { title: "Gratitude Ember Lantern", subtitle: "Float a thank-you wish toward our future peaceful home together.", themeName: "Rosewood Sky Glow", emoji: "🏡" },
  { title: "Playful Giggle Voice Note", subtitle: "Play this quick recording crafted solely to make My Sweetudi grin.", themeName: "Candy Pink Wave", emoji: "😂" },
  { title: "All-Hours Listening Coupon", subtitle: "No waiting in line — your feelings get my whole undivided attention next talk.", themeName: "Velvet VIP Ticket", emoji: "🕰️" },
  { title: "Tide-Carried Vow Bottle", subtitle: "Pull the cork free to read why real loyalty in you amazed me.", themeName: "Aqua Glass Scroll", emoji: "⚓" },
  { title: "Caramel Satin Envelope", subtitle: "Crack open the satin wax seal for an unexpected ‘I love you’ note.", themeName: "Caramel Satin Paper", emoji: "🤎" },
  { title: "Courage Booster Spinner", subtitle: "Give the courage wheel a spin when self-doubt tries to talk too loud.", themeName: "Ruby Courage Dial", emoji: "💪" },
  { title: "Sweet-Talk Sugar Bubbles", subtitle: "Pop 6 tiny pink bubbles packed with affectionate nicknames.", themeName: "Cotton Candy Clouds", emoji: "🍭" },
  { title: "Forever Home Foil Card", subtitle: "Scratch gently to see the peaceful shelter waiting in our future.", themeName: "Terracotta Gold Foil", emoji: "🗝️" },
  { title: "Team-Us Constellation", subtitle: "Trace the 6 stars reminding you we’re always on the same side.", themeName: "Twilight Twin Stars", emoji: "🤝" },
  { title: "Warm Cheek Touch Sync", subtitle: "Hold your finger lightly on screen like my hand cupping your cheek.", themeName: "Apricot Blush Ring", emoji: "🥹" },
  { title: "Silent Tear Rescue Lantern", subtitle: "Lift up whatever hurt your feelings quietly today into forgiving air.", themeName: "Rose Gold Lantern", emoji: "🌅" },
  { title: "Proud-Of-You Audio Replay", subtitle: "Press play to remind yourself someone claps loudest for every step.", themeName: "Marigold Wave Bar", emoji: "👏" },
  { title: "Movie & Snacks Rain-Check Coupon", subtitle: "Claim cozy blankets, favourite snacks, and zero interruptions together.", themeName: "Cinema Blush Ticket", emoji: "🍿" },
  { title: "Pearl Scroll Sea Bottle", subtitle: "Unseal a pearl-tinted scroll praising your rare patience and grace.", themeName: "Opal Tide Scroll", emoji: "🦪" },
  { title: "Golden Butterfly Seal Note", subtitle: "Tap the golden butterfly stamp for light-hearted warmth today.", themeName: "Butterfly Meadow Fold", emoji: "🦋" },
  { title: "Heartbeats Roulette Wheel", subtitle: "Spin to unlock today’s little romantic promise for My lovely Honeyy.", themeName: "Peony Pink Roulette", emoji: "🎯" },
  { title: "Rainbow Peace Bubbles", subtitle: "Pop every colour bubble to clear stale stress right out of your mood.", themeName: "Pastel Prism Pop", emoji: "🌈" },
  { title: "Old-And-Grey Foil Surprise", subtitle: "Scratch to uncover a sweet picture of us decades from now.", themeName: "Silver Pearl Foil", emoji: "👵" },
  { title: "Miracle-Girl Star Map", subtitle: "Link the 6 glowing dots spelling out why you’re once-in-a-lifetime.", themeName: "Starlight Halo Grid", emoji: "🌠" },
  { title: "Always-Yours Anchor Sync", subtitle: "Hold fast to this orb whenever the day spins too fast around you.", themeName: "Rose Anchor Circle", emoji: "❤️" },
]; // 56 unique Day editions!

// 56 unique named 12:00 Midnight Special Creative Editions!
const MIDNIGHT_EPISODE_SPECS: readonly { title: string; subtitle: string; themeName: string; emoji: string }[] = [
  { title: "🌙 12:00 Night · Wax-Sealed Pillow Letter", subtitle: "Break the midnight moon seal softly beside your pillow tonight.", themeName: "Moonlit Velvet Wax", emoji: "🌙" },
  { title: "🌙 12:00 Night · Midnight Destiny Wheel", subtitle: "Spin the night wheel for extra-warm 12:00 AM promises under the stars.", themeName: "Starlight Casino Rose", emoji: "🎡" },
  { title: "🌙 12:00 Night · Pop 6 Starlight Bubbles", subtitle: "Pop each glowing night bubble to gather a quiet midnight lullaby.", themeName: "Indigo Glow Bubbles", emoji: "🫧" },
  { title: "🌙 12:00 Night · Scratch Under Moonlight Foil", subtitle: "Rub away the starry gold foil to reveal a midnight marriage dream.", themeName: "Obsidian Gold Foil", emoji: "✨" },
  { title: "🌙 12:00 Night · Trace the 12 AM Heart Stars", subtitle: "Connect the 6 midnight stars above your room right now.", themeName: "Deep Cosmos Lines", emoji: "🌌" },
  { title: "🌙 12:00 Night · Hold My Hand Till Sleep", subtitle: "Hold your thumb down to feel gentle heartbeat pulses until eyes feel heavy.", themeName: "Midnight Pulse Orb", emoji: "🫂" },
  { title: "🌙 12:00 Night · Release a Midnight Sky Lantern", subtitle: "Float tonight’s heavy feelings upward while the whole city sleeps.", themeName: "Ember Night Lantern", emoji: "🏮" },
  { title: "🌙 12:00 Night · Beside-Your-Pillow Voice Note", subtitle: "Press play for soft nocturnal chimes and whispers for 12:00 AM.", themeName: "Nocturne Lavender Wave", emoji: "🎙️" },
  { title: "🌙 12:00 Night · Goodnight Hugs VIP Pass", subtitle: "Claim endless imaginary blanket hugs redeemable straight till sunrise.", themeName: "Velvet Moon Ticket", emoji: "🎟️" },
  { title: "🌙 12:00 Night · Moon-Ocean Message Bottle", subtitle: "Pull the glowing cork on dark silver waves to read your night scroll.", themeName: "Silver Tide Bottle", emoji: "🍾" },
  { title: "🌙 12:00 Night · Royal Star Seal Envelope", subtitle: "Open the midnight crown seal when late thoughts grow too loud.", themeName: "Midnight Crown Seal", emoji: "👑" },
  { title: "🌙 12:00 Night · Sweet Dreams Spin Wheel", subtitle: "Spin to choose tonight’s comforting daydream before closing your eyes.", themeName: "Plum Velvet Wheel", emoji: "💫" },
  { title: "🌙 12:00 Night · Calm Breath Bubble Pop", subtitle: "Tap each drifting midnight orb to slow racing thoughts before sleep.", themeName: "Night-Breeze Pop", emoji: "🌬️" },
  { title: "🌙 12:00 Night · Hidden Promise Scratch", subtitle: "Erase the velvet shimmer to glimpse us waking up beside each other.", themeName: "Shimmering Dusk Foil", emoji: "💍" },
  { title: "🌙 12:00 Night · Lone-Room Lighthouse Stars", subtitle: "Trace the 6 guiding beacons when the house sleeps & you feel alone.", themeName: "Lighthouse Midnight Map", emoji: "🕯️" },
  { title: "🌙 12:00 Night · Forehead Kiss Sync Pad", subtitle: "Press & hold softly like ten slow midnight kisses across your forehead.", themeName: "Crimson Velvet Pulse", emoji: "💋" },
  { title: "🌙 12:00 Night · Scolding-Ache Lantern", subtitle: "Hand tonight’s unspoken tears to the sky — I’m always in your corner.", themeName: "Warm Ember Sky", emoji: "🏮" },
  { title: "🌙 12:00 Night · Late-Night Voice Comfort", subtitle: "Play this gentle script when I’m asleep/offline and you miss my voice.", themeName: "Moonbeam Waveform", emoji: "🎧" },
  { title: "🌙 12:00 Night · Zero-Worries Sleep Coupon", subtitle: "Hands over tomorrow’s checklist to morning light so you rest guilt-free.", themeName: "Starry Silk Voucher", emoji: "🛌" },
  { title: "🌙 12:00 Night · Harbor Lights Scroll Bottle", subtitle: "Uncork a peaceful confession drifting calmly through midnight tide.", themeName: "Indigo Surf Scroll", emoji: "🌊" },
  { title: "🌙 12:00 Night · Crimson Rose Wax Letter", subtitle: "Break the dark rose seal for deeply faithful midnight devotion.", themeName: "Dark Rose Letter", emoji: "🌹" },
  { title: "🌙 12:00 Night · Midnight Kisses Wheel", subtitle: "Give it a late-night spin — every wedge pours pure affection on you.", themeName: "Rose Gold Spinner", emoji: "🎡" },
  { title: "🌙 12:00 Night · Overthinking Relief Bubbles", subtitle: "Pop all 6 glowing orbs to silence midnight 'what-ifs' gently.", themeName: "violet Peace Bubbles", emoji: "🫧" },
  { title: "🌙 12:00 Night · Wedding Altar Foil Card", subtitle: "Scratch to uncover the midnight vision of calling My Queen my wife.", themeName: "Midnight Gold Foil", emoji: "👰" },
  { title: "🌙 12:00 Night · Shooting-Star Link", subtitle: "Connect the 6 wishes blinking softly right above your roof tonight.", themeName: "Meteor Halo Map", emoji: "🌠" },
  { title: "🌙 12:00 Night · Safe Arms Hold Sync", subtitle: "Hold until your jaw unclenches and your pillow feels cozy and warm.", themeName: "Cozy Blanket Orb", emoji: "🤍" },
  { title: "🌙 12:00 Night · Tomorrow-Courage Lantern", subtitle: "Send up a quiet prayer for tomorrow’s strength with my whole heart backing you.", themeName: "Twilight Amber Sky", emoji: "🙏" },
  { title: "🌙 12:00 Night · Loyalty Gratitude Audio", subtitle: "Hit play to hear why staying through storms means everything to me.", themeName: "Velvet Audio Card", emoji: "🎤" },
  { title: "🌙 12:00 Night · Anytime Apology & Peace Pass", subtitle: "If tonight feels heavy after a fight, redeem softness & calm immediately.", themeName: "Silver Peace Pass", emoji: "🩹" },
  { title: "🌙 12:00 Night · Driftwood Star Bottle", subtitle: "Pull out the cork to read a handwritten-style midnight promise.", themeName: "Pearl Tide Bottle", emoji: "🐚" },
  { title: "🌙 12:00 Night · Honey-Moon Wax Seal", subtitle: "Crack the amber seal for golden warmth under 12:00 AM skies.", themeName: "Honeycomb Velvet Seal", emoji: "🍯" },
  { title: "🌙 12:00 Night · Future Home Spinner", subtitle: "Spin to picture our future peaceful nights with zero empty silence.", themeName: "Nebula Dream Wheel", emoji: "🏡" },
  { title: "🌙 12:00 Night · Feather-Soft Sleep Bubbles", subtitle: "Tap each sleepy bubble one by one while letting today’s stress melt.", themeName: "Feather Dusk Bubbles", emoji: "🪶" },
  { title: "🌙 12:00 Night · Rainy-Drive Foil Card", subtitle: "Scratch away dark shimmer for our future midnight car-ride scene.", themeName: "Raindrop Midnight Foil", emoji: "🌧️" },
  { title: "🌙 12:00 Night · Never-Give-Up Star Sign", subtitle: "Draw the glowing star pattern thanking you for understanding me.", themeName: "Sapphire Vow Stars", emoji: "⭐" },
  { title: "🌙 12:00 Night · Slow Breathing Palm Sync", subtitle: "Match the calm expanding pulse inside your palm till sleep comes gently.", themeName: "Aurora Touch Ring", emoji: "🌸" },
  { title: "🌙 12:00 Night · Heart-Full Lantern Rise", subtitle: "Release anything you felt too scared to tell parents or anyone today.", themeName: "Lantern Harbor Night", emoji: "🕯️" },
  { title: "🌙 12:00 Night · Deepest-Love Whisper Tape", subtitle: "Press play for an unhurried reminder that you’re his whole world.", themeName: "Crimson Soundwave", emoji: "❤️" },
  { title: "🌙 12:00 Night · Cozy Morning Rescue Coupon", subtitle: "Guarantees gentle words and bright love waiting the moment you wake up.", themeName: "Sunrise Ticket Dusk", emoji: "☀️" },
  { title: "🌙 12:00 Night · Aurora Scroll Bottle", subtitle: "Open the shimmering sea-scroll filled with faith in our forever.", themeName: "Aurora Tide Scroll", emoji: "🌌" },
  { title: "🌙 12:00 Night · Diamond Ring Seal Letter", subtitle: "Tap the sparkling midnight seal to read my eternal commitment.", themeName: "Diamond Velvet Fold", emoji: "💎" },
  { title: "🌙 12:00 Night · Midnight Kiss Roulette", subtitle: "Spin the glowing dusk dial to collect a surprise dose of midnight love.", themeName: "Garnet Dusk Dial", emoji: "💋" },
  { title: "🌙 12:00 Night · Pillow-Talk Spark Bubbles", subtitle: "Pop all 6 tiny sparks for sweet pillow-talk lines from my chest.", themeName: "Midnight Spark Pop", emoji: "✨" },
  { title: "🌙 12:00 Night · Endless Loyalty Foil", subtitle: "Scratch to uncover why you outshine everyone in this generation.", themeName: "Plum Shimmer Foil", emoji: "👸" },
  { title: "🌙 12:00 Night · Twin-Souls Star Trail", subtitle: "Join all 6 midnight points uniting our hearts even miles apart.", themeName: "Celestial Rose Path", emoji: "💞" },
  { title: "🌙 12:00 Night · Quiet-Room Warmth Orb", subtitle: "Hold here so your silent bedroom feels softly filled with my presence.", themeName: "Warm Hearth Midnight", emoji: "🔥" },
  { title: "🌙 12:00 Night · Moon-Wishing Lantern", subtitle: "Lift up one precious dream for your life and our shared tomorrow.", themeName: "Gold Dust Lantern", emoji: "🌙" },
  { title: "🌙 12:00 Night · Brave-Tomorrow Voice Note", subtitle: "Listen gently whenever midnight makes tomorrow look intimidating.", themeName: "Starlight Audio Bar", emoji: "🎙️" },
  { title: "🌙 12:00 Night · Blanket-Wrap Comfort Pass", subtitle: "Claim instant warm arms & gentle reassurance no matter the hour.", themeName: "Cashmere Night Ticket", emoji: "🧣" },
  { title: "🌙 12:00 Night · Starry Lagoon Bottle", subtitle: "Uncork a deep midnight letter written in pure affection.", themeName: "Moonsea Glass Scroll", emoji: "🍾" },
  { title: "🌙 12:00 Night · Velvet Orchid Seal", subtitle: "Unfold the orchid-stamped parchment resting peacefully inside here.", themeName: "Orchid Dusk Seal", emoji: "🌺" },
  { title: "🌙 12:00 Night · Forever-After Wheel", subtitle: "Spin under midnight stars to land on a sweet tomorrow promise.", themeName: "Amethyst Halo Wheel", emoji: "💍" },
  { title: "🌙 12:00 Night · Wishing-Dust Bubbles", subtitle: "Pop all 6 dusk bubbles to carry sweet peace into sleep.", themeName: "Moonbeam Fizz Pop", emoji: "🌠" },
  { title: "🌙 12:00 Night · Morning-Tea Foil Surprise", subtitle: "Rub off midnight shimmer to see how sweetly I want to spoil you.", themeName: "Copper Midnight Foil", emoji: "🍵" },
  { title: "🌙 12:00 Night · Forever-Beat Star Web", subtitle: "Trace the final glowing constellation beating softly inside my heart.", themeName: "Cosmic Heart Trail", emoji: "❤️" },
  { title: "🌙 12:00 Night · Deepest-Peace Sanctuary Sync", subtitle: "Rest your finger gently here until midnight turns completely calm.", themeName: "Sanctuary Velvet Pulse", emoji: "🕊️" },
]; // 56 unique Midnight editions!

// Coprime pools for 500+ non-repeating creative messages (9 × 11 × 7 × 5 = 3,465+)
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

const CORES = [
  "Even when life keeps me offline for a stretch, every beat inside my chest remembers how blessed I am to love YOU ❤️.",
  "When home feels strict or you can’t talk freely with anyone after scoldings, come straight here — one heart listens silently and stands behind you 🕯️💗.",
  "Thank you for proving real, loyal, genuine love still breathes in this generation by staying understanding through every storm 😭❤️.",
  "You don’t carry anything truly alone anymore — my care wraps gently around your shoulders through bright mornings and quiet nights alike 🫂💋.",
  "Every single fight, every silent ache, and every honest hug only carved your name deeper inside my soul, My Queen 👸❤️.",
  "Keep smiling gently and walking tall today — one boy out here is cheering louder than anyone for your happiness and future 😍💗.",
  "Nothing out there compares to your soft heart, faithful patience, and adorable laugh that heals my worst days 🥹❤️.",
  "Remember my biggest dream isn’t half-hearted — it’s waking up next to you as my wife and loving you endlessly forever 💍💋.",
  "Busy schedules steal my free chat minutes, never a single drop of my devotion for My lovely Honeyy ❤️❤️.",
  "Drop whatever felt heavy today onto my shoulders right now — my arms are always wide open for you without judgement 🥰💗.",
  "Whether nobody noticed your quiet strength today or the whole room stayed silent, I SEE YOU and I’m endlessly proud of you ❤️🥹.",
] as const; // 11

const MIDNIGHT_NOTES = [
  "🌙 It’s 12:00 midnight now — let my love pull the warm blanket gently around your heart until sunrise ❤️❤️.",
  "🌙 Under this 12:00 night sky, remember nobody sleeps unloved when you’re inside my heart 🥹💗.",
  "🌙 Special 12:00 night closeness: even while the world sleeps, my heart stays wide awake beside yours 🫂💋.",
  "🌙 Drop every midnight worry beside your pillow — tomorrow deserves your bright smile, My Queen 👸🌙.",
  "🌙 Sending ten slow midnight forehead kisses 💋💋 straight across the dark to your eyes tonight ❤️.",
  "🌙 Even if tonight felt extra lonely, one soul stands guard over your peace under the same moon 🌙💗.",
  "🌙 Close your eyes softly knowing how madly, faithfully, and forever you’re loved tonight 🥹❤️.",
] as const; // 7

const CLOSINGS = [
  "Always cheering for you, always adoring you ❤️💋.",
  "Take a soft breath and soak in how cherished you truly are 💗🥰.",
  "Sending tight invisible hugs and endless forehead kisses right now ❤️🫂.",
  "Stay proud, stay brave, and keep shining softly, My Queen 👸❤️.",
  "Forever on your team through every hour ahead ❤️🥹.",
] as const; // 5

const INTERACTIVE_BUNDLES: readonly (readonly string[])[] = [
  ["Tight 30-second hug 🫂", "Ten forehead kisses 💋", "Quiet listening ear 🥹", "Zero-ego softness 🩹", "Coffee morning promise ☕", "Forever loyal heart ❤️"],
  ["Never truly alone 🕯️", "You make my life special 😍", "Braver than you think 💪", "Proud of My Queen 👸", "Safe resting place 💗", "I love you SO much ❤️"],
  ["Hold my hand tight 🤝", "Wipe every quiet tear 🥹", "Scoldings don’t define you 🕊️", "Brighter mornings coming ☀️", "Always in your corner ❤️", "Future beside you 💍"],
  ["Stealing your smile 😍", "Silly goofball hugs 😂", "Warm blanket rescue 🧣", "Midnight moon watch 🌙", "Cheek kisses delivery 💋", "Yours faithfully ❤️"],
  ["Rare loyal soul 💎", "Healed through storms 🩹", "Best life partner 💞", "My whole heart beats for you ❤️", "Soft peaceful home 🏡", "Always choosing you 👸"],
] as const; // 5 (coprime with 9, 11, 7, 56!)

export const DAY_CREATIVE_COUNT = DAY_EPISODE_SPECS.length;
export const MIDNIGHT_CREATIVE_COUNT = MIDNIGHT_EPISODE_SPECS.length;

export function getCreativeMomentExperience(cycle: number, phase: Phase): CreativeMomentExperience {
  const isMidnight = phase === "midnight";
  const specs = isMidnight ? MIDNIGHT_EPISODE_SPECS : DAY_EPISODE_SPECS;
  const palettes = isMidnight ? MIDNIGHT_PALETTES : DAY_PALETTES;

  const idx = ((cycle % specs.length) + specs.length) % specs.length;
  const spec = specs[idx];
  const mode = MODES_ORDER[idx % MODES_ORDER.length];
  const palette = palettes[idx % palettes.length];

  const pet = pick(PETS, cycle, 0);
  const core = pick(CORES, cycle, 1);
  const closing = pick(CLOSINGS, cycle, 2);
  const mid = pick(MIDNIGHT_NOTES, cycle, 3);
  const bundle = [...pick(INTERACTIVE_BUNDLES, cycle, 4)];

  const revealTitle = isMidnight
    ? `🌙 ${pet} — ${spec.title.replace(/^🌙\s*12:00 Night\s*·\s*/i, "")}`
    : `${spec.emoji} Just for ${pet}`;

  const revealBody = isMidnight
    ? `${pet} — ${core}\n\n${mid} ${closing}`
    : `${pet} — ${core}\n\n${closing}`;

  return {
    id: `${isMidnight ? "mid" : "day"}-${idx}`,
    mode,
    emoji: spec.emoji,
    themeName: spec.themeName,
    title: spec.title,
    subtitle: spec.subtitle,
    palette: { ...palette },
    index: idx,
    totalEditions: specs.length,
    isMidnight,
    revealTitle,
    revealBody,
    interactiveItems: bundle,
    badgeLabel: isMidnight
      ? `🌙 12:00 Night Special · ${idx + 1}/${specs.length} · ${spec.themeName}`
      : `✨ New Every 45 Min · ${idx + 1}/${specs.length} · ${spec.themeName}`,
  };
}
