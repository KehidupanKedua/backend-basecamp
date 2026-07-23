"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, Lock } from "lucide-react";

import { curriculum, lessonHref, lessonId } from "@/lib/curriculum";
import { useProgress, useHasHydrated } from "@/lib/progress";
import { ACCENTS } from "@/lib/accent";
import { LevelIcon } from "@/components/level-icon";
import { cn } from "@/lib/utils";

export function CurriculumNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const completed = useProgress((s) => s.completed);
  const hydrated = useHasHydrated();

  return (
    <nav className="space-y-6">
      {curriculum.map((level) => {
        const accent = ACCENTS[level.accent];
        return (
          <div key={level.slug}>
            <Link
              href={`/learn/${level.slug}`}
              onClick={onNavigate}
              className="mb-2 flex items-center gap-2 px-2 hover:opacity-80"
            >
              <span
                className={cn(
                  "flex size-6 items-center justify-center rounded-md",
                  accent.chip
                )}
              >
                <LevelIcon name={level.icon} className="size-3.5" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {level.order}. {level.title}
              </span>
            </Link>
            <ul className="space-y-0.5">
              {level.lessons.map((lesson) => {
                const href = lessonHref(level.slug, lesson.slug);
                const id = lessonId(level.slug, lesson.slug);
                const active = pathname === href;
                const done = hydrated && !!completed[id];

                if (lesson.draft) {
                  return (
                    <li key={lesson.slug}>
                      <span className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground/50">
                        <Lock className="size-3.5 shrink-0" />
                        <span className="flex-1 truncate">{lesson.title}</span>
                        <span className="text-[0.6rem] font-medium uppercase tracking-wide">
                          Soon
                        </span>
                      </span>
                    </li>
                  );
                }

                return (
                  <li key={lesson.slug}>
                    <Link
                      href={href}
                      onClick={onNavigate}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "group flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors",
                        active
                          ? "bg-primary/10 font-medium text-primary"
                          : "text-foreground/80 hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                          done
                            ? "border-success bg-success text-success-foreground"
                            : "border-muted-foreground/30 group-hover:border-muted-foreground/60"
                        )}
                      >
                        {done ? <Check className="size-3" /> : null}
                      </span>
                      <span className="flex-1 truncate">{lesson.title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
