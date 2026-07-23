"use client";

import * as React from "react";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

import type { FlatLesson } from "@/lib/curriculum";
import { useProgress, useHasHydrated } from "@/lib/progress";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function FooterLink({ dir, f }: { dir: "prev" | "next"; f: FlatLesson }) {
  const isNext = dir === "next";
  return (
    <Link
      href={f.href}
      className={cn(
        "group flex items-center gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-primary/5",
        isNext && "text-right"
      )}
    >
      {!isNext && (
        <ChevronLeft className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-0.5" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-muted-foreground">
          {isNext ? "Next" : "Previous"}
        </span>
        <span className="block truncate font-medium">{f.lesson.title}</span>
      </span>
      {isNext && (
        <ChevronRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      )}
    </Link>
  );
}

export function LessonFooter({
  id,
  prev,
  next,
}: {
  id: string;
  prev?: FlatLesson;
  next?: FlatLesson;
}) {
  const done = useProgress((s) => !!s.completed[id]);
  const toggle = useProgress((s) => s.toggle);
  const visit = useProgress((s) => s.visit);
  const hydrated = useHasHydrated();

  React.useEffect(() => {
    visit(id);
  }, [id, visit]);

  return (
    <div className="not-prose mt-12 space-y-6 border-t pt-8">
      <div className="flex justify-center">
        <Button
          variant={hydrated && done ? "secondary" : "default"}
          size="lg"
          onClick={() => toggle(id)}
        >
          <Check className="size-4" />
          {hydrated && done ? "Completed — nice work" : "Mark as complete"}
        </Button>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {prev ? <FooterLink dir="prev" f={prev} /> : <div />}
        {next ? <FooterLink dir="next" f={next} /> : <div />}
      </div>
    </div>
  );
}
