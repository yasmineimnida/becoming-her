export type BoardCategory =
  | "fitness"
  | "travel"
  | "academics"
  | "finance"
  | "lifestyle";

export type CategoryFilter =
  | "dashboard"
  | BoardCategory
  | "before2028"
  | "favorites";

export type FrameStyle = "polaroid" | "editorial" | "torn";

export type TapeStyle = "none" | "blush" | "champagne" | "rose" | "gingham";

export type StickerStyle = "bow" | "flower" | "sparkle" | "heart" | "seal" | null;

export type NotePaperStyle =
  | "blush-sticky"
  | "lined-cream"
  | "torn-vellum"
  | "champagne-card";

export interface PhotoCredit {
  photographer: string;
  source: string;
  license: string;
  sourceUrl: string;
}

export interface PhotoBoardItem {
  id: string;
  type: "photo";
  category: BoardCategory;
  src: string;
  width: number;
  height: number;
  title: string;
  caption: string;
  affirmation: string;
  frame: FrameStyle;
  tilt: number;
  tape: TapeStyle;
  sticker: StickerStyle;
  credit?: PhotoCredit;
  isCustom?: boolean;
  createdAt?: number;
}

export interface NoteBoardItem {
  id: string;
  type: "note";
  category: BoardCategory;
  text: string;
  subtext?: string;
  paper: NotePaperStyle;
  tilt: number;
  tape: TapeStyle;
  accent: "tape" | "seal" | "bow";
  isCustom?: boolean;
  createdAt?: number;
}

export type BoardItem = PhotoBoardItem | NoteBoardItem;

export interface ItemOverride {
  id: string;
  hidden?: boolean;
  caption?: string;
  title?: string;
  affirmation?: string;
  frame?: FrameStyle;
  tape?: TapeStyle;
  tilt?: number;
  category?: BoardCategory;
  text?: string;
  subtext?: string;
  paper?: NotePaperStyle;
}

export interface GoalItem {
  id: string;
  title: string;
  category: BoardCategory;
  note?: string;
  targetDate?: string;
  achieved: boolean;
  achievedAt?: number;
  createdAt: number;
  isSample?: boolean;
}

export interface UserPreferences {
  displayName: string;
  dailyIndexOffset?: number;
}

export interface CategoryMeta {
  id: BoardCategory;
  label: string;
  shortLabel: string;
  icon: string;
  theme: string;
  subtitle: string;
  featuredAffirmations: string[];
  accentBg: string;
  accentBorder: string;
}
