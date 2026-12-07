import type { Phase } from "./time";
import type { Route } from "../types";

export interface SiteTheme {
  id: string;
  name: string;
  dayBg: string;
  nightBg: string;
  orbColor: string;
  heartColor: string;
}

/**
 * 8 lovely, non-repeating daytime/evening site background themes that rotate every 45 minutes.
 */
export const daySiteThemes: SiteTheme[] = [
  {
    id: "blush-silk",
    name: "Blush Silk",
    dayBg:
      "radial-gradient(70% 50% at 15% 8%, rgba(251, 207, 217, 0.58), transparent 70%), radial-gradient(60% 50% at 90% 25%, rgba(217, 201, 241, 0.6), transparent 70%), linear-gradient(170deg, #fffdf8 0%, #f6effb 55%, #fbe9ef 100%)",
    nightBg:
      "radial-gradient(60% 45% at 80% 10%, rgba(120, 90, 200, 0.35), transparent 70%), radial-gradient(70% 55% at 10% 90%, rgba(70, 50, 140, 0.35), transparent 70%), linear-gradient(175deg, #0b0f26 0%, #151a3e 55%, #251c52 100%)",
    orbColor: "rgba(245, 174, 190, 0.25)",
    heartColor: "#e98aa3",
  },
  {
    id: "peach-bloom",
    name: "Peach Blossom",
    dayBg:
      "radial-gradient(70% 50% at 20% 12%, rgba(255, 206, 179, 0.58), transparent 70%), radial-gradient(60% 50% at 88% 28%, rgba(248, 187, 208, 0.52), transparent 70%), linear-gradient(170deg, #fffaf4 0%, #fdeee4 55%, #fbd9e4 100%)",
    nightBg:
      "radial-gradient(60% 45% at 80% 12%, rgba(190, 110, 145, 0.32), transparent 70%), radial-gradient(70% 55% at 12% 88%, rgba(95, 50, 120, 0.36), transparent 70%), linear-gradient(175deg, #100d24 0%, #1e1639 55%, #321a45 100%)",
    orbColor: "rgba(255, 190, 165, 0.28)",
    heartColor: "#f08a9a",
  },
  {
    id: "honey-cream",
    name: "Warm Honey",
    dayBg:
      "radial-gradient(70% 50% at 12% 14%, rgba(253, 224, 166, 0.55), transparent 70%), radial-gradient(60% 50% at 88% 22%, rgba(246, 195, 208, 0.45), transparent 70%), linear-gradient(170deg, #fffdf5 0%, #fcf4de 55%, #f8e7dc 100%)",
    nightBg:
      "radial-gradient(60% 45% at 75% 12%, rgba(165, 125, 195, 0.34), transparent 70%), radial-gradient(70% 55% at 15% 88%, rgba(110, 75, 130, 0.34), transparent 70%), linear-gradient(175deg, #0d1026 0%, #19193c 55%, #2b1f48 100%)",
    orbColor: "rgba(250, 215, 160, 0.26)",
    heartColor: "#e8949c",
  },
  {
    id: "lavender-mist",
    name: "Lavender Mist",
    dayBg:
      "radial-gradient(70% 50% at 18% 10%, rgba(210, 190, 245, 0.62), transparent 70%), radial-gradient(60% 50% at 86% 28%, rgba(250, 200, 220, 0.48), transparent 70%), linear-gradient(170deg, #fbf9ff 0%, #efe6fc 55%, #fae8f3 100%)",
    nightBg:
      "radial-gradient(60% 45% at 80% 10%, rgba(145, 115, 225, 0.38), transparent 70%), radial-gradient(70% 55% at 10% 90%, rgba(85, 60, 160, 0.36), transparent 70%), linear-gradient(175deg, #090d24 0%, #161844 55%, #281f5c 100%)",
    orbColor: "rgba(198, 175, 240, 0.28)",
    heartColor: "#d98eb8",
  },
  {
    id: "rosewater",
    name: "Rosewater Glow",
    dayBg:
      "radial-gradient(70% 50% at 16% 12%, rgba(248, 184, 204, 0.56), transparent 70%), radial-gradient(60% 50% at 85% 24%, rgba(225, 196, 242, 0.5), transparent 70%), linear-gradient(170deg, #fff9fb 0%, #fde6ee 55%, #f5e6fa 100%)",
    nightBg:
      "radial-gradient(60% 45% at 80% 14%, rgba(195, 100, 150, 0.34), transparent 70%), radial-gradient(70% 55% at 12% 86%, rgba(105, 50, 130, 0.35), transparent 70%), linear-gradient(175deg, #110b22 0%, #201438 55%, #341944 100%)",
    orbColor: "rgba(245, 165, 195, 0.28)",
    heartColor: "#ea7f9e",
  },
  {
    id: "sunset-glow",
    name: "Apricot Sunset",
    dayBg:
      "radial-gradient(70% 50% at 14% 10%, rgba(254, 200, 172, 0.58), transparent 70%), radial-gradient(60% 50% at 88% 26%, rgba(238, 188, 225, 0.54), transparent 70%), linear-gradient(170deg, #fffaf5 0%, #fde7db 55%, #f6dced 100%)",
    nightBg:
      "radial-gradient(60% 45% at 80% 12%, rgba(175, 105, 165, 0.34), transparent 70%), radial-gradient(70% 55% at 14% 88%, rgba(85, 55, 135, 0.36), transparent 70%), linear-gradient(175deg, #0f0d24 0%, #1c163a 55%, #301b4a 100%)",
    orbColor: "rgba(252, 188, 168, 0.26)",
    heartColor: "#eb8898",
  },
  {
    id: "lilac-breeze",
    name: "Lilac Breeze",
    dayBg:
      "radial-gradient(70% 50% at 18% 8%, rgba(196, 212, 250, 0.55), transparent 70%), radial-gradient(60% 50% at 86% 24%, rgba(244, 194, 218, 0.52), transparent 70%), linear-gradient(170deg, #f9fbff 0%, #ebeafb 55%, #fae6f0 100%)",
    nightBg:
      "radial-gradient(60% 45% at 78% 12%, rgba(110, 145, 225, 0.32), transparent 70%), radial-gradient(70% 55% at 12% 88%, rgba(95, 65, 155, 0.35), transparent 70%), linear-gradient(175deg, #090e26 0%, #141c44 55%, #241f54 100%)",
    orbColor: "rgba(186, 205, 248, 0.26)",
    heartColor: "#dc8fb4",
  },
  {
    id: "velvet-petal",
    name: "Velvet Petal",
    dayBg:
      "radial-gradient(70% 50% at 15% 12%, rgba(235, 192, 232, 0.58), transparent 70%), radial-gradient(60% 50% at 88% 26%, rgba(252, 198, 206, 0.54), transparent 70%), linear-gradient(170deg, #fef9fc 0%, #f5e4f4 55%, #fde8ec 100%)",
    nightBg:
      "radial-gradient(60% 45% at 82% 12%, rgba(165, 95, 175, 0.35), transparent 70%), radial-gradient(70% 55% at 10% 88%, rgba(85, 45, 125, 0.36), transparent 70%), linear-gradient(175deg, #100b24 0%, #1e143c 55%, #321a4b 100%)",
    orbColor: "rgba(232, 180, 225, 0.28)",
    heartColor: "#e67fa6",
  },
];

/**
 * 3 special 12:00 midnight site background themes (00:00–06:00 IST).
 */
export const midnightSiteThemes: SiteTheme[] = [
  {
    id: "midnight-velvet",
    name: "12:00 Midnight Starlight",
    dayBg: daySiteThemes[0].dayBg,
    nightBg:
      "radial-gradient(60% 48% at 80% 10%, rgba(150, 110, 230, 0.38), transparent 70%), radial-gradient(70% 55% at 12% 88%, rgba(190, 95, 150, 0.24), transparent 70%), linear-gradient(175deg, #07091b 0%, #14173c 55%, #28194e 100%)",
    orbColor: "rgba(180, 145, 245, 0.24)",
    heartColor: "#f28fb0",
  },
  {
    id: "midnight-rose",
    name: "12:00 Midnight Rose Sky",
    dayBg: daySiteThemes[4].dayBg,
    nightBg:
      "radial-gradient(60% 48% at 78% 12%, rgba(215, 95, 145, 0.34), transparent 70%), radial-gradient(70% 55% at 14% 88%, rgba(105, 55, 165, 0.34), transparent 70%), linear-gradient(175deg, #0d081d 0%, #221036 55%, #3a1444 100%)",
    orbColor: "rgba(230, 130, 175, 0.24)",
    heartColor: "#f47da5",
  },
  {
    id: "midnight-aurora",
    name: "12:00 Midnight Aurora",
    dayBg: daySiteThemes[6].dayBg,
    nightBg:
      "radial-gradient(60% 48% at 80% 12%, rgba(125, 180, 240, 0.3), transparent 70%), radial-gradient(70% 55% at 12% 88%, rgba(175, 110, 225, 0.32), transparent 70%), linear-gradient(175deg, #060b1f 0%, #101f44 55%, #24194d 100%)",
    orbColor: "rgba(155, 195, 250, 0.22)",
    heartColor: "#e898c8",
  },
];

/**
 * Fixed signature theme for the "In My Heart" universe (never changes during daytime/evening),
 * and its special 12:00 midnight heart universe theme.
 */
export const heartUniverseDayTheme: SiteTheme = {
  id: "heart-universe-fixed",
  name: "Inside My Heart",
  dayBg:
    "radial-gradient(70% 52% at 20% 12%, rgba(244, 132, 164, 0.5), transparent 70%), radial-gradient(65% 55% at 85% 85%, rgba(224, 110, 148, 0.4), transparent 70%), linear-gradient(168deg, #fff5f8 0%, #fde2eb 52%, #f8d2e2 100%)",
  nightBg:
    "radial-gradient(65% 50% at 50% 15%, rgba(235, 90, 140, 0.35), transparent 70%), radial-gradient(70% 55% at 15% 88%, rgba(165, 50, 110, 0.35), transparent 70%), linear-gradient(175deg, #1b0817 0%, #2f0d26 55%, #471234 100%)",
  orbColor: "rgba(240, 115, 155, 0.32)",
  heartColor: "#e65c87",
};

export const heartUniverseMidnightTheme: SiteTheme = {
  id: "heart-universe-midnight-special",
  name: "12:00 Midnight Heart Universe",
  dayBg: heartUniverseDayTheme.dayBg,
  nightBg:
    "radial-gradient(68% 52% at 50% 14%, rgba(245, 85, 135, 0.42), transparent 70%), radial-gradient(75% 58% at 18% 88%, rgba(175, 45, 115, 0.42), transparent 70%), linear-gradient(175deg, #140513 0%, #2b0923 52%, #4a0e35 100%)",
  orbColor: "rgba(255, 115, 165, 0.34)",
  heartColor: "#ff6b98",
};

export function getSiteTheme(opts: { cycle: number; phase: Phase; route: Route }): SiteTheme {
  const { cycle, phase, route } = opts;
  if (route === "heart") {
    return phase === "midnight" ? heartUniverseMidnightTheme : heartUniverseDayTheme;
  }
  if (phase === "midnight") {
    const idx = ((cycle % midnightSiteThemes.length) + midnightSiteThemes.length) % midnightSiteThemes.length;
    return midnightSiteThemes[idx];
  }
  const idx = ((cycle % daySiteThemes.length) + daySiteThemes.length) % daySiteThemes.length;
  return daySiteThemes[idx];
}
