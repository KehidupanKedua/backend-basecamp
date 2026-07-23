"use client";

import { RotateCcw } from "lucide-react";

import { readyLessons } from "@/lib/curriculum";
import { useProgress, useHasHydrated } from "@/lib/progress";
import { Button } from "@/components/ui/button";

export function CourseProgress() {
  const completed = useProgress((s) => s.completed);
  const resetAll = useProgress((s) => s.resetAll);
  const hydrated = useHasHydrated();

  const total = readyLessons.length;
  const done = hydrated
    ? readyLessons.filter((f) => completed[f.id]).length
    : 0;
  const pct = total ? Math.round((done / total) * 100) : 0;

  // Nothing to show until the user has made progress.
  if (!hydrated || done === 0) return null;

  return (
    <div className="mb-8 flex items-center gap-4 rounded-2xl border bg-card p-4 shadow-sm">
      <div className="relative flex size-14 shrink-0 items-center justify-center">
        <svg className="size-14 -rotate-90" viewBox="0 0 36 36" aria-hidden>
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="var(--muted)"
            strokeWidth="3"
          />
          <circle
            cx="18"
            cy="18"
            r="16"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={`${pct} 100`}
          />
        </svg>
        <span className="absolute text-xs font-bold">{pct}%</span>
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-semibold">Your progress</p>
        <p className="text-sm text-muted-foreground">
          {done} of {total} lessons complete
          {done === total ? " — summit reached! 🏔️" : ""}
        </p>
      </div>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => {
          if (
            window.confirm(
              "Reset all your progress? This clears completed lessons and quiz scores in this browser."
            )
          ) {
            resetAll();
          }
        }}
      >
        <RotateCcw className="size-3.5" />
        Reset
      </Button>
    </div>
  );
}
