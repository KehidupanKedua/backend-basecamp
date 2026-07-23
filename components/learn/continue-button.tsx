"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { readyLessons, getLesson } from "@/lib/curriculum";
import { useProgress, useHasHydrated } from "@/lib/progress";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/** CTA that resumes at the last-visited lesson, or starts at the beginning. */
export function ContinueButton({ className }: { className?: string }) {
  const lastVisited = useProgress((s) => s.lastVisited);
  const hydrated = useHasHydrated();

  const first = readyLessons[0];
  let href = first?.href ?? "/learn";
  let label = "Start learning";

  if (hydrated && lastVisited) {
    const [lvl, les] = lastVisited.split("/");
    const f = getLesson(lvl, les);
    if (f && !f.lesson.draft) {
      href = f.href;
      label = "Continue where you left off";
    }
  }

  return (
    <Link
      href={href}
      className={cn(buttonVariants({ size: "lg" }), "group", className)}
    >
      {label}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}
