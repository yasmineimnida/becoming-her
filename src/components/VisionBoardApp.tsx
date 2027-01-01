"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { arrayMove } from "@dnd-kit/sortable";
import { Sparkles } from "lucide-react";
import { HeroLanding } from "@/components/HeroLanding";
import { SideNav } from "@/components/SideNav";
import { VisionBoardMasonry } from "@/components/VisionBoardMasonry";
import { GoalsBefore2028Board } from "@/components/GoalsBefore2028Board";
import { LightboxModal } from "@/components/LightboxModal";
import { UploadPhotoModal } from "@/components/UploadPhotoModal";
import { AddNoteModal } from "@/components/AddNoteModal";
import { GoalTrackerDrawer } from "@/components/GoalTrackerDrawer";
import { ExportCollageModal } from "@/components/ExportCollageModal";
import { PhotoCreditsModal } from "@/components/PhotoCreditsModal";
import {
  ConfettiCelebration,
  CutoutStar,
  FrameCornerAccent,
  WallHanger,
} from "@/components/decor/ScrapbookDecor";
import {
  CATEGORY_MAP,
  DAILY_AFFIRMATIONS,
  DEFAULT_GOALS,
  buildDefaultBoardItems,
  getHeroCollagePhotos,
} from "@/data/visionData";
import {
  deleteCustomItem,
  loadPersistedState,
  resetBoardCustomizations,
  saveCustomItem,
  saveFavorites,
  saveGoals,
  saveItemOverride,
  saveOrder,
  savePreferences,
} from "@/lib/db";
import type {
  BoardCategory,
  BoardItem,
  CategoryFilter,
  FrameStyle,
  GoalItem,
  ItemOverride,
  NoteBoardItem,
  PhotoBoardItem,
  TapeStyle,
} from "@/types/vision";

const DEFAULT_BOARD_ITEMS = buildDefaultBoardItems();
const HERO_COLLAGE_PHOTOS = getHeroCollagePhotos();

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function VisionBoardApp() {
  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>("dashboard");
  const [editMode, setEditMode] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Persisted state (browser-only IndexedDB)
  const [customItems, setCustomItems] = useState<BoardItem[]>([]);
  const [overrides, setOverrides] = useState<Record<string, ItemOverride>>({});
  const [itemOrder, setItemOrder] = useState<string[] | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [goals, setGoals] = useState<GoalItem[]>(DEFAULT_GOALS);
  const [displayName, setDisplayName] = useState("gorgeous");
  const [dailyOffset, setDailyOffset] = useState(0);
  const [daySeed, setDaySeed] = useState(0);

  // Modals & Drawers
  const [lightboxPhotoId, setLightboxPhotoId] = useState<string | null>(null);
  const [lightboxStartEditing, setLightboxStartEditing] = useState(false);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [noteModalOpen, setNoteModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<NoteBoardItem | null>(null);
  const [goalsOpen, setGoalsOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [creditsOpen, setCreditsOpen] = useState(false);

  // Micro-feedback
  const [confettiKey, setConfettiKey] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(t);
  }, [toast]);

  // Hydrate private customizations from IndexedDB
  useEffect(() => {
    let mounted = true;
    loadPersistedState().then((state) => {
      if (!mounted) return;
      setDaySeed(getDayOfYear());
      setCustomItems(state.customItems);
      setOverrides(state.overrides);
      setItemOrder(state.order);
      setFavoriteIds(state.favorites);
      if (state.goals) {
        const hasFinanceOrCustom = state.goals.some(
          (g) => g.category === "finance" || !g.isSample
        );
        setGoals(hasFinanceOrCustom ? state.goals : DEFAULT_GOALS);
      }
      if (state.preferences?.displayName) {
        setDisplayName(state.preferences.displayName);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Merge curated items + overrides + custom items in saved drag-and-drop order
  const allBoardItems = useMemo<BoardItem[]>(() => {
    const mergedMap = new Map<string, BoardItem>();

    for (const item of DEFAULT_BOARD_ITEMS) {
      const ov = overrides[item.id];
      if (ov?.hidden) continue;
      if (item.type === "photo") {
        mergedMap.set(item.id, {
          ...item,
          title: ov?.title ?? item.title,
          caption: ov?.caption ?? item.caption,
          affirmation: ov?.affirmation ?? item.affirmation,
          frame: ov?.frame ?? item.frame,
          tape: ov?.tape ?? item.tape,
          tilt: ov?.tilt ?? item.tilt,
          category: ov?.category ?? item.category,
        });
      } else {
        mergedMap.set(item.id, {
          ...item,
          text: ov?.text ?? item.text,
          subtext: ov?.subtext ?? item.subtext,
          paper: ov?.paper ?? item.paper,
          tape: ov?.tape ?? item.tape,
          tilt: ov?.tilt ?? item.tilt,
          category: ov?.category ?? item.category,
        });
      }
    }

    for (const c of customItems) {
      const ov = overrides[c.id];
      if (ov?.hidden) continue;
      mergedMap.set(c.id, c);
    }

    if (itemOrder && itemOrder.length > 0) {
      const ordered: BoardItem[] = [];
      const placed = new Set<string>();
      for (const id of itemOrder) {
        const it = mergedMap.get(id);
        if (it) {
          ordered.push(it);
          placed.add(id);
        }
      }
      const remaining: BoardItem[] = [];
      for (const [id, it] of mergedMap.entries()) {
        if (!placed.has(id)) remaining.push(it);
      }
      return [...remaining, ...ordered];
    }

    const sortedCustom = [...customItems]
      .filter((c) => !overrides[c.id]?.hidden)
      .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
    const defaults = DEFAULT_BOARD_ITEMS.map((d) => mergedMap.get(d.id)).filter(
      (x): x is BoardItem => Boolean(x)
    );
    return [...sortedCustom, ...defaults];
  }, [customItems, overrides, itemOrder]);

  const favoritesSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const counts = useMemo<Record<CategoryFilter, number>>(() => {
    const res: Record<CategoryFilter, number> = {
      dashboard: HERO_COLLAGE_PHOTOS.length,
      fitness: 0,
      travel: 0,
      academics: 0,
      finance: 0,
      lifestyle: 0,
      before2028: goals.filter(
        (g) => !g.targetDate || g.targetDate < "2028-01-01"
      ).length,
      favorites: 0,
    };
    for (const item of allBoardItems) {
      res[item.category]++;
      if (favoritesSet.has(item.id)) res.favorites++;
    }
    return res;
  }, [allBoardItems, favoritesSet, goals]);

  // Dashboard collage photos with any user overrides applied
  const dashboardPhotos = useMemo(() => {
    const byId = new Map(
      allBoardItems
        .filter((it): it is PhotoBoardItem => it.type === "photo")
        .map((p) => [p.id, p])
    );
    return HERO_COLLAGE_PHOTOS.map((p) => byId.get(p.id) ?? p);
  }, [allBoardItems]);

  // Items for the currently selected separate board
  const visibleItems = useMemo(() => {
    if (activeCategory === "dashboard" || activeCategory === "before2028") {
      return allBoardItems;
    }
    if (activeCategory === "favorites") {
      return allBoardItems.filter((it) => favoritesSet.has(it.id));
    }
    return allBoardItems.filter((it) => it.category === activeCategory);
  }, [allBoardItems, activeCategory, favoritesSet]);

  const favoriteItems = useMemo(
    () => allBoardItems.filter((it) => favoritesSet.has(it.id)),
    [allBoardItems, favoritesSet]
  );

  const visiblePhotos = useMemo(() => {
    if (activeCategory === "dashboard") return dashboardPhotos;
    return visibleItems.filter(
      (it): it is PhotoBoardItem => it.type === "photo"
    );
  }, [activeCategory, dashboardPhotos, visibleItems]);

  const lightboxIndex = useMemo(
    () =>
      lightboxPhotoId
        ? visiblePhotos.findIndex((p) => p.id === lightboxPhotoId)
        : -1,
    [lightboxPhotoId, visiblePhotos]
  );
  const lightboxPhoto =
    lightboxIndex >= 0 ? visiblePhotos[lightboxIndex] : null;

  const dailyAffirmation =
    DAILY_AFFIRMATIONS[(daySeed + dailyOffset) % DAILY_AFFIRMATIONS.length];

  const defaultModalCategory: BoardCategory =
    activeCategory === "dashboard" ||
    activeCategory === "favorites" ||
    activeCategory === "before2028"
      ? "lifestyle"
      : activeCategory;

  const activeCategoryLabel =
    activeCategory === "dashboard"
      ? "2027 Dashboard"
      : activeCategory === "favorites"
        ? "Favorites"
        : activeCategory === "before2028"
          ? "Before 2028"
          : CATEGORY_MAP[activeCategory].shortLabel;

  const handleSelectBoard = useCallback((board: CategoryFilter) => {
    setActiveCategory(board);
    if (board === "dashboard" || board === "before2028") {
      setEditMode(false);
    }
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, []);

  const handleToggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      void saveFavorites(next);
      return next;
    });
  }, []);

  const handleReorder = useCallback(
    (activeId: string, overId: string) => {
      const currentFullIds = allBoardItems.map((i) => i.id);
      const oldIdx = currentFullIds.indexOf(activeId);
      const newIdx = currentFullIds.indexOf(overId);
      if (oldIdx === -1 || newIdx === -1 || oldIdx === newIdx) return;
      const nextOrder = arrayMove(currentFullIds, oldIdx, newIdx);
      setItemOrder(nextOrder);
      void saveOrder(nextOrder);
      showToast("Board arrangement saved ★");
    },
    [allBoardItems, showToast]
  );

  const handleAddPhotos = useCallback(
    (newPhotos: PhotoBoardItem[]) => {
      setCustomItems((prev) => [...newPhotos, ...prev]);
      const nextOrder = [
        ...newPhotos.map((p) => p.id),
        ...allBoardItems.map((i) => i.id),
      ];
      setItemOrder(nextOrder);
      void saveOrder(nextOrder);
      for (const p of newPhotos) {
        void saveCustomItem(p);
      }
      if (newPhotos[0]) {
        setActiveCategory(newPhotos[0].category);
      }
      showToast(
        newPhotos.length > 1
          ? `Pinned ${newPhotos.length} private photos to your ${CATEGORY_MAP[newPhotos[0].category].shortLabel} board ✨`
          : `Pinned privately to your ${CATEGORY_MAP[newPhotos[0].category].shortLabel} board ✨`
      );
    },
    [allBoardItems, showToast]
  );

  const handleSaveNote = useCallback(
    (note: NoteBoardItem, isEdit: boolean) => {
      if (isEdit && !note.isCustom) {
        const nextOv: ItemOverride = {
          ...(overrides[note.id] ?? { id: note.id }),
          text: note.text,
          subtext: note.subtext,
          category: note.category,
          paper: note.paper,
          tape: note.tape,
        };
        setOverrides((prev) => ({ ...prev, [note.id]: nextOv }));
        void saveItemOverride(nextOv);
        showToast("Updated your handwritten affirmation ★");
      } else if (isEdit && note.isCustom) {
        setCustomItems((prev) =>
          prev.map((it) => (it.id === note.id ? note : it))
        );
        void saveCustomItem(note);
        showToast("Updated your handwritten affirmation ★");
      } else {
        setCustomItems((prev) => [note, ...prev]);
        const nextOrder = [note.id, ...allBoardItems.map((i) => i.id)];
        setItemOrder(nextOrder);
        void saveOrder(nextOrder);
        void saveCustomItem(note);
        showToast(
          `Pinned to your ${CATEGORY_MAP[note.category].shortLabel} board ✨`
        );
      }
    },
    [allBoardItems, overrides, showToast]
  );

  const handlePinDailyAffirmation = useCallback(
    (quote: string) => {
      const note: NoteBoardItem = {
        id: `custom-note-${Date.now()}`,
        type: "note",
        category: defaultModalCategory,
        text: quote,
        subtext: "pinned from today’s affirmation",
        paper: "blush-sticky",
        tilt: -1.7,
        tape: "champagne",
        accent: "seal",
        isCustom: true,
        createdAt: Date.now(),
      };
      handleSaveNote(note, false);
    },
    [defaultModalCategory, handleSaveNote]
  );

  const handleCycleFrame = useCallback(
    (id: string, nextFrame: FrameStyle) => {
      const custom = customItems.find((c) => c.id === id);
      if (custom && custom.type === "photo") {
        const updated: PhotoBoardItem = { ...custom, frame: nextFrame };
        setCustomItems((prev) => prev.map((c) => (c.id === id ? updated : c)));
        void saveCustomItem(updated);
      } else {
        const nextOv: ItemOverride = {
          ...(overrides[id] ?? { id }),
          frame: nextFrame,
        };
        setOverrides((prev) => ({ ...prev, [id]: nextOv }));
        void saveItemOverride(nextOv);
      }
    },
    [customItems, overrides]
  );

  const handleSavePhotoEdits = useCallback(
    (
      id: string,
      updates: {
        title: string;
        caption: string;
        affirmation: string;
        category: BoardCategory;
        frame: FrameStyle;
        tape: TapeStyle;
      }
    ) => {
      const custom = customItems.find((c) => c.id === id);
      if (custom && custom.type === "photo") {
        const updated: PhotoBoardItem = { ...custom, ...updates };
        setCustomItems((prev) => prev.map((c) => (c.id === id ? updated : c)));
        void saveCustomItem(updated);
      } else {
        const nextOv: ItemOverride = {
          ...(overrides[id] ?? { id }),
          ...updates,
        };
        setOverrides((prev) => ({ ...prev, [id]: nextOv }));
        void saveItemOverride(nextOv);
      }
      showToast("Saved print customizations ★");
    },
    [customItems, overrides, showToast]
  );

  const handleRemoveItem = useCallback(
    (id: string) => {
      const isCustom = customItems.some((c) => c.id === id);
      if (isCustom) {
        setCustomItems((prev) => prev.filter((c) => c.id !== id));
        void deleteCustomItem(id);
      } else {
        const nextOv: ItemOverride = {
          ...(overrides[id] ?? { id }),
          hidden: true,
        };
        setOverrides((prev) => ({ ...prev, [id]: nextOv }));
        void saveItemOverride(nextOv);
      }
      showToast("Removed from your vision board");
    },
    [customItems, overrides, showToast]
  );

  const handleResetBoard = useCallback(() => {
    setCustomItems([]);
    setOverrides({});
    setItemOrder(null);
    void resetBoardCustomizations();
    showToast("Restored the curated vision board layout ✨");
  }, [showToast]);

  const handleAddGoal = useCallback(
    (goal: GoalItem) => {
      setGoals((prev) => {
        const next = [goal, ...prev];
        void saveGoals(next);
        return next;
      });
      showToast("Added to your 2027 goals board ✨");
    },
    [showToast]
  );

  const handleToggleGoal = useCallback(
    (id: string) => {
      setGoals((prev) => {
        let justAchieved = false;
        const next = prev.map((g) => {
          if (g.id !== id) return g;
          const achieved = !g.achieved;
          if (achieved) justAchieved = true;
          return {
            ...g,
            achieved,
            achievedAt: achieved ? Date.now() : undefined,
          };
        });
        void saveGoals(next);
        if (justAchieved) {
          setConfettiKey((k) => k + 1);
          showToast("Goal achieved! One step closer ✨");
        }
        return next;
      });
    },
    [showToast]
  );

  const handleDeleteGoal = useCallback((id: string) => {
    setGoals((prev) => {
      const next = prev.filter((g) => g.id !== id);
      void saveGoals(next);
      return next;
    });
  }, []);

  const handleUpdateName = useCallback((name: string) => {
    setDisplayName(name);
    void savePreferences({ displayName: name });
  }, []);

  const achievedGoalsCount = useMemo(
    () => goals.filter((g) => g.achieved).length,
    [goals]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen studio-wall flex flex-col lg:flex-row relative overflow-x-clip">
        {/* Left Side Navigation Bar (Desktop Sticky Rail + Mobile Slide-Out Drawer) */}
        <SideNav
          activeBoard={activeCategory}
          onSelectBoard={handleSelectBoard}
          counts={counts}
          editMode={editMode}
          onToggleEditMode={() => setEditMode((e) => !e)}
          motionPaused={motionPaused}
          onToggleMotion={() => setMotionPaused((p) => !p)}
          onOpenUpload={() => setUploadOpen(true)}
          onOpenAddNote={() => {
            setEditingNote(null);
            setNoteModalOpen(true);
          }}
          onOpenGoals={() => setGoalsOpen(true)}
          onOpenExport={() => setExportOpen(true)}
          onOpenCredits={() => setCreditsOpen(true)}
          onResetBoard={handleResetBoard}
          achievedGoalsCount={achievedGoalsCount}
          totalGoalsCount={goals.length}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
          mobileOpen={mobileNavOpen}
          onSetMobileOpen={setMobileNavOpen}
        />

        {/* Right Board Stage — Single Framed Corkboard per Active Tab */}
        <div className="flex-1 min-w-0 relative px-2 pt-2 pb-6 sm:px-4 sm:pt-3 sm:pb-8 lg:px-6 lg:pt-3 lg:pb-8 flex flex-col justify-center">
          {/* Subtle Hand-Cut Cream Paper Star on Outer Right Wall (ultra-wide) */}
          <CutoutStar
            className="hidden 2xl:block pointer-events-none fixed right-3 top-48 w-7 h-7 opacity-80 z-0"
            fill="#EFE088"
            rotate={18}
          />

          {/* Hanging Cord & Brass Wall Nail */}
          <WallHanger />

          {/* Physical Framed Corkboard Holding ONLY the Active Separate Board */}
          <div className="relative mx-auto w-full max-w-[1280px] corkboard-frame p-2 sm:p-3 lg:p-3.5">
            <FrameCornerAccent position="tl" />
            <FrameCornerAccent position="tr" />
            <FrameCornerAccent position="bl" />
            <FrameCornerAccent position="br" />

            <div className="corkboard-bevel">
              <div
                className={`corkboard-surface relative ${
                  motionPaused ? "motion-paused" : ""
                }`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[10px] z-0 paper-grain"
                />

                <main className="relative z-10">
                  <AnimatePresence mode="wait">
                    {activeCategory === "dashboard" ? (
                      <motion.div
                        key="dashboard"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                      >
                        <HeroLanding
                          displayName={displayName}
                          onUpdateName={handleUpdateName}
                          dailyAffirmation={dailyAffirmation}
                          onShuffleAffirmation={() =>
                            setDailyOffset((o) => o + 1)
                          }
                          onPinAffirmation={handlePinDailyAffirmation}
                          heroPhotos={dashboardPhotos}
                          onOpenPhoto={(photo) => {
                            setLightboxStartEditing(false);
                            setLightboxPhotoId(photo.id);
                          }}
                          onExploreChapters={() => handleSelectBoard("fitness")}
                          onOpenGoals={() => handleSelectBoard("before2028")}
                          achievedGoalsCount={achievedGoalsCount}
                          totalGoalsCount={goals.length}
                          motionPaused={motionPaused}
                          onToggleMotion={() => setMotionPaused((p) => !p)}
                        />
                      </motion.div>
                    ) : activeCategory === "before2028" ? (
                      <motion.div
                        key="before2028"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                      >
                        <GoalsBefore2028Board
                          goals={goals}
                          onAddGoal={handleAddGoal}
                          onToggleGoal={handleToggleGoal}
                          onDeleteGoal={handleDeleteGoal}
                        />
                      </motion.div>
                    ) : (
                      <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                      >
                        <VisionBoardMasonry
                          items={visibleItems}
                          activeCategory={activeCategory}
                          favorites={favoritesSet}
                          editMode={editMode}
                          onReorder={handleReorder}
                          onToggleFavorite={handleToggleFavorite}
                          onOpenLightbox={(photo) => {
                            setLightboxStartEditing(false);
                            setLightboxPhotoId(photo.id);
                          }}
                          onCycleFrame={handleCycleFrame}
                          onEditPhoto={(photo) => {
                            setLightboxStartEditing(true);
                            setLightboxPhotoId(photo.id);
                          }}
                          onEditNote={(note) => {
                            setEditingNote(note);
                            setNoteModalOpen(true);
                          }}
                          onRemoveItem={handleRemoveItem}
                          onOpenUpload={() => setUploadOpen(true)}
                          onOpenAddNote={() => {
                            setEditingNote(null);
                            setNoteModalOpen(true);
                          }}
                          onResetFilter={() => handleSelectBoard("dashboard")}
                          onResetBoard={handleResetBoard}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </main>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Modals & Drawers */}
        <LightboxModal
          item={lightboxPhoto}
          isFavorite={
            lightboxPhoto ? favoritesSet.has(lightboxPhoto.id) : false
          }
          hasPrev={lightboxIndex > 0}
          hasNext={
            lightboxIndex >= 0 && lightboxIndex < visiblePhotos.length - 1
          }
          initialEditing={lightboxStartEditing}
          onClose={() => {
            setLightboxPhotoId(null);
            setLightboxStartEditing(false);
          }}
          onPrev={() => {
            if (lightboxIndex > 0) {
              setLightboxStartEditing(false);
              setLightboxPhotoId(visiblePhotos[lightboxIndex - 1].id);
            }
          }}
          onNext={() => {
            if (lightboxIndex < visiblePhotos.length - 1) {
              setLightboxStartEditing(false);
              setLightboxPhotoId(visiblePhotos[lightboxIndex + 1].id);
            }
          }}
          onToggleFavorite={handleToggleFavorite}
          onSaveEdits={handleSavePhotoEdits}
          onRemove={handleRemoveItem}
        />

        <UploadPhotoModal
          open={uploadOpen}
          defaultCategory={defaultModalCategory}
          onClose={() => setUploadOpen(false)}
          onAddPhotos={handleAddPhotos}
        />

        <AddNoteModal
          open={noteModalOpen}
          editingNote={editingNote}
          defaultCategory={defaultModalCategory}
          onClose={() => {
            setNoteModalOpen(false);
            setEditingNote(null);
          }}
          onSave={handleSaveNote}
        />

        <GoalTrackerDrawer
          open={goalsOpen}
          goals={goals}
          onClose={() => setGoalsOpen(false)}
          onAddGoal={handleAddGoal}
          onToggleGoal={handleToggleGoal}
          onDeleteGoal={handleDeleteGoal}
        />

        <ExportCollageModal
          open={exportOpen}
          currentItems={visibleItems}
          allItems={allBoardItems}
          favoriteItems={favoriteItems}
          activeLabel={activeCategoryLabel}
          onClose={() => setExportOpen(false)}
        />

        <PhotoCreditsModal
          open={creditsOpen}
          onClose={() => setCreditsOpen(false)}
        />

        {/* Goal Completion Confetti */}
        <ConfettiCelebration triggerKey={confettiKey} />

        {/* Delicate Floating Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] inline-flex items-center gap-2 rounded-full bg-[#243026] px-5 py-2.5 text-xs font-medium text-[#FAF6EB] shadow-xl border border-[#EFE088]/55"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#EFE088]" />
              <span>{toast}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
