import Link from "next/link";
import { ChevronRight } from "lucide-react";

import type { Level } from "@/lib/curriculum";
import { lessonId } from "@/lib/curriculum";
import { ACCENTS } from "@/lib/accent";
import { LevelIcon } from "@/components/level-icon";
import { LevelProgress } from "./level-progress";
import { cn } from "@/lib/utils";

export function LevelCard({ level }: { level: Level }) {
  const accent = ACCENTS[level.accent];
  const readyIds = level.lessons
    .filter((l) => !l.draft)
    .map((l) => lessonId(level.slug, l.slug));
  const total = level.lessons.length;
  const ready = readyIds.length;

  return (
    <Link
      href={`/learn/${level.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md",
        accent.border
      )}
    >
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent opacity-70",
          accent.gradient
        )}
      />
      <div className="relative flex items-start gap-3">
        <span
          className={cn(
            "flex size-11 items-center justify-center rounded-xl",
            accent.chip
          )}
        >
          <LevelIcon name={level.icon} className="size-5" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Level {level.order}
          </p>
          <h3 className="mt-0.5 text-lg font-semibold leading-tight">
            {level.title}
          </h3>
          <p className={cn("text-sm font-medium", accent.text)}>
            {level.tagline}
          </p>
        </div>
      </div>

      <p className="relative mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
        {level.description}
      </p>

      <div className="relative mt-4">
        {ready > 0 ? (
          <LevelProgress ids={readyIds} fill={accent.fill} />
        ) : (
          <p className="text-xs text-muted-foreground">Lessons coming soon</p>
        )}
      </div>

      <div className="relative mt-4 flex items-center justify-between border-t pt-3 text-sm">
        <span className="text-muted-foreground">
          {ready} of {total} ready
        </span>
        <span
          className={cn(
            "inline-flex items-center gap-1 font-medium",
            accent.text
          )}
        >
          Explore
          <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
