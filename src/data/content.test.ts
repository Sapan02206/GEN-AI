import { describe, expect, it } from "vitest";
import { categoryLabels, experiences } from "./experiences";
import { getLettersForCycle, rotatingLetters } from "./letters";
import { getPocketRemindersForCycle } from "./pocketReminders";
import { getSurprisesForCycle } from "./surprises";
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

  it("rotates letters, surprises, and pocket reminders across cycles without anniversary text", () => {
    const l0 = getLettersForCycle(0);
    const l1 = getLettersForCycle(1);
    expect(l0).toHaveLength(rotatingLetters.length);
    for (let i = 0; i < l0.length; i++) {
      expect(l0[i].id).toBe(l1[i].id);
      expect(l0[i].body).not.toBe(l1[i].body);
      expect(l0[i].body).not.toMatch(/anniversary/i);
      expect(l1[i].body).not.toMatch(/anniversary/i);
    }

    const s0 = getSurprisesForCycle(0);
    const s1 = getSurprisesForCycle(1);
    expect(s0.compliments).not.toEqual(s1.compliments);
    expect(s0.cuteQuestions).not.toEqual(s1.cuteQuestions);
    expect(s0.funnyMessages).not.toEqual(s1.funnyMessages);
    expect(s0.smileReasons).not.toEqual(s1.smileReasons);
    expect(s0.hugMessages).not.toEqual(s1.hugMessages);

    const r0 = getPocketRemindersForCycle(0);
    const r1 = getPocketRemindersForCycle(1);
    expect(r0).not.toEqual(r1);
  });
});
