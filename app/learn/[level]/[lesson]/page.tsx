import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";

import {
  allLessonParams,
  getAdjacent,
  getLesson,
} from "@/lib/curriculum";
import { getLessonSource } from "@/lib/content";
import { mdxComponents } from "@/components/mdx/mdx-components";
import { LessonFooter } from "@/components/layout/lesson-footer";
import { ACCENTS } from "@/lib/accent";
import { LevelIcon } from "@/components/level-icon";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return allLessonParams();
}

export const dynamicParams = false;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ level: string; lesson: string }>;
}): Promise<Metadata> {
  const { level, lesson } = await params;
  const f = getLesson(level, lesson);
  if (!f) return {};
  return { title: f.lesson.title, description: f.lesson.summary };
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ level: string; lesson: string }>;
}) {
  const { level, lesson } = await params;
  const f = getLesson(level, lesson);
  if (!f || f.lesson.draft) notFound();

  const source = await getLessonSource(f.id);
  if (source == null) notFound();

  const { prev, next } = getAdjacent(level, lesson);
  const accent = ACCENTS[f.level.accent];
  const isPractice = f.lesson.kind === "practice";

  return (
    <article className="mx-auto max-w-2xl">
      <div className="not-prose mb-8">
        <Link
          href={`/learn/${f.level.slug}`}
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <span
            className={cn(
              "flex size-5 items-center justify-center rounded-md",
              accent.chip
            )}
          >
            <LevelIcon name={f.level.icon} className="size-3" />
          </span>
          {f.level.title}
        </Link>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">
          {f.lesson.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" />
            {f.lesson.minutes} min read
          </span>
          {isPractice && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              Practice
            </span>
          )}
        </div>
      </div>

      <div
        className={cn(
          "prose prose-neutral max-w-none dark:prose-invert",
          "prose-headings:scroll-mt-24 prose-headings:font-semibold",
          "prose-h2:mt-10 prose-h2:text-2xl prose-h3:text-lg",
          "prose-a:font-medium prose-a:text-primary hover:prose-a:underline",
          "prose-strong:text-foreground prose-li:marker:text-muted-foreground",
          "prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-medium prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none",
          "prose-pre:border prose-pre:bg-muted/50 prose-pre:text-foreground"
        )}
      >
        <MDXRemote
          source={source}
          components={mdxComponents}
          options={{
            mdxOptions: { remarkPlugins: [remarkGfm] },
            blockJS: false,
          }}
        />
      </div>

      <LessonFooter id={f.id} prev={prev} next={next} />
    </article>
  );
}
