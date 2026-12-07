export type Route = "home" | "story" | "slow" | "letters" | "surprises" | "heart" | "keepsakes";

export type CategoryId =
  | "little-reminders"
  | "miss-me"
  | "midnight-thoughts"
  | "overthinking"
  | "breathe"
  | "things-i-want-you-to-know"
  | "smile"
  | "future-memories"
  | "note-for-yourself"
  | "open-when"
  | "surprises"
  | "before-sleep";

export type VisualStyle = "lavender" | "blush" | "cream" | "dusk" | "midnight";

export type TimeTag = "morning" | "afternoon" | "evening" | "night" | "midnight";

export interface ExperienceAction {
  /** Short label, e.g. "A tiny thing to try" or "Open the letter". */
  label: string;
  /** Plain-text activity shown inside the card. */
  text?: string;
  /** If set, the action renders as a button that navigates here. */
  route?: Route;
  /** If set together with route "letters", opens that letter. */
  letterId?: string;
}

export interface Experience {
  id: string;
  category: CategoryId;
  title: string;
  message: string;
  action?: ExperienceAction;
  style: VisualStyle;
  /** If omitted, the experience can appear at any time of day. */
  times?: TimeTag[];
}

export interface Letter {
  id: string;
  occasion: string;
  title: string;
  body: string;
  accent: VisualStyle;
  custom?: boolean;
}

export type JournalKind = "free" | "worry" | "answer" | "wish" | "win";

export interface JournalEntry {
  id: string;
  ts: number;
  kind: JournalKind;
  title?: string;
  text: string;
}
