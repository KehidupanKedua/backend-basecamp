"use client";

import { Check } from "lucide-react";

import { useProgress, useHasHydrated } from "@/lib/progress";
import { cn } from "@/lib/utils";

/** A small circle that fills in when a lesson is complete. */
export function CompleteDot({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  const done = useProgress((s) => !!s.completed[id]);
  const hydrated = useHasHydrated();
  const show = hydrated && done;
  return (
    <span
      className={cn(
        "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
        show
          ? "border-success bg-success text-success-foreground"
          : "border-muted-foreground/30",
        className
      )}
      aria-hidden
    >
      {show ? <Check className="size-3" /> : null}
    </span>
  );
}
