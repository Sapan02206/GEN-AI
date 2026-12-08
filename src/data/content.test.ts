import { describe, expect, it } from "vitest";
import { categoryLabels, experiences } from "./experiences";
import { getLettersForCycle, rotatingLetters } from "./letters";
import { getPocketRemindersForCycle } from "./pocketReminders";
import { getSurprisesForCycle } from "./surprises";
import { getStoryForMoment, midnightStoryEditions, storyEditions } from "../config/story";
import { feelingUniverses, getHeartUniverseForMoment } from "./heartUniverse";
import { composeGreeting, composeHomeTagline, composeOverflowMarriageLetter } from "./loveEngine";
import { getBirthdayUniverseState } from "./birthdayUniverse";
import { getAnniversaryUniverseState } from "./anniversaryUniverse";
import {
  getCatchKissesReward,
  getCrystalHeartAnswer,
  getEmergencyHugDispatch,
  getLiveChatSimulation,
  getLoveCounterSnapshot,
  getWaxSealEnvelopes,
} from "./magicSurprises";
import { DAY_CREATIVE_COUNT, getCreativeMomentExperience, MIDNIGHT_CREATIVE_COUNT } from "./creativeCatalog";
import { DAY_STORY_COUNT, MIDNIGHT_STORY_COUNT } from "./storyLibrary";
import {
  getFutureScratchCards,
  getHoldHandLines,
  getKissJarReaction,
  getMoodBridgeFlows,
  getSecretVaultContent,
  getSkyLanternReply,
  getVoiceNotes,
} from "./addonsLove";
import { daySiteThemes, getSiteTheme, heartUniverseDayTheme, heartUniverseMidnightTheme, midnightSiteThemes } from "../logic/bgThemes";
import type { CategoryId } from "../types";

const words = (s: string) => new Set(s.toLowerCase().replace(/[^a-z\s]/g, " ").split(/\s+/).filter((w) => w.length > 3));
const jaccard = (a: Set<string>, b: Set<string>) => {
  let inter = 0;
  a.forEach((w) => b.has(w) && inter++);
  return inter / (a.size + b.size - inter);
};

describe("content library", () => {
  it("has at least 150 experiences", () => {
    expect(experiences.length).toBeGreaterThanOrEqual(150);
  });

  it("covers all 12 categories", () => {
    const counts = new Map<CategoryId, number>();
    for (const e of experiences) counts.set(e.category, (counts.get(e.category) ?? 0) + 1);
    for (const id of Object.keys(categoryLabels) as CategoryId[]) {
      expect(counts.get(id) ?? 0, id).toBeGreaterThan(0);
    }
    expect(counts.size).toBe(12);
  });

  it("matches the suggested distribution", () => {
    const count = (c: CategoryId) => experiences.filter((e) => e.category === c).length;
    expect(count("little-reminders")).toBe(20);
    expect(count("miss-me")).toBe(15);
    expect(count("midnight-thoughts")).toBe(20);
    expect(count("overthinking")).toBe(20);
    expect(count("breathe")).toBe(15);
    expect(count("things-i-want-you-to-know")).toBe(15);
    expect(count("smile")).toBe(10);
    expect(count("future-memories")).toBe(10);
    expect(count("note-for-yourself")).toBe(10);
    expect(count("before-sleep")).toBe(10);
    expect(count("surprises")).toBe(5);
  });

  it("has unique ids, titles and messages", () => {
    expect(new Set(experiences.map((e) => e.id)).size).toBe(experiences.length);
    expect(new Set(experiences.map((e) => e.title)).size).toBe(experiences.length);
    expect(new Set(experiences.map((e) => e.message)).size).toBe(experiences.length);
  });

  it("has no near-duplicate messages (word overlap stays low)", () => {
    const sets = experiences.map((e) => words(e.message));
    let worst = 0;
    let pair = "";
    for (let i = 0; i < sets.length; i++) {
      for (let j = i + 1; j < sets.length; j++) {
        const s = jaccard(sets[i], sets[j]);
        if (s > worst) {
          worst = s;
          pair = `${experiences[i].id} ~ ${experiences[j].id}`;
        }
      }
    }
    expect(worst, pair).toBeLessThan(0.5);
  });

  it("every experience has the required fields", () => {
    for (const e of experiences) {
      expect(e.id).toMatch(/^[a-z]{2}-\d{2}$/);
      expect(e.title.length).toBeGreaterThan(2);
      expect(e.message.length).toBeGreaterThan(20);
      expect(["lavender", "blush", "cream", "dusk", "midnight"]).toContain(e.style);
      if (e.action) {
        expect(e.action.label.length).toBeGreaterThan(0);
        expect(Boolean(e.action.text) || Boolean(e.action.route)).toBe(true);
      }
    }
  });

  it("avoids the phrases the brief rules out", () => {
    const banned = [/can'?t live without/i, /always be (there|here)/i, /never leave/i, /promise/i, /you(’|')?re mine/i, /everything will be (fine|okay|ok)/i];
    for (const e of experiences) {
      for (const b of banned) expect(e.message, e.id).not.toMatch(b);
    }
  });

  it("only uses known tokens", () => {
    for (const e of experiences) {
      const tokens = e.message.match(/\{[a-z]+\}/g) ?? [];
      for (const t of tokens) expect(["{nickname}", "{name}", "{him}", "{signoff}"]).toContain(t);
    }
  });

  it("has enough daytime and nighttime content", () => {
    const day = experiences.filter((e) => !e.times || e.times.some((t) => ["morning", "afternoon", "evening"].includes(t)));
    const late = experiences.filter((e) => !e.times || e.times.some((t) => t === "night" || t === "midnight"));
    expect(day.length).toBeGreaterThan(100);
    expect(late.length).toBeGreaterThan(80);
    expect(experiences.filter((e) => e.times?.includes("midnight")).length).toBeGreaterThanOrEqual(20);
  });

  it("rotates letters, stories, surprises, and reminders across cycles with special 12:00 midnight content and no anniversary text", () => {
    const seenBodies = new Set<string>();
    for (let c = 0; c < 8; c++) {
      const l = getLettersForCycle(c, "day");
      expect(l).toHaveLength(rotatingLetters.length);
      for (const item of l) {
        expect(item.body).not.toMatch(/anniversary/i);
        seenBodies.add(item.body);
      }
    }
    expect(seenBodies.size).toBe(rotatingLetters.length * 8);

    const midL0 = getLettersForCycle(0, "midnight");
    const dayL0 = getLettersForCycle(0, "day");
    for (let i = 0; i < midL0.length; i++) {
      expect(midL0[i].body).not.toBe(dayL0[i].body);
      expect(midL0[i].body).not.toMatch(/anniversary/i);
    }

    const s0 = getSurprisesForCycle(0, "day");
    const s1 = getSurprisesForCycle(1, "day");
    const sMid = getSurprisesForCycle(0, "midnight");
    expect(s0.compliments).not.toEqual(s1.compliments);
    expect(s0.cuteQuestions).not.toEqual(s1.cuteQuestions);
    expect(s0.funnyMessages).not.toEqual(s1.funnyMessages);
    expect(s0.smileReasons).not.toEqual(s1.smileReasons);
    expect(s0.hugMessages).not.toEqual(s1.hugMessages);
    expect(sMid.compliments).not.toEqual(s0.compliments);
    expect(sMid.hugMessages).not.toEqual(s0.hugMessages);

    const r0 = getPocketRemindersForCycle(0, "day");
    const r1 = getPocketRemindersForCycle(1, "day");
    const rMid = getPocketRemindersForCycle(0, "midnight");
    expect(r0).not.toEqual(r1);
    expect(rMid).not.toEqual(r0);

    const st0 = getStoryForMoment({ cycle: 0, phase: "day" });
    const st1 = getStoryForMoment({ cycle: 1, phase: "day" });
    const stMid = getStoryForMoment({ cycle: 0, phase: "midnight" });
    expect(storyEditions.length).toBeGreaterThanOrEqual(6);
    expect(midnightStoryEditions.length).toBeGreaterThanOrEqual(3);
    expect(new Set(storyEditions.map((e) => e.theme)).size).toBe(storyEditions.length);
    expect(new Set(midnightStoryEditions.map((e) => e.theme)).size).toBe(midnightStoryEditions.length);
    expect(st0.story.intro.title).not.toBe(st1.story.intro.title);
    expect(stMid.isMidnightSpecial).toBe(true);
    expect(stMid.story.intro.title).not.toBe(st0.story.intro.title);
    for (const ed of [...storyEditions, ...midnightStoryEditions]) {
      const text = [ed.intro.kicker, ed.intro.title, ...ed.chapters.flatMap((c) => [c.title, ...c.lines]), ...ed.finale.lines].join(" ");
      expect(text).not.toMatch(/anniversary/i);
    }
  });

  it("rotates site background themes every cycle while keeping Heart Universe fixed until 12:00 midnight", () => {
    const dayIds = new Set(Array.from({ length: daySiteThemes.length }, (_, c) => getSiteTheme({ cycle: c, phase: "day", route: "home" }).id));
    expect(dayIds.size).toBe(daySiteThemes.length);
    expect(daySiteThemes.length).toBeGreaterThanOrEqual(8);

    const midIds = new Set(
      Array.from({ length: midnightSiteThemes.length }, (_, c) => getSiteTheme({ cycle: c, phase: "midnight", route: "home" }).id),
    );
    expect(midIds.size).toBe(midnightSiteThemes.length);

    expect(getSiteTheme({ cycle: 0, phase: "day", route: "heart" }).id).toBe(heartUniverseDayTheme.id);
    expect(getSiteTheme({ cycle: 3, phase: "day", route: "heart" }).id).toBe(heartUniverseDayTheme.id);
    expect(getSiteTheme({ cycle: 0, phase: "midnight", route: "heart" }).id).toBe(heartUniverseMidnightTheme.id);

    const h0 = getHeartUniverseForMoment(0, "day");
    const h1 = getHeartUniverseForMoment(1, "day");
    const hMid = getHeartUniverseForMoment(0, "midnight");
    expect(feelingUniverses.length).toBe(18);
    expect(h0.universes).toHaveLength(18);
    expect(h0.universes.some((u) => u.id === "loneliness")).toBe(true);
    expect(h0.universes.some((u) => u.id === "birthday")).toBe(true);
    expect(h0.universes.some((u) => u.id === "confession")).toBe(true);
    expect(h0.universes.some((u) => u.id === "baby")).toBe(true);
    expect(h0.universes.some((u) => u.id === "care")).toBe(true);
    expect(h0.universes.some((u) => u.id === "mirror")).toBe(true);
    expect(h0.universes.some((u) => u.id === "prayers")).toBe(true);
    expect(h0.universes.some((u) => u.id === "spark")).toBe(true);
    expect(hMid.isMidnight).toBe(true);
    for (let i = 0; i < feelingUniverses.length; i++) {
      expect(h0.universes[i].entry.message).not.toBe(h1.universes[i].entry.message);
      expect(hMid.universes[i].entry.message).not.toBe(h0.universes[i].entry.message);
    }
    for (const u of feelingUniverses) {
      for (const e of [...u.entries, ...u.midnightEntries]) {
        expect(`${e.title} ${e.message} ${e.affirmation}`).not.toMatch(/anniversary/i);
      }
    }

    // Verify 800+ non-repeating Day AND 800+ special 12:00 Midnight messages across Confession + 5 new universes
    const bigUniverses = ["confession", "baby", "care", "mirror", "prayers", "spark"] as const;
    for (const uid of bigUniverses) {
      const seenDay = new Set<string>();
      const seenMid = new Set<string>();
      for (let c = 0; c < 850; c++) {
        const d = getHeartUniverseForMoment(c, "day").universes.find((u) => u.id === uid)!;
        const m = getHeartUniverseForMoment(c, "midnight").universes.find((u) => u.id === uid)!;
        expect(d.entry.message).not.toMatch(/anniversary/i);
        expect(m.entry.message).not.toMatch(/anniversary/i);
        expect(d.entry.message.length).toBeGreaterThan(400);
        expect(m.entry.message.length).toBeGreaterThan(400);
        seenDay.add(`${d.entry.title}|${d.entry.message}|${d.entry.affirmation}`);
        seenMid.add(`${m.entry.title}|${m.entry.message}|${m.entry.affirmation}`);
      }
      expect(seenDay.size).toBeGreaterThanOrEqual(800);
      expect(seenMid.size).toBeGreaterThanOrEqual(800);
    }

    // Verify custom details requested inside My Eyes On You & Silent Prayers
    const mirrorSample = getHeartUniverseForMoment(10, "day").universes.find((u) => u.id === "mirror")!.entry.message;
    expect(mirrorSample.toLowerCase()).toMatch(/hotty|sexxyyy|beautiful/);
    const prayersDayStatic = feelingUniverses.find((u) => u.id === "prayers")!.entries[0].message;
    expect(prayersDayStatic).toMatch(/Thursday/);
    expect(prayersDayStatic).toMatch(/marriage/i);
    expect(prayersDayStatic).toMatch(/career|studies|result/i);
    expect(prayersDayStatic).toMatch(/parents/i);
  });

  it("provides 500+ non-repeating love possibilities across every section without anniversary text", () => {
    const N = 550;
    const lettersSeen = new Set<string>();
    const surprisesSeen = new Set<string>();
    const remindersSeen = new Set<string>();
    const heartSeen = new Set<string>();
    const storiesSeen = new Set<string>();
    const greetingsSeen = new Set<string>();
    const taglinesSeen = new Set<string>();
    const marriageSeen = new Set<string>();

    for (let c = 0; c < N; c++) {
      const letter = getLettersForCycle(c, "day")[0].body;
      expect(letter).not.toMatch(/anniversary/i);
      lettersSeen.add(letter);

      const surp = getSurprisesForCycle(c, "day");
      surprisesSeen.add(surp.compliments.join("|"));

      const rem = getPocketRemindersForCycle(c, "day");
      remindersSeen.add(rem.join("|"));

      const hu = getHeartUniverseForMoment(c, "day");
      heartSeen.add(hu.universes[0].entry.message);

      const st = getStoryForMoment({ cycle: c, phase: "day" });
      storiesSeen.add(st.story.chapters.map((ch) => ch.lines.join(" ")).join("|"));

      greetingsSeen.add(composeGreeting("afternoon", c));
      taglinesSeen.add(composeHomeTagline(c, "day"));

      const m = composeOverflowMarriageLetter(c, "day");
      expect(m.body).not.toMatch(/anniversary/i);
      marriageSeen.add(m.body);
    }

    expect(lettersSeen.size).toBeGreaterThanOrEqual(500);
    expect(surprisesSeen.size).toBeGreaterThanOrEqual(500);
    expect(remindersSeen.size).toBeGreaterThanOrEqual(500);
    expect(heartSeen.size).toBeGreaterThanOrEqual(500);
    expect(storiesSeen.size).toBeGreaterThanOrEqual(500);
    expect(greetingsSeen.size).toBeGreaterThanOrEqual(500);
    expect(taglinesSeen.size).toBeGreaterThanOrEqual(500);
    expect(marriageSeen.size).toBeGreaterThanOrEqual(500);
  });

  it("provides 500+ non-repeating cycles for the Never Alone universe and all 7 interactive add-ons", () => {
    const N = 550;
    const lonelySeen = new Set<string>();
    const lanternSeen = new Set<string>();
    const moodSeen = new Set<string>();
    const handSeen = new Set<string>();
    const scratchSeen = new Set<string>();
    const voiceSeen = new Set<string>();
    const jarSeen = new Set<string>();
    const vaultSeen = new Set<string>();

    for (let c = 0; c < N; c++) {
      const hu = getHeartUniverseForMoment(c, "day");
      const lonely = hu.universes.find((u) => u.id === "loneliness")!;
      expect(lonely.entry.message).not.toMatch(/anniversary/i);
      lonelySeen.add(lonely.entry.message);

      const lan = getSkyLanternReply("I feel quiet", c, "day");
      expect(lan).not.toMatch(/anniversary/i);
      lanternSeen.add(lan);

      const moods = getMoodBridgeFlows(c, "day");
      moodSeen.add(moods[0].steps.map((s) => s.text).join("|"));

      const hand = getHoldHandLines(c, "day");
      handSeen.add(hand.join("|"));

      const cards = getFutureScratchCards(c, "day");
      scratchSeen.add(cards.map((k) => `${k.revealTitle}:${k.revealBody}`).join("|"));

      const voice = getVoiceNotes(c, "day");
      voiceSeen.add(voice.map((v) => v.lines.join(" ")).join("|"));

      const jar = getKissJarReaction("kiss", 1, c, "day");
      expect(jar).not.toMatch(/anniversary/i);
      jarSeen.add(jar);

      const vault = getSecretVaultContent(c, "day");
      expect(vault.paragraphs.join(" ")).not.toMatch(/anniversary/i);
      vaultSeen.add(vault.paragraphs.join("|"));
    }

    expect(lonelySeen.size).toBeGreaterThanOrEqual(500);
    expect(lanternSeen.size).toBeGreaterThanOrEqual(500);
    expect(moodSeen.size).toBeGreaterThanOrEqual(500);
    expect(handSeen.size).toBeGreaterThanOrEqual(500);
    expect(scratchSeen.size).toBeGreaterThanOrEqual(500);
    expect(voiceSeen.size).toBeGreaterThanOrEqual(500);
    expect(jarSeen.size).toBeGreaterThanOrEqual(500);
    expect(vaultSeen.size).toBeGreaterThanOrEqual(500);
  });

  it("handles the Feb 2 Birthday Universe lock/unlock midnight boundary and yearly theme/content rotation", () => {
    const dec = getBirthdayUniverseState(new Date(2026, 11, 8, 14, 0, 0));
    expect(dec.isUnlocked).toBe(false);
    expect(dec.targetYear).toBe(2027);
    expect(dec.countdown.days).toBeGreaterThan(50);
    expect(dec.lockedMessage).not.toMatch(/welcome animation|birthday love letter|fireworks/i);

    const beforeMid = getBirthdayUniverseState(new Date(2027, 1, 1, 23, 59, 59));
    expect(beforeMid.isUnlocked).toBe(false);
    expect(beforeMid.targetYear).toBe(2027);
    expect(beforeMid.countdown).toMatchObject({ days: 0, hours: 0, minutes: 0, seconds: 1 });

    const b2027Start = getBirthdayUniverseState(new Date(2027, 1, 2, 0, 0, 0));
    expect(b2027Start.isUnlocked).toBe(true);
    expect(b2027Start.edition.year).toBe(2027);

    const b2027End = getBirthdayUniverseState(new Date(2027, 1, 2, 23, 59, 59));
    expect(b2027End.isUnlocked).toBe(true);

    const relocked = getBirthdayUniverseState(new Date(2027, 1, 3, 0, 0, 0));
    expect(relocked.isUnlocked).toBe(false);
    expect(relocked.targetYear).toBe(2028);

    const themesSeen = new Set<string>();
    const lettersSeen = new Set<string>();
    for (let y = 2027; y <= 2076; y++) {
      const b = getBirthdayUniverseState(new Date(y, 1, 2, 12, 0, 0));
      expect(b.isUnlocked).toBe(true);
      const fullText = `${b.edition.letterTitle} ${b.edition.letterParagraphs.join(" ")}`;
      expect(fullText).not.toMatch(/anniversary/i);
      if (y < 2040) themesSeen.add(b.edition.theme.id);
      lettersSeen.add(fullText);
    }
    expect(themesSeen.size).toBe(13);
    expect(lettersSeen.size).toBe(50);
  });

  it("handles the 22 Nov Anniversary Universe boundaries, 2nd/3rd year milestone, and 50 non-repeating yearly themes/letters", () => {
    const dec2026 = getAnniversaryUniverseState(new Date(2026, 11, 8, 14, 0, 0));
    expect(dec2026.isUnlocked).toBe(false);
    expect(dec2026.targetYear).toBe(2027);
    expect(dec2026.relationshipYear).toBe(2);
    expect(dec2026.ordinalYear).toBe("2nd");
    expect(dec2026.countdown.days).toBeGreaterThan(300);
    expect(dec2026.lockedMessage).not.toMatch(/overflow|animation|celebration|big love letter/i);

    const beforeMid = getAnniversaryUniverseState(new Date(2027, 10, 21, 23, 59, 59));
    expect(beforeMid.isUnlocked).toBe(false);
    expect(beforeMid.targetYear).toBe(2027);
    expect(beforeMid.countdown).toMatchObject({ days: 0, hours: 0, minutes: 0, seconds: 1 });

    const a2027Start = getAnniversaryUniverseState(new Date(2027, 10, 22, 0, 0, 0));
    expect(a2027Start.isUnlocked).toBe(true);
    expect(a2027Start.edition.year).toBe(2027);
    expect(a2027Start.edition.relationshipYear).toBe(2);
    expect(a2027Start.edition.ordinalYear).toBe("2nd");

    const a2027End = getAnniversaryUniverseState(new Date(2027, 10, 22, 23, 59, 59));
    expect(a2027End.isUnlocked).toBe(true);

    const relocked = getAnniversaryUniverseState(new Date(2027, 10, 23, 0, 0, 0));
    expect(relocked.isUnlocked).toBe(false);
    expect(relocked.targetYear).toBe(2028);
    expect(relocked.relationshipYear).toBe(3);
    expect(relocked.ordinalYear).toBe("3rd");

    const a2028Start = getAnniversaryUniverseState(new Date(2028, 10, 22, 0, 0, 0));
    expect(a2028Start.isUnlocked).toBe(true);
    expect(a2028Start.edition.relationshipYear).toBe(3);
    expect(a2028Start.edition.ordinalYear).toBe("3rd");

    const themesSeen = new Set<string>();
    const lettersSeen = new Set<string>();
    for (let y = 2027; y <= 2076; y++) {
      const a = getAnniversaryUniverseState(new Date(y, 10, 22, 12, 0, 0));
      expect(a.isUnlocked).toBe(true);
      expect(a.edition.relationshipYear).toBe(y - 2025);
      const fullText = `${a.edition.letterTitle} ${a.edition.letterParagraphs.join(" ")}`;
      if (y < 2040) themesSeen.add(a.edition.theme.id);
      lettersSeen.add(fullText);
    }
    expect(themesSeen.size).toBe(13);
    expect(lettersSeen.size).toBe(50);
  });

  it("provides 100+ non-repeating Day and Midnight content across Chat, Wax Seals, Hug Dispatch, Crystal Oracle, Kiss Game & Live Ticker", () => {
    const N = 220;
    const chatDay = new Set<string>();
    const chatMid = new Set<string>();
    const waxDay = new Set<string>();
    const waxMid = new Set<string>();
    const hugDay = new Set<string>();
    const hugMid = new Set<string>();
    const crysDay = new Set<string>();
    const crysMid = new Set<string>();
    const kissDay = new Set<string>();
    const kissMid = new Set<string>();
    const tickDay = new Set<string>();
    const tickMid = new Set<string>();

    const fixedNow = new Date(2026, 11, 8, 21, 30, 15);
    for (let c = 0; c < N; c++) {
      const cd = getLiveChatSimulation("scolded", c, "day").map((b) => b.text).join("|");
      const cm = getLiveChatSimulation("scolded", c, "midnight").map((b) => b.text).join("|");
      expect(cd).not.toMatch(/anniversary/i);
      expect(cm).not.toMatch(/anniversary/i);
      chatDay.add(cd);
      chatMid.add(cm);

      const wd = getWaxSealEnvelopes(c, "day").map((e) => `${e.paragraphs.join(" ")} ${e.closingSign}`).join("|");
      const wm = getWaxSealEnvelopes(c, "midnight").map((e) => `${e.paragraphs.join(" ")} ${e.closingSign}`).join("|");
      expect(wd).not.toMatch(/anniversary/i);
      expect(wm).not.toMatch(/anniversary/i);
      waxDay.add(wd);
      waxMid.add(wm);

      const hd = getEmergencyHugDispatch(c, "day");
      const hm = getEmergencyHugDispatch(c, "midnight");
      expect(`${hd.headline} ${hd.message}`).not.toMatch(/anniversary/i);
      expect(`${hm.headline} ${hm.message}`).not.toMatch(/anniversary/i);
      hugDay.add(`${hd.headline}|${hd.message}|${hd.subnote}`);
      hugMid.add(`${hm.headline}|${hm.message}|${hm.subnote}`);

      const xd = getCrystalHeartAnswer("forever", c, "day");
      const xm = getCrystalHeartAnswer("forever", c, "midnight");
      expect(`${xd.answer} ${xd.guidance}`).not.toMatch(/anniversary/i);
      expect(`${xm.answer} ${xm.guidance}`).not.toMatch(/anniversary/i);
      crysDay.add(`${xd.answer}|${xd.guidance}`);
      crysMid.add(`${xm.answer}|${xm.guidance}`);

      const kd = getCatchKissesReward(c, "day");
      const km = getCatchKissesReward(c, "midnight");
      expect(`${kd.message} ${kd.bonus}`).not.toMatch(/anniversary/i);
      expect(`${km.message} ${km.bonus}`).not.toMatch(/anniversary/i);
      kissDay.add(`${kd.message}|${kd.bonus}`);
      kissMid.add(`${km.message}|${km.bonus}`);

      const td = getLoveCounterSnapshot(fixedNow, c, "day");
      const tm = getLoveCounterSnapshot(fixedNow, c, "midnight");
      expect(td.days).toBe(381);
      expect(td.dedication).not.toMatch(/anniversary/i);
      expect(tm.dedication).not.toMatch(/anniversary/i);
      tickDay.add(`${td.dedication}|${td.footer}`);
      tickMid.add(`${tm.dedication}|${tm.footer}`);
    }

    for (const s of [chatDay, chatMid, waxDay, waxMid, hugDay, hugMid, crysDay, crysMid, kissDay, kissMid, tickDay, tickMid]) {
      expect(s.size).toBeGreaterThanOrEqual(150);
    }

    // Verify 500+ non-repeating Day & Midnight possibilities + rich natural-sentence intent classification for Live Chat
    const veryLow550Day = new Set<string>();
    const veryLow550Mid = new Set<string>();
    const overthink550Day = new Set<string>();
    const sleep550Mid = new Set<string>();
    const dream550Day = new Set<string>();

    for (let c = 0; c < 550; c++) {
      const vlD = getLiveChatSimulation("I feel super low and emotionally drained inside", c, "day").map((b) => b.text).join("|");
      const vlM = getLiveChatSimulation("I feel super low and emotionally drained inside", c, "midnight").map((b) => b.text).join("|");
      const ovD = getLiveChatSimulation("Why am I overthinking worst-case things right now?", c, "day").map((b) => b.text).join("|");
      const slM = getLiveChatSimulation("My eyes won't close at 2am and neend nahi aa rahi", c, "midnight").map((b) => b.text).join("|");
      const drD = getLiveChatSimulation("I just want romantic dream cuddles and kisses with zero distance", c, "day").map((b) => b.text).join("|");

      expect(vlD).not.toMatch(/anniversary/i);
      expect(ovD).toMatch(/asking|question/i);
      veryLow550Day.add(vlD);
      veryLow550Mid.add(vlM);
      overthink550Day.add(ovD);
      sleep550Mid.add(slM);
      dream550Day.add(drD);
    }

    expect(veryLow550Day.size).toBeGreaterThanOrEqual(500);
    expect(veryLow550Mid.size).toBeGreaterThanOrEqual(500);
    expect(overthink550Day.size).toBeGreaterThanOrEqual(500);
    expect(sleep550Mid.size).toBeGreaterThanOrEqual(500);
    expect(dream550Day.size).toBeGreaterThanOrEqual(500);

    // Consecutive prompts within the same cycle never repeat thanks to replyNonce
    const rep0 = getLiveChatSimulation("Do you miss me right now?", 0, "day", 0).map((b) => b.text).join("|");
    const rep1 = getLiveChatSimulation("Do you miss me right now?", 0, "day", 1).map((b) => b.text).join("|");
    expect(rep0).not.toBe(rep1);
  });

  it("provides 50+ distinct creative themes/activities for day and midnight, with 500+ non-repeating messages", () => {
    expect(DAY_CREATIVE_COUNT).toBeGreaterThanOrEqual(50);
    expect(MIDNIGHT_CREATIVE_COUNT).toBeGreaterThanOrEqual(50);

    const dayTitles = new Set<string>();
    const midTitles = new Set<string>();
    for (let c = 0; c < DAY_CREATIVE_COUNT; c++) {
      dayTitles.add(getCreativeMomentExperience(c, "day").title);
    }
    for (let c = 0; c < MIDNIGHT_CREATIVE_COUNT; c++) {
      midTitles.add(getCreativeMomentExperience(c, "midnight").title);
    }
    expect(dayTitles.size).toBeGreaterThanOrEqual(50);
    expect(midTitles.size).toBeGreaterThanOrEqual(50);

    const dayBodies = new Set<string>();
    const midBodies = new Set<string>();
    for (let c = 0; c < 550; c++) {
      const d = getCreativeMomentExperience(c, "day");
      const m = getCreativeMomentExperience(c, "midnight");
      expect(d.revealBody).not.toMatch(/anniversary/i);
      expect(m.revealBody).not.toMatch(/anniversary/i);
      dayBodies.add(`${d.title}|${d.revealBody}|${d.interactiveItems.join(",")}`);
      midBodies.add(`${m.title}|${m.revealBody}|${m.interactiveItems.join(",")}`);
    }
    expect(dayBodies.size).toBeGreaterThanOrEqual(500);
    expect(midBodies.size).toBeGreaterThanOrEqual(500);
  });

  it("provides 100+ distinct Day and 100+ distinct Midnight stories with 500+ non-repeating chapter scripts", () => {
    expect(DAY_STORY_COUNT).toBeGreaterThanOrEqual(100);
    expect(MIDNIGHT_STORY_COUNT).toBeGreaterThanOrEqual(100);

    const dayTitles = new Set<string>();
    const midTitles = new Set<string>();
    for (let c = 0; c < DAY_STORY_COUNT; c++) {
      dayTitles.add(getStoryForMoment({ cycle: c, phase: "day" }).story.intro.title);
    }
    for (let c = 0; c < MIDNIGHT_STORY_COUNT; c++) {
      midTitles.add(getStoryForMoment({ cycle: c, phase: "midnight" }).story.intro.title);
    }
    expect(dayTitles.size).toBeGreaterThanOrEqual(100);
    expect(midTitles.size).toBeGreaterThanOrEqual(100);

    const dayScripts = new Set<string>();
    const midScripts = new Set<string>();
    for (let c = 0; c < 550; c++) {
      const d = getStoryForMoment({ cycle: c, phase: "day" }).story;
      const m = getStoryForMoment({ cycle: c, phase: "midnight" }).story;
      const dAll = `${d.intro.title}|${d.chapters.map((ch) => ch.lines.join(" ")).join("|")}|${d.finale.lines.join(" ")}`;
      const mAll = `${m.intro.title}|${m.chapters.map((ch) => ch.lines.join(" ")).join("|")}|${m.finale.lines.join(" ")}`;
      expect(dAll).not.toMatch(/anniversary/i);
      expect(mAll).not.toMatch(/anniversary/i);
      dayScripts.add(dAll);
      midScripts.add(mAll);
    }
    expect(dayScripts.size).toBeGreaterThanOrEqual(500);
    expect(midScripts.size).toBeGreaterThanOrEqual(500);
  });
});
