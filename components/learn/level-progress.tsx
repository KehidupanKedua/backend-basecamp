"use client";

import { useProgress, useHasHydrated } from "@/lib/progress";
import { cn } from "@/lib/utils";

/** A slim progress bar for a level, driven by localStorage progress. */
export function LevelProgress({
  ids,
  fill = "bg-primary",
  className,
}: {
  ids: string[];
  fill?: string;
  className?: string;
}) {
  const completed = useProgress((s) => s.completed);
  const hydrated = useHasHydrated();
  const done = hydrated ? ids.filter((id) => completed[id]).length : 0;
  const pct = ids.length ? Math.round((done / ids.length) * 100) : 0;

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
        <div
          className={cn("h-full rounded-full transition-all duration-500", fill)}
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {done} / {ids.length} lessons
      </p>
    </div>
  );
}
