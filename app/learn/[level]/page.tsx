import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Sparkles } from "lucide-react";

import { curriculum, getLevel, lessonHref, lessonId } from "@/lib/curriculum";
import { ACCENTS } from "@/lib/accent";
import { LevelIcon } from "@/components/level-icon";
import { CompleteDot } from "@/components/learn/complete-dot";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return curriculum.map((l) => ({ level: l.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string }>;
}): Promise<Metadata> {
  const { level } = await params;
  const lvl = getLevel(level);
  return lvl ? { title: lvl.title, description: lvl.description } : {};
}

export default async function LevelPage({
  params,
}: {
  params: Promise<{ level: string }>;
}) {
  const { level } = await params;
  const lvl = getLevel(level);
  if (!lvl) notFound();
  const accent = ACCENTS[lvl.accent];

  return (
    <div>
      <header className="mb-8">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex size-12 items-center justify-center rounded-2xl",
              accent.chip
            )}
          >
            <LevelIcon name={lvl.icon} className="size-6" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Level {lvl.order}
            </p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              {lvl.title}
            </h1>
          </div>
        </div>
        <p className={cn("mt-3 text-lg font-medium", accent.text)}>
          {lvl.tagline}
        </p>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          {lvl.description}
        </p>
      </header>

      <ol className="space-y-3">
        {lvl.lessons.map((lesson, i) => {
          const id = lessonId(lvl.slug, lesson.slug);
          const href = lessonHref(lvl.slug, lesson.slug);
          const body = (
            <>
              <div className="flex items-center gap-3">
                {lesson.draft ? (
                  <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-muted-foreground/30 text-[0.65rem] font-medium text-muted-foreground">
                    {i + 1}
                  </span>
                ) : (
                  <CompleteDot id={id} />
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate font-semibold">{lesson.title}</h2>
                    {lesson.kind === "practice" && (
                      <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[0.65rem] font-medium text-primary">
                        Practice
                      </span>
                    )}
                    {lesson.draft && (
                      <span className="rounded-full bg-muted px-2 py-0.5 text-[0.65rem] font-medium text-muted-foreground">
                        Coming soon
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    {lesson.summary}
                  </p>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Sparkles className={cn("size-3", accent.text)} />
                    {lesson.analogy}
                    <span className="mx-1 text-muted-foreground/40">·</span>
                    <Clock className="size-3" />
                    {lesson.minutes} min
                  </p>
                </div>
              </div>
            </>
          );

          if (lesson.draft) {
            return (
              <li
                key={lesson.slug}
                className="rounded-2xl border border-dashed bg-card/50 p-4 opacity-70"
              >
                {body}
              </li>
            );
          }
          return (
            <li key={lesson.slug}>
              <Link
                href={href}
                className="block rounded-2xl border bg-card p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
              >
                {body}
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
