import Link from "next/link";
import { Boxes, MessageSquareQuote, MousePointerClick, Sparkles } from "lucide-react";

import { curriculum, totalLessons } from "@/lib/curriculum";
import { LevelCard } from "@/components/learn/level-card";
import { ContinueButton } from "@/components/learn/continue-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FEATURES = [
  {
    icon: MessageSquareQuote,
    title: "Analogy-first",
    body: "Every concept is anchored to something you already know — a restaurant kitchen, the postal system, a coat-check ticket — before any jargon shows up.",
  },
  {
    icon: MousePointerClick,
    title: "Interactive & visual",
    body: "Simulators, animated diagrams, and instant-feedback quizzes. You learn by poking at things, not just reading about them.",
  },
  {
    icon: Boxes,
    title: "Built for literacy",
    body: "The goal isn't to turn you into an engineer — it's to make you fluent enough to scope work, read code, and talk shop with confidence.",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/10 via-background to-background" />
        <div className="pointer-events-none absolute -top-32 left-1/2 -z-10 size-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-3xl" />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 sm:py-28">
          <span className="inline-flex items-center gap-1.5 rounded-full border bg-card px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm">
            <Sparkles className="size-3.5 text-primary" />
            For frontend &amp; no-code builders
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            Understand the <span className="text-primary">backend</span>, from
            the ground up.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-pretty text-lg text-muted-foreground">
            An interactive, analogy-first course that takes you from total
            beginner to confident backend literacy — no coding background
            required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ContinueButton />
            <Link
              href="/learn"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
            >
              See the curriculum
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            {`7 levels · ${totalLessons} lessons · analogies, quizzes & hands-on practice`}
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="rounded-2xl border bg-card p-6 shadow-sm"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {f.body}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Curriculum preview */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              The climb
            </h2>
            <p className="mt-2 max-w-xl text-muted-foreground">
              Seven levels, each building on the last — from your first mental
              model to reading a real system&rsquo;s blueprint.
            </p>
          </div>
          <Link
            href="/learn"
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "hidden shrink-0 sm:inline-flex"
            )}
          >
            All levels →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {curriculum.map((level) => (
            <LevelCard key={level.slug} level={level} />
          ))}
        </div>
      </section>
    </div>
  );
}
