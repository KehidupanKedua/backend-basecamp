"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface QuizResult {
  correct: number;
  total: number;
  at: number;
}

interface ProgressState {
  /** Flips true once localStorage has rehydrated — guards SSR mismatch. */
  hasHydrated: boolean;
  /** lessonId -> completedAt (ms). */
  completed: Record<string, number>;
  /** quizId -> result. */
  quizzes: Record<string, QuizResult>;
  lastVisited?: string;

  setHasHydrated: (v: boolean) => void;
  complete: (id: string) => void;
  uncomplete: (id: string) => void;
  toggle: (id: string) => void;
  recordQuiz: (id: string, r: QuizResult) => void;
  visit: (id: string) => void;
  resetAll: () => void;
}

export const useProgress = create<ProgressState>()(
  persist(
    (set, get) => ({
      hasHydrated: false,
      completed: {},
      quizzes: {},
      lastVisited: undefined,

      setHasHydrated: (v) => set({ hasHydrated: v }),
      complete: (id) =>
        set((s) => ({ completed: { ...s.completed, [id]: Date.now() } })),
      uncomplete: (id) =>
        set((s) => {
          const next = { ...s.completed };
          delete next[id];
          return { completed: next };
        }),
      toggle: (id) =>
        get().completed[id] ? get().uncomplete(id) : get().complete(id),
      recordQuiz: (id, r) =>
        set((s) => ({ quizzes: { ...s.quizzes, [id]: r } })),
      visit: (id) => set({ lastVisited: id }),
      resetAll: () =>
        set({ completed: {}, quizzes: {}, lastVisited: undefined }),
    }),
    {
      name: "bbc-progress-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({
        completed: s.completed,
        quizzes: s.quizzes,
        lastVisited: s.lastVisited,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

/* Convenience selector hooks (keep re-renders narrow). */
export const useHasHydrated = () => useProgress((s) => s.hasHydrated);
export const useIsComplete = (id: string) =>
  useProgress((s) => !!s.completed[id]);
