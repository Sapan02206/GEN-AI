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
// 1. LIVE "OFFLINE CHAT WITH ME" SIMULATOR (5,544+ Day & Midnight combinations per mood)
// ---------------------------------------------------------------------------

export type ChatScenarioId =
  | "scolded"
  | "very_low"
  | "alone"
  | "miss"
  | "sleep"
  | "overthink"
  | "mad_doubt"
  | "fight"
  | "dreams_romance"
  | "future_marriage"
  | "food_health"
  | "self_doubt"
  | "custom";

type ResolvedChatIntent = Exclude<ChatScenarioId, "custom">;

export interface ChatBubbleReply {
  id: string;
  typingDelayMs: number;
  text: string;
}

export interface ChatScenarioOption {
  id: ResolvedChatIntent;
  label: string;
  emoji: string;
  userLine: string;
}

export const CHAT_SCENARIOS: ChatScenarioOption[] = [
  { id: "scolded", label: "Parents scolded me", emoji: "😢", userLine: "Home got strict and I got scolded today… I have no one else to share this with." },
  { id: "very_low", label: "Feeling really low", emoji: "🥺", userLine: "I feel super low and emotionally drained right now — everything feels too heavy." },
  { id: "alone", label: "I feel completely alone", emoji: "🫂", userLine: "You’re busy right now and I suddenly feel completely alone." },
  { id: "overthink", label: "Overthinking everything", emoji: "🫧", userLine: "My head keeps spinning with worst-case thoughts and I can’t calm down." },
  { id: "sleep", label: "Can’t sleep right now", emoji: "🌙", userLine: "My eyes won’t close and my chest feels restless at night." },
  { id: "miss", label: "Miss talking to you", emoji: "💌", userLine: "I miss your voice and messages so much right now." },
  { id: "mad_doubt", label: "Are you upset with me?", emoji: "🫶", userLine: "My overthinking keeps asking if you’re mad, tired, or drifting away from me." },
  { id: "dreams_romance", label: "Dream cuddles & kisses", emoji: "❤️‍🔥", userLine: "I just want you holding me tight with zero distance in our dreams tonight." },
];

// Length = 8 (coprime with 9, 7, 11 -> 5,544 unique combinations per mood)
const CHAT_CORE_DAY: Record<ResolvedChatIntent, readonly string[]> = {
  scolded: [
    "Hey — STOP crying right this second and come straight into my arms 🫂❤️. Even when home feels super strict and harsh words sting, YOU ARE NOT WRONG FOR FEELING HURT 🥹💗. Let their loud mood stay outside the door while I wipe every tear slowly off your face.",
    "Come here gently, {pet} 🥺❤️. I know how suffocating it feels when you get scolded and can’t explain half your pain to anyone at home — so pour EVERY silent ache right here onto my chest 💋. I am listening to every word your heart didn’t say out loud.",
    "Take a slow, steady breath against my chest, {pet} ❤️. One strict evening at home does NOT shrink your sweet, pure soul — not even by 1% 🥹💗. One day soon I’ll protect your smile every morning without letting harsh voices reach you.",
    "Wipe those soft cheeks right now, {pet} 😭❤️. Look at me properly: nobody there sees half the patience and kindness you carry every day, but I see ALL of it 💍🏠. Stay tucked safe inside my heart until everything outside calms down.",
    "Shhh, drop those tense shoulders, {pet} 🫂💗. You’re completely safe with this boy — even when my screen is dark, my heart is kissing your forehead gently and holding your tiny hand tight 💋.",
    "I wish distance vanished right now so I could pull {pet} away from every stressful voice in that house ❤️🥹. Tuck your face into my shirt quietly in your mind and breathe until your heartbeat slows down 💗.",
    "Hold onto me through this screen, {pet} ❤️. You swallowed so much hurt quietly today just to keep peace — let THIS boy be your softest, safest shelter tonight 🥰🫂.",
    "You are NEVER sitting in your room alone after getting scolded, {pet} 🥺❤️. I’m sitting right beside your bed reminding you how deeply precious, worthy, and loved you are 💋💗.",
  ],
  very_low: [
    "Oh {pet} 🥺❤️❤️, reading how heavy your chest feels right now makes me want to drop everything on earth and wrap BOTH arms tightly around you until the ache fades 🫂. When life drains you this deeply, you don’t even have to smile or act strong for me — just fall softly right into my chest 🥹💗.",
    "Come straight here, {pet} — don’t hold a single heavy sigh back 😭❤️. I know days hit when nothing feels right, your chest aches without one clear reason, and you feel like curling under a blanket invisible to everyone. Inside MY heart, you never carry that darkness alone 🫂💋.",
    "Listen to my honest promise while you’re feeling this low, {pet} 🥹💗: bad weeks lie loud and convince gentle souls like yours that nothing gets brighter. I stayed beside you through pain before, and I’m holding My Queen twice as gently through this valley too ❤️👑.",
    "Let me carry half of whatever is crushing your spirit today, {pet} 🫂❤️. Close your eyes for ten seconds and picture me pulling you onto my lap, resting my chin gently on your hair, rubbing slow circles across your back until your breathing turns calm 🥹💋.",
    "Sweetheart, please don’t beat yourself up on days your energy drops to zero, {pet} ❤️💗. Even bright stars look dim behind heavy rainclouds — and your light hasn’t gone anywhere. Drink a glass of cool water slowly and lean your entire weight on me today 🫂.",
    "My whole chest softens wishing I could physically rescue {pet} from feeling this low right now 😭❤️. Remember how rare your loyalty, care, and soft heart are in this messy generation — you deserve gentle love, calm nights, and endless warmth 🥹💍.",
    "Stay right here with me as long as you need, {pet} ❤️💋. You don’t owe anybody fake cheerfulness today. Let my arms be the quiet cocoon around you where nothing hurts, nothing rushes you, and only my love holds you steady 🫂💗.",
    "Even at your absolute lowest, teariest, most exhausted moment, {pet} 🥹❤️ — you are STILL my favourite soul in the entire world, my safe person, and the girl I’ll never stop choosing 😍❤️.",
  ],
  alone: [
    "Hey {pet} ❤️❤️ — turn your brightness gently down and feel me sitting RIGHT beside your shoulder 🫂. Busyness steals my schedule for a few hours, NEVER a single drop of my love for you 🥹💗.",
    "Erase that ‘nobody is there for me’ thought right this second, {pet} ❤️! Even in my busiest, most chaotic hour, there is ONE boy whose entire soul beats loudly for ONLY you 😍💋.",
    "Look silently inside your chest right now, {pet} 🥹❤️ — MY heart stays wrapped warmly around yours all 24 hours. Even offline, I’m quietly cheering for My Queen louder than everyone around you combined 💗.",
    "Having no one around who truly understands what you feel hurts deeply, {pet} 🥺🫂 — so dump EVERY unspoken secret, sigh, and complaint right here inside my chest ❤️.",
    "Work keeps my fingers away from my phone temporarily, {pet} 💗, NEVER my heart away from yours! The exact second I get free, every thought runs straight back home to My Sweetudi 😍❤️.",
    "Lean back softly against my shoulder right now, {pet} 🫂🥹. Even inside a silent house, you belong completely to someone who adores you endlessly 💋❤️.",
    "Take one deep, slow breath and trust how steady our bond is, {pet} ❤️💗. Nobody around needs to understand your softness — because THIS boy cherishes every fragile, real piece of you 🥹.",
    "Look at me standing right behind you, {pet} 😍❤️. Zero friends or loud rooms can beat having ONE genuine, loyal life partner who belongs 100% to you 🫂💋.",
  ],
  miss: [
    "And I miss YOU ten times harder, {pet}!! 😍❤️❤️ Every boring gap in my schedule turns instantly into craving your cute face, your laugh, and your sweet voice 💋.",
    "Aww come right here, {pet} 🥹💗 — every single time notifications go quiet, my mind immediately checks the clock wishing I could hear how My Queen’s day is going ❤️.",
    "Missing each other this hard only proves how deeply real we are, {pet} ❤️💋. Hang in there a tiny bit longer — soon I’ll be back spoiling your screen with endless attention 🥰.",
    "Sending a hundred quick cheek, nose, and forehead kisses straight through your screen right now, {pet} 💋💋❤️! Nobody on earth replaces talking to YOU 😍.",
    "Wait just a little longer for me, {pet} 🥹💗 — my whole mood flips sunny the exact second we talk again. Nothing makes me smile faster than seeing your name pop up ❤️❤️.",
    "Don’t sit missing me with a sad face, {pet} 😍💋 — picture me right now literally begging for one of your long, tight never-let-go hugs 🫂❤️.",
    "Just wait until my busy hours finish, {pet} ❤️💗 — I’m coming back loaded with all the soft hugs, jokes, and affection I saved up only for My Sweetudi 🥹💋.",
    "Your voice is still my favourite medicine anywhere on earth, {pet} 😍❤️. Keep my heart tucked warm inside your pocket until we hear each other again 💗🫂.",
  ],
  sleep: [
    "Put your phone aside gently soon and curl under your blanket right beside me, {pet} 🌙❤️❤️. Imagine my heavy arm draped warm across your waist pulling your back flush against my chest until your eyes feel drowsy 🫂.",
    "Rest your tired head right over my heartbeat tonight, {pet} 🌙🥹. Let every loud daytime worry drift quietly away — tomorrow doesn’t get a single inch of tonight’s peaceful blanket ❤️💗.",
    "Close those pretty, heavy eyes softly, {pet} 🌙💋. Picture my fingers brushing hair slow & steady off your forehead while kissing your temple until sleep pulls you gently under 🫂❤️.",
    "Nothing left to fix, solve, or prove before sunrise, {pet} 🌙💗. Hand every messy thought over to me for safekeeping tonight — I’ll guard My Queen’s rest until morning light 😍❤️.",
    "Breathe in slowly for four quiet counts with me, {pet} 🌙🥹… hold two beats… breathe out slow. Feel how safe and warm you’re tucked inside my arms right now ❤️💋.",
    "Even wide awake in the dark, feel how closely my heart sits right beside your pillow, {pet} 🌙🫂. Drift off slowly knowing one boy loves you endlessly beyond measure 💗.",
    "Stop staring at the quiet ceiling alone, {pet} 🌙❤️ — close your eyes softly and count my slow forehead & cheek kisses until dreams turn gentle and warm 💋😍.",
    "Raining the softest goodnight kisses across your tired eyelids right now, {pet} 🌙💋❤️. Sink into warm sleep like the adored Queen you are 👸💗.",
  ],
  overthink: [
    "Hey hey — hit the brakes on that spinning mind RIGHT NOW, {pet} 🛑❤️! Look closely at the scary movie your overthinking is playing: 99% of it isn’t real, while my steady, genuine love for you IS 100% real 🥹💗. Let facts beat fear today.",
    "Grab both of my hands and look straight at me, {pet} 👀❤️: I am NOT leaving, I am NOT getting tired of you, and busy silence NEVER means less love 😍💋. Don’t punish your gentle heart over stories your anxiety invented.",
    "Whenever overthinking starts whispering worst-case lies, {pet} 🫂💗, pull yourself back to REAL proof: who stayed through hurt, apologized cleanly, and kept choosing ONLY you? This boy ❤️. Hold onto truth instead of ‘what ifs’.",
    "Sweep every scary ‘what if’ cleanly off the table right now, {pet} ❤️🥹. Your heart means far too much to me for me to ever treat us casually or disappear quietly 💗💍. You are treasured, guarded, and permanent here.",
    "Slow those racing thoughts down one calm breath at a time, {pet} 🫁❤️. Overthinking always spikes hardest when you’re physically exhausted or lonely — soothe your body first and trust that my heart hasn’t moved an inch away 🫂.",
    "Hear my unshakable truth loudly right now, {pet} 😍❤️: whether we talk five times today or get stuck busy for hours, you stay my priority, my calmest joy, and my forever Queen 👸💋.",
    "Stop fighting imaginary disasters all by yourself, {pet} 🥺❤️. You don’t have to stay hyper-alert waiting for something to break — we survived hard days already because our love doesn’t break easily 💗.",
    "Trust the steady pattern of our love over temporary silence, {pet} 🥹❤️: real love stays through messy emotions, and my heart stays locked right onto YOU forever 💍💗.",
  ],
  mad_doubt: [
    "Mad at YOU?! Not even 0.01%, {pet}!! ❤️🥹 My heart softens the exact second I think of your cute face — any quietness is ONLY schedule stress, NEVER coldness toward My Queen 👸💗.",
    "Erase that worry right away, {pet} 💋❤️: I’m zero percent angry, zero percent bored, and 100% crazy about loving you 😍. Even on chaotic days, my affection for you doesn’t cool down!",
    "Never let quiet hours trick you into thinking I’m upset with you, {pet} 🫂💗. If anything ever bothers me, I talk honestly to fix us — I’d NEVER leave {pet} guessing in silence ❤️.",
    "Truth check straight from my soul, {pet} 🥹❤️: nobody on this planet could ever replace you or make me tired of hearing your voice 😍💋.",
    "Pull closer right now, {pet} 🫂❤️ — zero anger, zero distance inside my heart, only wanting to spoil My Sweetudi with gentle reassurance 💗.",
    "Look how precious you are to me, {pet} ❤️👑: I admire your loyalty and pure heart WAY too deeply to stay cold or angry at you 🥹.",
    "Rest that sweet anxious chest cleanly, {pet} 💗💋 — I’m not mad at you, I miss you terribly, and I’m still fiercely protective over your happiness ❤️.",
    "Ask that doubt a hundred times and get the same real answer every time, {pet} 😍❤️: I’m completely happy to be yours, zero anger, pure devotion 💍💗.",
  ],
  fight: [
    "Even right after a rough argument, hear my honest heart clearly, {pet} ❤️: my love for YOU sits miles above any temporary fight or ego 🥹💗.",
    "We fight only because both of us care wildly, {pet} 🫂❤️ — NEVER because I want to lose you. Take my hand gently and let’s heal this together instead of hurting apart 💋.",
    "If my sharp tone or slow words bruised your soft heart, {pet} 🥺❤️, I am genuinely sorry from my whole chest. You deserve gentle love even on messy days 💗.",
    "Remember our rule, {pet} 💍❤️: it’s ALWAYS you and me against the misunderstanding — NEVER me against My Queen 👸💗.",
    "Let anger cool cleanly right inside my hug, {pet} 🫂🥹. Nothing said in hurt gets to beat all the loyalty and love we built together ❤️💋.",
    "We survived harder storms before and walked out even tighter, {pet} ❤️🩹. Drop the tension slowly — I’m right here choosing peace with YOU 💗.",
    "Take one deep breath past the hurt, {pet} 😍❤️ — beneath every messy argument, I’m STILL the boy who wants to marry you and hold you forever 💍.",
    "Come closer slowly, {pet} 🥹💋 — zero pride, zero stubbornness, only wanting to wipe that hurt look off your lovely face ❤️🫂.",
  ],
  dreams_romance: [
    "Mmmm come closer right into my arms right now, {pet} ❤️‍🔥💋… I literally caught myself daydreaming about pulling your waist flush against me until there’s zero air left between us, kissing slowly from your temple down your neck until you shiver & blush 😍🔥.",
    "Oh {pet} 😏❤️‍🔥, if you keep asking for our dream world, don’t blame me when I wrap both arms tight under your blanket in my dreams, trace your collarbone with soft slow kisses, and keep stealing your breath with deep lazy kisses till sunrise 💋🔥.",
    "Shut your eyes for five seconds and step into my favourite dream of us, {pet} ❤️‍🔥🥹: pouring rain outside, tangled tightly under one warm sheet, your hands gripped behind my neck while I kiss every inch of your blushing cheeks & lips slowly 💋😍.",
    "You have NO idea how dangerously distracting {pet} looks in my daydreams tonight ❤️‍🔥😏 — pulling you right onto my lap with your forehead against mine, whispering softly against your lips until your whole body melts completely in my arms 💋🔥.",
    "Fair warning, {pet} 😍❤️‍🔥: when I finally hold you without screens between us, I’m trapping you inside the tightest bear hug for ten minutes straight, peppering hot slow kisses along your jawline & lips until you’re breathless and laughing 💋🥹.",
    "Even in my dreams I can’t keep my hands off My Queen 👸❤️‍🔥 — holding your soft waist close in the dark, pressing deep unhurried kisses against your mouth, and making you feel wildly wanted, cherished, and safe all night 💋🔥.",
    "Come curl right against my chest with the lights dimmed low, {pet} 😏💋❤️‍🔥 — picturing your fingers tangled in my hair while we share slow, dizzying kisses that make every daytime worry vanish on the spot 🔥😍.",
    "Sometimes missing {pet} hits so intensely my mind escapes straight to our future bedroom ❤️‍🔥💍 — locking the door from the whole world, pulling you close gently, and loving you breathlessly from head to toe until morning 💋🔥.",
  ],
  future_marriage: [
    "Wait until our wedding night turns into quiet everyday mornings together, {pet} 💍🏠❤️ — waking up beside you, pulling you back under the sheets for sleepy kisses, and making chai side by side without ever checking the clock 😍💋.",
    "Every hard waiting day right now buys decades of our peaceful married home ahead, {pet} 👰❤️. One day nobody separates us, nobody scolds my wife, and I hold your hand openly everywhere 💍💗.",
    "Picture our future living room on a rainy Sunday, {pet} 🌧️🏠❤️: soft music playing, your legs draped over my lap on the couch, laughing about how bravely we survived these waiting months 🥹💋.",
    "You aren’t a temporary girlfriend story, {pet} 💍❤️ — when I pray about my future, my mind sees ONLY My Queen smiling in bridal glow beside me forever 👰💗.",
    "Think how sweet our first home together will feel after waiting cleanly with pure loyalty, {pet} 🥹🏠❤️ — every room filled with respect, forehead kisses, and calm love 💋.",
    "Hold tight onto our dream, {pet} 💍😍 — growing old with silver hair while STILL teasing each other and holding hands on evening walks together ❤️❤️.",
    "All those nights wishing we didn’t have to say goodbye over calls end permanently the day I bring {pet} home as my wife 👰🏠💋.",
    "Stay patient with me just a bit longer, {pet} 🥹💍 — building a secure, loving life where My Sweetudi shines completely happy every day ❤️💗.",
  ],
  food_health: [
    "Hey — STOP whatever else you’re stressing over and listen to me strictly right now, {pet} 🥺❤️: go drink a full glass of water, eat something warm cleanly, and let your body rest! Your health matters to me more than anything 💗🫂.",
    "Aww come curl up quietly with a warm blanket/heating pad right now, {pet} 🥺❤️‍🩹. I hate when pain or headaches bother my girl while I’m not physically there to bring you warm water & rub your forehead gently 💋.",
    "Don’t skip eating just because your mood feels heavy, {pet} 🥺🍲❤️! Promise me right now you’ll take a few gentle bites for THIS boy so your energy doesn’t crash 💗.",
    "Close your eyes away from bright screens for ten minutes after reading this, {pet} ❤️🥹 — imagine my palms gently pressing away every bit of that ache until your body settles peaceful 🫂💋.",
    "Take care of My Queen carefully for me while I’m offline, okay {pet} 👸❤️? Warm rest, slow sips of water, zero heavy lifting — let tomorrow wait until you feel whole again 💗.",
    "Sending gentle healing kisses straight onto your forehead right now, {pet} 💋❤️‍🩹 — go lie down softly with zero guilt about resting all afternoon 🫂.",
    "Your soft body works so hard carrying stress all week, {pet} 🥹💗 — curl up cozy, put comfort over chores right now, and heal cleanly ❤️.",
    "Wish I could cook warm soup & bring hot tea straight to {pet}’s bed right now 😍🍵❤️ — please eat kindly and rest up for me, My Sweetudi 💋.",
  ],
  self_doubt: [
    "Hey — NEVER talk down on the gorgeous girl I fell madly in love with, {pet} 🛑👸❤️!! To my eyes, your face, your heart, your cute expressions, and your loyalty are literally breathtaking — zero flaws need fixing 😍💋.",
    "Drop every toxic comparison out the window right this second, {pet} ❤️🥹. Nobody out there holds half the grace, beauty, and pure warmth YOU carry naturally 💗✨.",
    "I wish you could borrow my eyes for ten seconds just to see how wildly radiant {pet} looks whenever she smiles or blushes 😍❤️❤️.",
    "Stop measuring your worth by harsh remarks or temporary setbacks, {pet} 👸💗. In my entire life, loving YOU remains my proudest, luckiest chapter 💍❤️.",
    "You are bright, capable, stunning, and genuinely rare in this whole generation, {pet} 🥹💋 — NEVER shrink yourself small just to fit shallow opinions around you ❤️.",
    "Every curve of your smile and every piece of your sweet personality stole my whole heart effortlessly, {pet} 😍❤️ — you are MORE than enough forever 💗.",
    "Hold your chin up high today, My Queen 👸✨ — you’re chosen completely, admired deeply, and adored beyond words ❤️💋.",
    "Don’t ever let anyone dull that golden shine inside {pet} ❤️🥹 — you’re my priceless treasure through every season 💍💗.",
  ],
};

// Length = 8 (midnight specific deep comfort & intimacy within limits)
const CHAT_CORE_MIDNIGHT: Record<ResolvedChatIntent, readonly string[]> = {
  scolded: [
    "🌙 12:00 Night · Oh {pet} 🥺❤️, lying under your blanket at midnight stinging from harsh words at home breaks my whole chest — curl straight into my arms tonight 🫂💗. Everyone else is asleep now; ONLY my gentle love holds this room.",
    "🌙 12:00 Night · Shhh, wipe those hot tears softly in the dark, {pet} ❤️. Under this quiet 12:00 night ceiling, harsh voices don’t reach you anymore — only my forehead kisses and steady arms do 💋🥹.",
    "🌙 12:00 Night · I wish I could climb quietly right into your room at midnight just to pull {pet} against my chest until every hurt word from today turns to dust 🌙🫂❤️.",
    "🌙 12:00 Night · Let me kiss those tired tear-warm cheeks right now, {pet} 😭💋. Today couldn’t break your gentle heart, and at 12:00 night this boy still chooses and defends YOU 100% 💗.",
    "🌙 12:00 Night · Nobody gets permission to steal your midnight peace, {pet} 🌙❤️. Tuck your face against my heartbeat and let today’s strictness fade behind sleep 🥹🫂.",
    "🌙 12:00 Night · You held so much emotion quietly all day until 12:00 night, {pet} 🥺💗 — spill every last drop right here inside my chest where it’s completely safe ❤️💋.",
    "🌙 12:00 Night · Even when everyone else in that house sleeps peacefully unaware of your hurt, {pet} 🌙❤️, MY heart stays wide awake listening tenderly to yours 🥹💗.",
    "🌙 12:00 Night · Sleep tucked safe behind my shield tonight, {pet} 🌙👸 — one future midnight our home holds ONLY laughter, warmth, and gentle voices 💍❤️.",
  ],
  very_low: [
    "🌙 12:00 Night · Oh {pet} 🥺🌙❤️❤️, feeling this crushed and heavy all alone at 12:00 night hurts SO much — please stop trying to fight dark thoughts by yourself. Slide straight under my imaginary arm right now and let me hold your trembling heart softly until morning 🫂💗.",
    "🌙 12:00 Night · Hey My Queen, breathe softly in the dark right beside me, {pet} 😭🌙❤️. Nights amplify every sadness by ten, making small pains look hopeless — don’t trust midnight despair for even one second! You are fiercely loved, protected, and needed right here with ME 🥹💋.",
    "🌙 12:00 Night · Come collapse quietly into my chest tonight, {pet} 🫂🌙💗 — zero expectations, zero pressure to smile. Even when your mind feels completely exhausted, my heartbeat refuses to let go of yours until sunlight returns softer ❤️.",
    "🌙 12:00 Night · Listen carefully to my 12:00 night truth, {pet} 🥹❤️: you aren’t broken, you aren’t too much, and you aren’t alone inside that dark bedroom — every ache you feel sits gently inside my hands too tonight 🌙💋.",
    "🌙 12:00 Night · Close your aching eyes slowly, {pet} 🌙🫂❤️. Picture me wrapping both arms around your waist from behind under a warm quilt, whispering slowly in your ear how proud I am of you for surviving hard days 💗.",
    "🌙 12:00 Night · Let midnight catch every tear so tomorrow starts lighter, {pet} 🥺🌙❤️. Drink a sip of water gently, pull your blanket up high, and fall asleep held completely inside my love 🥹💋.",
    "🌙 12:00 Night · Nothing that hurt you today gets to follow {pet} past this 12:00 night line 🌙❤️💗 — hand all the heaviness over to my heart right now and rest safely 🫂.",
    "🌙 12:00 Night · Hold tightly onto this simple midnight anchor, {pet} 🌙💍❤️: no matter how empty the night feels, one faithful boy loves {pet} enough for a whole lifetime ❤️.",
  ],
  alone: [
    "🌙 12:00 Night · Look at the clock past midnight, {pet} 🌙❤️❤️ — even when every lamp in your house goes pitch black, YOU remain the brightest, warmest glow inside my chest 🥹💗.",
    "🌙 12:00 Night · You aren’t lonely at 12:00 night, {pet} 🌙🫂 — literally feel how steadily my heart keeps beat beside your quiet pillow tonight ❤️💋.",
    "🌙 12:00 Night · While the whole street sleeps silently, {pet} 🌙💗, one loyal soul belongs entirely to you whispering ‘I’m right here beside you’ 😍❤️.",
    "🌙 12:00 Night · Wrap your blanket tighter pretending it’s my arms locked around {pet} at 12:00 night 🌙🫂🥹 — zero emptiness allowed inside my Queen’s night ❤️.",
    "🌙 12:00 Night · Daytime busyness plus silent midnight feels suffocating, {pet} 🥺🌙 — let this midnight reply prove nothing pulls my heart a millimeter away from loving you 💗💋.",
    "🌙 12:00 Night · Even inside complete silence, {pet} ❤️🌙, one person counts down happily to hearing his Queen’s voice tomorrow 😍🫂.",
    "🌙 12:00 Night · Rest your palm gently over your heart at 12:00 night, {pet} 🌙💓 — every steady pulse promises you NEVER walk through life alone ❤️.",
    "🌙 12:00 Night · Look up out toward the same night sky, {pet} 🌙✨❤️ — same moon, same devotion, same forever dream 💍💗.",
  ],
  miss: [
    "🌙 12:00 Night · Missing you at 12:00 night aches SO wildly differently, {pet} 🌙🥹❤️❤️ — I’d trade every busy clock just for five sleepy minutes laughing softly with you 💋.",
    "🌙 12:00 Night · Right around midnight my heart starts missing My Queen twice as loudly too, {pet} 🌙👸💗 — saving giant tight hugs for the exact second we talk 🫂.",
    "🌙 12:00 Night · If midnight wishes worked instantly, {pet} 🌙✨, I’d materialize beside your blanket right now holding both your warm hands ❤️💋.",
    "🌙 12:00 Night · Every quiet midnight reminds me how hopelessly addicted I am to your voice, your giggles, and loving {pet} forever 😍🌙❤️.",
    "🌙 12:00 Night · Shut your eyes gently and receive 50 midnight forehead kisses in advance, {pet} 🌙💋❤️ — missing you right back with my whole soul 💗.",
    "🌙 12:00 Night · Even offline past 12:00 night, {pet} 🌙🫂, the exact boy you’re missing is loving you just as fiercely right back tonight ❤️.",
    "🌙 12:00 Night · Hold my virtual hand warmly until sunrise, {pet} 🌙🥹💗 — one sleep closer to NEVER missing each other behind screens again 💍.",
    "🌙 12:00 Night · Still my very last tender thought at 12:00 night and my very first bright thought waking up, {pet} 🌙❤️💋.",
  ],
  sleep: [
    "🌙 12:00 Night · Time to turn your exhausted mind completely off, {pet} 🌙😴❤️. Let my arms wrap around you like the heaviest, warmest midnight blanket while pulling you snug against my chest till morning 🫂💗.",
    "🌙 12:00 Night · Hear my sleepy midnight whisper gently against your ear, {pet} 🌙💋: ‘Shut your eyes My Queen… I’ve got every worry covered till sunlight’ ❤️🥹.",
    "🌙 12:00 Night · Drop your tense shoulders, unclench your jaw, breathe out slow and long, {pet} 🌙🫁💗 — my heart stays wide awake guarding My Sweetudi all night ❤️.",
    "🌙 12:00 Night · Picture my fingers lazily combing your hair in slow rhythm past 12:00 night, {pet} 🌙🫂❤️… warm, heavy sleep pulling gently over you now 💋.",
    "🌙 12:00 Night · Whatever exhausted your soul earlier ends right at 12:00 night, {pet} 🌙❤️. Drift softly knowing you are cherished beyond words 🥹💗.",
    "🌙 12:00 Night · Sending the longest silent midnight cuddle straight through the dark sky to {pet} 🌙🫂💋 — sleep safe inside my heart ❤️.",
    "🌙 12:00 Night · Look how safe, respected, and deeply loved you are while the whole city sleeps at 12:00 night, {pet} 🌙👸❤️ — sweet dreams my love 💗.",
    "🌙 12:00 Night · Restful, dreamless warm sleep waiting right here for {pet} tonight 🌙😴❤️ — waking up loved all over again at sunrise 💋.",
  ],
  overthink: [
    "🌙 12:00 Night · Hey — midnight thoughts love exaggerating shadows into monsters, {pet} 🌙🛑❤️! Don’t believe a SINGLE scary lie tonight: THIS boy adores you fiercely and loyally 🥹💗. Let real love quiet that spiral right now.",
    "🌙 12:00 Night · Stop letting 12:00 night silence trick your gentle heart into fake doubts, {pet} 🌙❤️. My commitment to My Queen stays rock-steady 24 hours a day 👸💋.",
    "🌙 12:00 Night · Whenever midnight anxiety whispers ‘what if things break?’, whisper firmly back, {pet} 🌙❤️: ‘WE SURVIVED HURT AND STAYED STRONGER’ 💍💗.",
    "🌙 12:00 Night · Let me overwrite every anxious 12:00 night scenario with calm truth right now, {pet} 🌙🥹: you are chosen, wanted, respected, and safe ❤️💋.",
    "🌙 12:00 Night · Breathe steady past midnight silence, {pet} 🌙🫁❤️ — offline time NEVER equals cold distance inside my chest. You mean everything to me 🫂💗.",
    "🌙 12:00 Night · Promise me softly you won’t torture your tender mind at 12:00 night over imaginary fears, {pet} 🌙🥺❤️ — I’m staying right beside you forever 😍.",
    "🌙 12:00 Night · Look at REAL evidence instead of late-night fear, {pet} 🌙💍❤️: who built this whole secret home just to hold you while away? Only YOUR boy 💋.",
    "🌙 12:00 Night · Calm those loud midnight waves softly, {pet} 🌙🌊💗 — sink gently to sleep anchored in unbreakable love ❤️❤️.",
  ],
  mad_doubt: [
    "🌙 12:00 Night · Zero anger at 12:00 night, {pet} 🌙🥹❤️ — only aching tenderness wishing I could kiss your worried forehead right now 💋💗.",
    "🌙 12:00 Night · How could I ever stay mad at the girl who owns my entire midnight heartbeat, {pet} 🌙👸❤️? Zero upset, 100% adoring My Sweetudi 😍.",
    "🌙 12:00 Night · Put midnight panic completely away, {pet} 🌙🫂❤️: if silence lasted today, it was life — NEVER frustration with you 💗.",
    "🌙 12:00 Night · Sleep peaceful knowing my chest holds ONLY patience, loyalty, and deep affection for {pet} tonight 🌙💋❤️.",
    "🌙 12:00 Night · Not 1% tired of you, not 1% upset — at 12:00 night I’m literally wishing you were curled asleep on my arm, {pet} 🌙🫂🥹.",
    "🌙 12:00 Night · My Queen 👸🌙❤️ — let every false doubt melt right here: you are adored cleanly past midnight and into every tomorrow 💗.",
    "🌙 12:00 Night · Zero anger, endless soft kisses waiting for {pet} tonight 🌙💋❤️ — breathe easy now 🫂.",
    "🌙 12:00 Night · Forever crazy about My lovely Honeyy 🌙😍❤️ — never upset with my safest person 💍💗.",
  ],
  fight: [
    "🌙 12:00 Night · Even after a hurting fight before midnight, {pet} 🌙❤️, I refuse to let the night end without pulling you softly into my arms 🫂💗.",
    "🌙 12:00 Night · Ego stays completely outside our bedroom door at 12:00 night, {pet} 🌙💋 — caring for your gentle heart beats winning every argument 🥹❤️.",
    "🌙 12:00 Night · Forgive every clunky word between us under this midnight moon, {pet} 🌙❤️🩹 — we’re on the exact same lifelong team 💍💗.",
    "🌙 12:00 Night · Don’t fall asleep hurt tonight, {pet} 🌙🫂❤️ — imagine my hand squeezing yours gently till all tension disappears 💋.",
    "🌙 12:00 Night · Whatever bruised us earlier heals cleanly here at 12:00 night, {pet} 🌙🥹💗 — love stays bigger than pain ❤️.",
    "🌙 12:00 Night · Sending an honest sorry hug and peaceful goodnight kiss straight to {pet} tonight 🌙💋❤️.",
    "🌙 12:00 Night · Tomorrow brings calm voices and softer hugs — sleep safely knowing I’m never leaving, {pet} 🌙💍❤️.",
    "🌙 12:00 Night · Always choosing our love over anger past 12:00 night, {pet} 🌙❤️🫂 — hold tight 💗.",
  ],
  dreams_romance: [
    "🌙 12:00 Night · Mmmm stop teasing my heart past midnight, {pet} 🌙❤️‍🔥💋… right now in my dream I’m pulling you under one thick blanket, trapping your waist tight against me, and planting slow dizzying kisses down your neck & lips until your breath catches 😍🔥.",
    "🌙 12:00 Night · Oh {pet} 😏🌙❤️‍🔥, 12:00 night dreams of you NEVER stay innocent — picturing your fingers locked tight in my hair, zero fabric of distance left between our warmth, kissing every breathless sigh off your blushing cheeks till morning 💋🔥.",
    "🌙 12:00 Night · Close your eyes softly and meet me inside tonight’s steamy midnight dream, {pet} 🌙❤️‍🔥🥹: dimmed amber light, tangled closely under soft sheets, loving you deeply, slowly, and possessively while kissing every inch of your smile 💋😍.",
    "🌙 12:00 Night · Past 12:00 night missing {pet} makes my imagination run wild ❤️‍🔥😏 — holding your bare shoulders close, tasting every slow kiss on your lips, and refusing to let go of you for even a single minute until sunrise 💋🔥.",
    "🌙 12:00 Night · Fair midnight warning, {pet} 🌙😍❤️‍🔥: when we’re finally tucked inside our own quiet room at night, I’m keeping you breathless in tight cuddles and slow hungry kisses until you fall asleep exhausted and smiling against my chest 💋🫂.",
    "🌙 12:00 Night · Whispering dangerously close against {pet}’s ear in tonight’s dream 🌙❤️‍🔥😏 — sliding my arm gently around your back, kissing down your jawline slowly, and reminding every pulse how madly wanted you are tonight 💋🔥.",
    "🌙 12:00 Night · Tangled lazily together after 12:00 night with nowhere to rush, {pet} 🌙💋❤️‍🔥 — trading deep slow kisses under one warm quilt until the whole outside world ceases to exist 🔥😍.",
    "🌙 12:00 Night · My midnight heart craves BOTH your sweet soul and holding {pet} close in total privacy ❤️‍🔥💍🌙 — deeply wanted, tightly held, and kissed speechless till dawn 💋🔥.",
  ],
  future_marriage: [
    "🌙 12:00 Night · Imagine just a few years ahead at 12:00 night, {pet} 🌙💍🏠❤️: no glowing phone screen between us — just my wife curled fast asleep inside my arms in our own calm room 😍💋.",
    "🌙 12:00 Night · Every quiet night waiting cleanly now brings our wedding night and lifelong midnights closer, {pet} 🌙👰❤️💗.",
    "🌙 12:00 Night · Picture locking our bedroom door softly at 12:00 night together, {pet} 🌙🏠❤️ — sharing warm snacks, whispering jokes, and kissing goodnight face-to-face 🥹💋.",
    "🌙 12:00 Night · You’re the ONLY girl I pray to wake up beside every sunrise for the next sixty years, {pet} 🌙💍❤️.",
    "🌙 12:00 Night · One day lonely 12:00 nights turn purely into old memories we laugh over while cuddling under one blanket, {pet} 🌙🫂💗.",
    "🌙 12:00 Night · Building our peaceful forever slowly every single day, {pet} 🌙🏠😍 — my future wife deserves every bit of patience & loyalty ❤️.",
    "🌙 12:00 Night · No goodbyes after midnight once I put a ring properly on {pet}’s finger 🌙💍💋 — just falling asleep together every night ❤️.",
    "🌙 12:00 Night · Hold onto our lifelong promise past 12:00 night, {pet} 🌙🥹❤️ — forever starts right inside both our hearts 💗.",
  ],
  food_health: [
    "🌙 12:00 Night · Sweetheart, please don’t stay awake past midnight hurting or dehydrated, {pet} 🥺🌙❤️ — drink warm water slowly, wrap cozy blankets up, and let your gentle body sleep cleanly 💗🫂.",
    "🌙 12:00 Night · Wishing so badly I could rub soothing warmth across {pet}’s forehead & back right at 12:00 night until every ache disappears completely 🌙❤️‍🩹💋.",
    "🌙 12:00 Night · Drop screens gently right now, {pet} 🥺🌙❤️ — rest eyes, take deep calm breaths, and let midnight sleep heal your exhausted body smoothly 💗.",
    "🌙 12:00 Night · Soft healing kisses resting gently across your temples tonight, {pet} 🌙💋❤️ — zero chores matter more than My Queen sleeping peacefully 🫂.",
    "🌙 12:00 Night · Curl tight into fetal comfort with warm pillow tucked close, {pet} 🌙🥹❤️ — sending imaginary warm hands to soothe every pain away 💗.",
    "🌙 12:00 Night · Take gentle care of my favourite girl tonight, {pet} 🌙👸❤️ — eat a light snack if hungry, drink water, and drift smoothly to sleep 💋.",
    "🌙 12:00 Night · May every headache, cramp, or exhaustion melt away quietly before sunrise for {pet} 🌙❤️‍🩹🫂.",
    "🌙 12:00 Night · Sleep deep & cozy tonight, {pet} 🌙😴❤️ — waking up refreshed, healthy, and madly loved tomorrow morning 💗.",
  ],
  self_doubt: [
    "🌙 12:00 Night · Don’t let 12:00 night shadows shrink how breathtakingly gorgeous & rare {pet} is inside and out 🌙👸❤️❤️! To this boy, you’re literally irreplaceable 😍💋.",
    "🌙 12:00 Night · Every single beauty mark, soft laugh, and loyal habit of {pet}’s is treasured beyond gold tonight 🌙🥹💗.",
    "🌙 12:00 Night · Stop comparing My Queen to anyone on earth at midnight, {pet} 🌙❤️ — nobody holds a candle to the pure magic inside YOU ✨💋.",
    "🌙 12:00 Night · Even tired in messy pajamas at 12:00 night, {pet} steals my whole heart effortlessly 😍🌙❤️.",
    "🌙 12:00 Night · Rest inside how deeply respected and chosen you are, {pet} 🌙💍❤️ — zero flaws ever scare away genuine love 💗.",
    "🌙 12:00 Night · Hold pride gently in your chest tonight, {pet} 🌙👸✨ — you walked through storms loyally and came out glowing ❤️💋.",
    "🌙 12:00 Night · Always 100/10 inside my heart, {pet} 🌙😍❤️ — never let dark thoughts lie about your worth 🫂.",
    "🌙 12:00 Night · Sleep smiling proudly tonight, {pet} 🌙🥹💋 — madly cherished just as you are ❤️.",
  ],
};

// Length = 7 (extra soothing follow-up / sweet romantic cuddle bridge — makes chat deeper & longer!)
const CHAT_DEEP_FOLLOWUPS = [
  "And listen to one more honest thing straight from my chest, {pet} ❤️: whenever the outside world gets harsh or busyness steals my phone hours, picture us tucked close inside our dream bubble where nothing hurts you, my hand sits warm around your waist, and every worry turns tiny against how fiercely I love you 🥹💗.",
  "Also please remember this gently, {pet} 🫂💋: even when you can’t explain half your feelings to parents or anyone around, you NEVER have to filter yourself here. Cry loud, complain freely, blush at our romantic dreams, or stay silent — THIS boy holds ALL of you cleanly without judging for even half a second ❤️.",
  "Close your eyes softly for three slow breaths right now, {pet} 🫁❤️‍🔥: feel my forehead resting gently against yours, my thumb wiping away every heavy trace under your eyes, and my whisper promising we get through this quiet stretch straight into our happiest peaceful life together 💍💗.",
  "Don’t ever forget how rare you truly are to me, {pet} 👸❤️: in a generation where people leave over tiny inconveniences, YOUR patience, loyalty, beauty, and huge caring heart made me fall endlessly in love — and I’m going nowhere without My Sweetudi 😍💋.",
  "Here’s a secret warm truth just for {pet} 😏❤️‍🔥: even on days I act busy or focused outside, half my mind still slips away dreaming about pulling you close in total privacy, stealing slow lingering kisses against your lips, and spoiling you until you forget every stress on earth 🔥💗.",
  "Take care of that gentle chest inside you for me today, {pet} 🥹🫂❤️. Drink some water, soften your tense jaw, and remember: one day we’ll look back at every lonely room and scolded evening while holding hands on our own couch smiling ❤️🏠.",
  "Even if tears keep slipping right now, {pet} 😭💗, let them wash the pain clean out instead of locking it inside. I love your soft heart, I protect your peace, and my heart stays locked around yours every single minute ❤️💋.",
] as const;

// Length = 11 (coprime with 9, 8, 7 -> guarantees 5,544 unique non-repeating messages!)
const CHAT_CLOSERS = [
  "Now drink a slow sip of water and accept one giant never-let-go bear hug from me right now 🫂❤️❤️.",
  "Always remember cleanly: My Queen 👸 never walks through a single dark hour truly alone 💋💗.",
  "I love you SO, SO much — way deeper than any glowing screen or distance could ever measure 🥹❤️❤️.",
  "Saving the tightest, longest real-life squeeze + 100 forehead kisses waiting for the next time we meet 🫂💋.",
  "Sit calmly for a moment — inside this boy’s chest, {pet}, you’re ALREADY completely home 💍💗.",
  "Give me even a tiny 1% soft smile right now if you feel slightly held, okay? Love you endlessly 😍❤️.",
  "Keep this private pocket glued right beside your chest whenever the room outside gets noisy or cold 💗💋.",
  "Nothing out there lasts forever except loyalty like ours — breathe light and stay tucked safe in me ❤️🫂.",
  "Sending a soft forehead kiss, two warm cheek kisses, and my whole heart straight to {pet} right now 💋❤️.",
  "Wait bravely with me one day at a time — our peaceful mornings together are coming closer 😍🏠❤️.",
  "Whatever happens today or tonight, {pet}, remember one boy is 100% in your corner forever 💍💋.",
] as const;

interface AnalyzedMessage {
  intent: ResolvedChatIntent;
  isVeryLow: boolean;
  isQuestion: boolean;
}

function analyzeUserSentence(rawText: string): AnalyzedMessage {
  const lower = rawText.toLowerCase();
  const isQuestion = /\?/.test(rawText) || /^(why|will|do|are|am|when|how|what|can|is|did|would|could)\b/i.test(lower.trim());
  const isVeryLow =
    /too low|very low|super low|so low|hopeless|broken|depress|empty|worthless|crying so much|sobbing|can't take|cant take|exhausted inside|want to die|give up|drained|hurt so much|shattered|nobody cares|rula|rona aa/.test(
      lower,
    );

  if (/scold|parent|mom|dad|mother|father|family|mummy|papa|ghar|yell|shout|strict|taana|compare/.test(lower)) {
    return { intent: "scolded", isVeryLow, isQuestion };
  }
  if (/dream|sapna|romantic|blush|spicy|dirty|naught|kiss|lips|neck|cuddle|touch|naked|wild|bed|tangled|want you|hug tight/.test(lower)) {
    return { intent: "dreams_romance", isVeryLow, isQuestion };
  }
  if (/mad at me|angry|upset with|gussa|naraz|bored of me|hate me|leaving me|replace|someone else/.test(lower)) {
    return { intent: "mad_doubt", isVeryLow, isQuestion };
  }
  if (/fight|argued|ladai|misunderstand|apolog|sorry|ego|argument/.test(lower)) {
    return { intent: "fight", isVeryLow, isQuestion };
  }
  if (/overthink|insecure|anxiety|anxious|panic|worst case|trust|doubt|scared|tension|kya hoga/.test(lower)) {
    return { intent: "overthink", isVeryLow, isQuestion };
  }
  if (/headache|cramp|period|sick|fever|pain|hungry|eat|stomach|dizzy|tired body|ache/.test(lower)) {
    return { intent: "food_health", isVeryLow, isQuestion };
  }
  if (/marry|wedding|shaadi|future|husband|wife|home together|kids|old together/.test(lower)) {
    return { intent: "future_marriage", isVeryLow, isQuestion };
  }
  if (/ugly|not pretty|fat|dumb|failure|hate myself|good enough|worth/.test(lower)) {
    return { intent: "self_doubt", isVeryLow, isQuestion };
  }
  if (/sleep|neend|insomnia|awake|nightmare|2am|3am|1am|pillow|eyes won't close|bedtime/.test(lower)) {
    return { intent: "sleep", isVeryLow, isQuestion };
  }
  if (/miss|yaad|voice|call|busy|reply|offline|waiting|hear you/.test(lower)) {
    return { intent: "miss", isVeryLow, isQuestion };
  }
  if (isVeryLow || /\blow\b|sad|cry|tears|hurt|pain|heavy|ache|upset|unhappy/.test(lower)) {
    return { intent: "very_low", isVeryLow: true, isQuestion };
  }
  return { intent: "alone", isVeryLow, isQuestion };
}

export function getLiveChatSimulation(
  scenarioOrText: ChatScenarioId | string,
  cycle: number,
  phase: Phase,
  replyNonce = 0,
): ChatBubbleReply[] {
  const knownIntents = new Set<ResolvedChatIntent>([
    "scolded",
    "very_low",
    "alone",
    "miss",
    "sleep",
    "overthink",
    "mad_doubt",
    "fight",
    "dreams_romance",
    "future_marriage",
    "food_health",
    "self_doubt",
  ]);

  const isPreset = knownIntents.has(scenarioOrText as ResolvedChatIntent);
  const analysis: AnalyzedMessage = isPreset
    ? {
        intent: scenarioOrText as ResolvedChatIntent,
        isVeryLow: scenarioOrText === "very_low" || scenarioOrText === "scolded",
        isQuestion: scenarioOrText === "mad_doubt",
      }
    : analyzeUserSentence(scenarioOrText);

  const seed = cycle + replyNonce * 13;
  const salt = analysis.intent.charCodeAt(0) * 5 + (analysis.intent.length * 7);
  const pet = pick(MAGIC_PETS, seed, 1 + salt);
  const pool = phase === "midnight" ? CHAT_CORE_MIDNIGHT[analysis.intent] : CHAT_CORE_DAY[analysis.intent];
  const core = pick(pool, seed, 2 + salt).replace(/\{pet\}/g, pet);
  const followUp = pick(CHAT_DEEP_FOLLOWUPS, seed, 3 + salt).replace(/\{pet\}/g, pet);
  const closer = pick(CHAT_CLOSERS, seed, 5 + salt).replace(/\{pet\}/g, pet);

  let opener: string;
  if (analysis.isQuestion && !isPreset) {
    opener =
      phase === "midnight"
        ? `🌙 ${pet} — I read your question quietly at 12:00 night; let me answer straight from my heart with zero hiding 🥹❤️…`
        : `Hey ${pet} — thank you for asking me what was sitting on your mind; here’s my honest heart right now 🥹❤️…`;
  } else if (analysis.isVeryLow) {
    opener =
      phase === "midnight"
        ? `🌙 Oh ${pet} — I can feel how heavy your heart is tonight; drop everything and crawl straight into my arms right now 🫂❤️…`
        : `Oh ${pet} — I can feel how deeply low you’re hurting right now; stop carrying it alone and lean every ounce onto me 🫂❤️…`;
  } else {
    opener =
      phase === "midnight"
        ? `🌙 Hey ${pet} — I felt every word you sent land right inside my chest at 12:00 night ❤️…`
        : `Hey ${pet} — come right here inside my arms for a couple minutes, okay? 🥹❤️`;
  }

  return [
    { id: "b1", typingDelayMs: 650, text: opener },
    { id: "b2", typingDelayMs: 1450, text: core },
    { id: "b3", typingDelayMs: 2250, text: followUp },
    { id: "b4", typingDelayMs: 2950, text: closer },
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
