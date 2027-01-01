import { CURATED_PHOTOS } from "@/data/photos.generated";
import type {
  BoardCategory,
  BoardItem,
  CategoryMeta,
  GoalItem,
  NoteBoardItem,
} from "@/types/vision";

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "fitness",
    label: "Fitness & Wellness",
    shortLabel: "Fitness",
    icon: "dumbbell",
    theme: "Becoming the healthiest, strongest, and happiest version of myself.",
    subtitle: "Reformer Pilates, sunlit walks, matcha rituals, and radiant strength.",
    featuredAffirmations: [
      "I show up for myself every single day.",
      "Strong, healthy, confident, and glowing.",
    ],
    accentBg: "bg-[#F6E3DF]",
    accentBorder: "border-[#E3BFB9]",
  },
  {
    id: "travel",
    label: "Travel & Adventures",
    shortLabel: "Travel",
    icon: "plane",
    theme: "Manifesting unforgettable trips across Hong Kong, Vietnam, Legazpi, Baguio & Abu Dhabi.",
    subtitle: "Victoria Harbour skylines, Hanoi iced coffee, Mount Mayon, Baguio pines & Abu Dhabi marble domes.",
    featuredAffirmations: [
      "The world is mine to explore — Hong Kong, Vietnam, Legazpi, Baguio & Abu Dhabi.",
      "A life filled with beautiful places, window seats, and unforgettable memories.",
    ],
    accentBg: "bg-[#F4EFE2]",
    accentBorder: "border-[#D9CEB6]",
  },
  {
    id: "academics",
    label: "Academics & Career",
    shortLabel: "Academics",
    icon: "graduation-cap",
    theme: "Clean code, sharp systems thinking, discipline, and shipping IT projects I'm proud of.",
    subtitle: "Dual-monitor coding, CS labs, full-stack builds, dean's list semesters, and graduation.",
    featuredAffirmations: [
      "Clean code, calm mind, and shipping extraordinary things.",
      "Consistency is more important than perfection.",
    ],
    accentBg: "bg-[#EFE088]",
    accentBorder: "border-[#DAC764]",
  },
  {
    id: "finance",
    label: "Finance & Abundance",
    shortLabel: "Finance",
    icon: "gem",
    theme: "Building quiet wealth, financial independence, and effortless abundance.",
    subtitle: "Smart savings, growing investments, multiple income streams, and complete freedom.",
    featuredAffirmations: [
      "Money flows to me easily, consistently, and abundantly.",
      "I am financially independent, wise with my wealth, and deeply secure.",
    ],
    accentBg: "bg-[#FAF6EB]",
    accentBorder: "border-[#DFD5BE]",
  },
  {
    id: "lifestyle",
    label: "Life Goals & Dream Lifestyle",
    shortLabel: "Life Goals",
    icon: "flower-2",
    theme: "Building a dreamy, soft, tech-powered life filled with cozy solo café self-dates.",
    subtitle: "Solo café dates, iced lattes & cheesecake, sunlit WFH desks, fresh flowers, and peace.",
    featuredAffirmations: [
      "Solo café self-dates, slow lattes, and romanticizing my own company.",
      "Dream WFH sanctuary, remote freedom, and soft evenings offline.",
    ],
    accentBg: "bg-[#F6E3DF]",
    accentBorder: "border-[#E3BFB9]",
  },
];

export const CATEGORY_MAP: Record<BoardCategory, CategoryMeta> = {
  fitness: CATEGORIES[0],
  travel: CATEGORIES[1],
  academics: CATEGORIES[2],
  finance: CATEGORIES[3],
  lifestyle: CATEGORIES[4],
};

export const DAILY_AFFIRMATIONS: string[] = [
  "Consistency is more important than perfection.",
  "Today will be a good day — yes, this is an affirmation.",
  "Everything I dream of is already on its way to me.",
  "I am becoming the woman I have always dreamed of being.",
  "I show up for myself every single day.",
  "Strong, healthy, confident, and glowing.",
  "The world is mine to explore.",
  "My itinerary is glowing: Hong Kong, Vietnam, Legazpi, Baguio & Abu Dhabi.",
  "A life filled with beautiful places and unforgettable memories.",
  "I am capable of achieving extraordinary things.",
  "Discipline is how I turn my dreams into reality.",
  "Money flows to me easily, consistently, and abundantly.",
  "I am financially independent, wise with my wealth, and deeply secure.",
  "Before 2028 arrives, I will be proud of every promise I kept to myself.",
  "My life is filled with abundance, love, peace, and purpose.",
  "My own company is my favorite place to be — solo café dates, warm lattes, and soft peace.",
  "I romanticize my discipline and protect my softness.",
  "Good news, beautiful spaces, and aligned opportunities constantly find me.",
  "I wake up energized, grateful, and deeply in love with my routine.",
  "Elegance is how I carry my ambition; grace is how I meet the world.",
  "Every small promise I keep to myself builds extraordinary self-trust.",
  "My passport, my savings, my mind, and my heart are always expanding.",
  "I attract genuine friendships, healthy love, and generous abundance.",
  "Fresh flowers, quiet mornings, and sunlit clarity are my everyday standard.",
  "I move my body with gratitude and celebrate every sign of strength.",
  "My focus is magnetic, my intellect is sharp, and my future is luminous.",
  "Softness is my power; consistency is my secret.",
  "I am worthy of luxury, peace, and rooms that celebrate who I am.",
  "Each chapter of my life unfolds more beautifully than I imagined.",
];

export const DEFAULT_NOTES: NoteBoardItem[] = [
  {
    id: "note-fitness-1",
    type: "note",
    category: "fitness",
    text: "I show up for myself every single day.",
    subtext: "morning promise",
    paper: "blush-sticky",
    tilt: -2.1,
    tape: "champagne",
    accent: "tape",
  },
  {
    id: "note-fitness-2",
    type: "note",
    category: "fitness",
    text: "Strong, healthy, confident, and glowing.",
    subtext: "wellness mantra",
    paper: "lined-cream",
    tilt: 1.9,
    tape: "blush",
    accent: "bow",
  },
  {
    id: "note-fitness-3",
    type: "note",
    category: "fitness",
    text: "Pilates, iced matcha, sunlight, and unhurried self-care.",
    subtext: "my daily rhythm",
    paper: "torn-vellum",
    tilt: -1.4,
    tape: "rose",
    accent: "tape",
  },
  {
    id: "note-travel-1",
    type: "note",
    category: "travel",
    text: "The world is mine to explore.",
    subtext: "passport ready",
    paper: "champagne-card",
    tilt: 2.2,
    tape: "blush",
    accent: "seal",
  },
  {
    id: "note-travel-2",
    type: "note",
    category: "travel",
    text: "Hong Kong skyline, Vietnam coffee, Legazpi's Mayon, Baguio pines & Abu Dhabi sunsets.",
    subtext: "my dream itinerary",
    paper: "blush-sticky",
    tilt: -1.8,
    tape: "champagne",
    accent: "tape",
  },
  {
    id: "note-travel-3",
    type: "note",
    category: "travel",
    text: "A life filled with beautiful places and unforgettable memories.",
    subtext: "boarding soon",
    paper: "lined-cream",
    tilt: 1.5,
    tape: "gingham",
    accent: "tape",
  },
  {
    id: "note-academics-1",
    type: "note",
    category: "academics",
    text: "Clean code, calm mind, and shipping projects I am proud of.",
    subtext: "it student era",
    paper: "lined-cream",
    tilt: -2.0,
    tape: "rose",
    accent: "seal",
  },
  {
    id: "note-academics-2",
    type: "note",
    category: "academics",
    text: "Consistency is more important than perfection.",
    subtext: "one commit at a time",
    paper: "torn-vellum",
    tilt: 1.7,
    tape: "champagne",
    accent: "tape",
  },
  {
    id: "note-academics-3",
    type: "note",
    category: "academics",
    text: "Every bug I debug makes me a sharper engineer.",
    subtext: "leveling up",
    paper: "blush-sticky",
    tilt: -1.5,
    tape: "champagne",
    accent: "bow",
  },
  {
    id: "note-finance-1",
    type: "note",
    category: "finance",
    text: "Money flows to me easily, consistently, and abundantly.",
    subtext: "wealth affirmation",
    paper: "champagne-card",
    tilt: -1.9,
    tape: "champagne",
    accent: "seal",
  },
  {
    id: "note-finance-2",
    type: "note",
    category: "finance",
    text: "I am financially independent, wise with my wealth, and deeply secure.",
    subtext: "goal before 2028",
    paper: "lined-cream",
    tilt: 1.8,
    tape: "blush",
    accent: "tape",
  },
  {
    id: "note-finance-3",
    type: "note",
    category: "finance",
    text: "Quiet wealth, smart investments, and complete freedom.",
    subtext: "my standard",
    paper: "blush-sticky",
    tilt: -1.5,
    tape: "rose",
    accent: "bow",
  },
  {
    id: "note-lifestyle-1",
    type: "note",
    category: "lifestyle",
    text: "Dream WFH desk sanctuary, remote freedom, and soft evenings offline.",
    subtext: "tech & peace",
    paper: "blush-sticky",
    tilt: 2.0,
    tape: "champagne",
    accent: "bow",
  },
  {
    id: "note-lifestyle-2",
    type: "note",
    category: "lifestyle",
    text: "My life is filled with abundance, love, peace, and purpose.",
    subtext: "heart full",
    paper: "torn-vellum",
    tilt: -2.3,
    tape: "blush",
    accent: "seal",
  },
  {
    id: "note-lifestyle-3",
    type: "note",
    category: "lifestyle",
    text: "Solo café self-dates, iced lattes, cheesecake & romanticizing my own company.",
    subtext: "table for one ♡",
    paper: "blush-sticky",
    tilt: 1.4,
    tape: "champagne",
    accent: "tape",
  },
];

export const DEFAULT_GOALS: GoalItem[] = [
  {
    id: "goal-acad-1",
    title: "Finish every IT semester before 2028 with top grades & dean’s list honors",
    category: "academics",
    note: "Stay ahead of labs & deadlines with calm deep-coding study blocks.",
    targetDate: "2027-06-30",
    achieved: false,
    createdAt: 1,
    isSample: true,
  },
  {
    id: "goal-acad-2",
    title: "Ship standout full-stack IT portfolio projects & land a tech internship before 2028",
    category: "academics",
    note: "Clean GitHub repos, polished capstone demo, and real-world builds.",
    targetDate: "2027-10-15",
    achieved: false,
    createdAt: 2,
    isSample: true,
  },
  {
    id: "goal-acad-3",
    title: "Earn an IT / cloud certification & master my favorite modern tech stack",
    category: "academics",
    note: "Practice a little code or system design every single day.",
    targetDate: "2027-12-20",
    achieved: false,
    createdAt: 3,
    isSample: true,
  },
  {
    id: "goal-fin-1",
    title: "Build a strong 6-month emergency savings fund before 2028",
    category: "finance",
    note: "Automate transfers every payday — peace of mind is true luxury.",
    targetDate: "2027-09-30",
    achieved: false,
    createdAt: 4,
    isSample: true,
  },
  {
    id: "goal-fin-2",
    title: "Track my monthly budget & grow my savings/investments consistently",
    category: "finance",
    note: "Monthly money date with oat latte and my finance notebook.",
    targetDate: "2027-12-31",
    achieved: true,
    achievedAt: 1,
    createdAt: 5,
    isSample: true,
  },
  {
    id: "goal-fin-3",
    title: "Create a new self-funded income stream or raise before 2028",
    category: "finance",
    note: "Value my skills highly and step into true financial independence.",
    targetDate: "2027-11-30",
    achieved: false,
    createdAt: 6,
    isSample: true,
  },
  {
    id: "goal-fit-1",
    title: "Complete 4 Pilates or movement sessions every week",
    category: "fitness",
    note: "Pair each session with a morning walk & matcha ritual.",
    targetDate: "2027-12-31",
    achieved: false,
    createdAt: 7,
    isSample: true,
  },
  {
    id: "goal-fit-2",
    title: "Build a nourishing, consistent morning breakfast & hydration habit",
    category: "fitness",
    note: "Berries, protein, sunlight before screens.",
    targetDate: "2027-04-30",
    achieved: true,
    achievedAt: 2,
    createdAt: 8,
    isSample: true,
  },
  {
    id: "goal-trav-1",
    title: "Travel to Hong Kong, Vietnam, Legazpi, Baguio & Abu Dhabi before 2028",
    category: "travel",
    note: "Victoria Peak, Hanoi coffee, Mount Mayon, Baguio pines & Sheikh Zayed Grand Mosque.",
    targetDate: "2027-08-31",
    achieved: false,
    createdAt: 9,
    isSample: true,
  },
  {
    id: "goal-life-1",
    title: "Create a dreamy, clutter-free bedroom & cozy IT coding desk sanctuary",
    category: "lifestyle",
    note: "Crisp monitor setup, warm desk lamp, fresh flowers & offline peace.",
    targetDate: "2027-05-31",
    achieved: true,
    achievedAt: 3,
    createdAt: 10,
    isSample: true,
  },
  {
    id: "goal-life-2",
    title: "Take myself on cozy solo café self-dates every week with my journal & favorite latte",
    category: "lifestyle",
    note: "Discover new neighborhood cafés, order the pastry, and romanticize my own company.",
    targetDate: "2027-12-31",
    achieved: false,
    createdAt: 11,
    isSample: true,
  },
];

/**
 * Interleaves all curated photographs and handwritten notes across all 5 chapters
 * so the "All Dreams" corkboard breathes with authentic Pinterest scrapbook rhythm.
 */
export function buildDefaultBoardItems(): BoardItem[] {
  const photosByCat: Record<BoardCategory, typeof CURATED_PHOTOS> = {
    lifestyle: CURATED_PHOTOS.filter((p) => p.category === "lifestyle"),
    travel: CURATED_PHOTOS.filter((p) => p.category === "travel"),
    fitness: CURATED_PHOTOS.filter((p) => p.category === "fitness"),
    academics: CURATED_PHOTOS.filter((p) => p.category === "academics"),
    finance: CURATED_PHOTOS.filter((p) => p.category === "finance"),
  };

  const notesByCat: Record<BoardCategory, NoteBoardItem[]> = {
    lifestyle: DEFAULT_NOTES.filter((n) => n.category === "lifestyle"),
    travel: DEFAULT_NOTES.filter((n) => n.category === "travel"),
    fitness: DEFAULT_NOTES.filter((n) => n.category === "fitness"),
    academics: DEFAULT_NOTES.filter((n) => n.category === "academics"),
    finance: DEFAULT_NOTES.filter((n) => n.category === "finance"),
  };

  const catCycle: BoardCategory[] = [
    "lifestyle",
    "travel",
    "fitness",
    "academics",
    "finance",
  ];
  const maxPhotos = Math.max(...catCycle.map((c) => photosByCat[c].length));
  const result: BoardItem[] = [];

  const noteSchedule: Record<BoardCategory, number[]> = {
    lifestyle: [0, 5, 10],
    travel: [1, 6, 11],
    fitness: [2, 7, 10],
    academics: [3, 8, 11],
    finance: [4, 7, 9],
  };

  for (let round = 0; round < maxPhotos; round++) {
    for (let ci = 0; ci < catCycle.length; ci++) {
      const cat = catCycle[(ci + round) % catCycle.length];
      const photo = photosByCat[cat][round];
      if (photo) result.push(photo);

      const noteIdx = noteSchedule[cat].indexOf(round);
      if (noteIdx !== -1 && notesByCat[cat][noteIdx]) {
        result.push(notesByCat[cat][noteIdx]);
      }
    }
  }

  return result;
}

export function getHeroCollagePhotos() {
  const ids = [
    "photo-reformer-studio",
    "photo-acai-berries-bowl",
    "photo-cafe-window-selfdate",
    "photo-blush-peony-vase",
    "photo-it-dual-monitor-setup",
    "photo-camel-finance-planner",
    "photo-hk-victoria-peak",
    "photo-cafe-burnt-cheesecake-latte",
    "photo-it-dream-desk-setup",
    "photo-champagne-sunset-toast",
    "photo-vn-hanoi-train-coffee",
    "photo-ph-legazpi-mayon-bay",
    "photo-ae-sheikh-zayed-mosque",
    "photo-ph-baguio-pine-sunrise",
    "photo-blush-morning-tea",
    "photo-blush-daisy-bouquet",
  ];
  return ids
    .map((id) => CURATED_PHOTOS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
}
