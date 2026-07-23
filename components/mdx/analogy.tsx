import * as React from "react";
import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Pairs a tech concept with its real-world twin — the course's signature
 * teaching device. Used liberally inside lessons.
 */
export function Analogy({
  real,
  tech,
  children,
  className,
}: {
  real: React.ReactNode;
  tech: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <figure
      className={cn(
        "not-prose my-6 overflow-hidden rounded-2xl border bg-card shadow-sm",
        className
      )}
    >
      <figcaption className="flex items-center gap-2 border-b bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <Sparkles className="size-3.5 text-primary" />
        Analogy
      </figcaption>
      <div className="grid gap-px bg-border sm:grid-cols-2">
        <div className="bg-card p-4">
          <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-muted-foreground">
            In real life
          </p>
          <p className="mt-1 font-medium leading-relaxed">{real}</p>
        </div>
        <div className="bg-card p-4">
          <p className="text-[0.7rem] font-semibold uppercase tracking-wide text-primary">
            In tech
          </p>
          <p className="mt-1 font-medium leading-relaxed">{tech}</p>
        </div>
      </div>
      {children ? (
        <div className="border-t px-4 py-3 text-sm leading-relaxed text-muted-foreground [&_strong]:text-foreground">
          {children}
        </div>
      ) : null}
    </figure>
  );
}
