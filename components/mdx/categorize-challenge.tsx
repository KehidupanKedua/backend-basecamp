"use client";

import * as React from "react";
import { Check, RotateCcw, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";

interface Item {
  text: string;
  bucket: string;
}

/** Sort each item into the bucket it belongs to, then check. */
export function CategorizeChallenge({
  id,
  prompt,
  buckets,
  items,
}: {
  id: string;
  prompt: string;
  buckets: string[];
  items: Item[];
}) {
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const [assign, setAssign] = React.useState<Record<number, string>>({});
  const [checked, setChecked] = React.useState(false);

  const allAssigned = items.every((_, i) => assign[i] !== undefined);
  const score = items.filter((it, i) => assign[i] === it.bucket).length;

  function pick(i: number, b: string) {
    if (checked) return;
    setAssign((a) => ({ ...a, [i]: b }));
  }
  function check() {
    setChecked(true);
    recordQuiz(id, { correct: score, total: items.length, at: Date.now() });
  }
  function reset() {
    setAssign({});
    setChecked(false);
  }

  return (
    <div className="not-prose my-6 rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Sort it out
      </div>
      <p className="mb-4 font-medium leading-relaxed">{prompt}</p>

      <ul className="space-y-2">
        {items.map((it, i) => {
          const chosen = assign[i];
          const ok = checked && chosen === it.bucket;
          const bad = checked && chosen !== it.bucket;
          return (
            <li
              key={i}
              className={cn(
                "rounded-xl border p-3",
                ok && "border-success/60 bg-success/10",
                bad && "border-destructive/60 bg-destructive/10"
              )}
            >
              <div className="flex items-center gap-2">
                <span className="flex-1 text-sm font-medium">{it.text}</span>
                {checked &&
                  (ok ? (
                    <Check className="size-4 shrink-0 text-success" />
                  ) : (
                    <X className="size-4 shrink-0 text-destructive" />
                  ))}
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {buckets.map((b) => (
                  <button
                    key={b}
                    disabled={checked}
                    onClick={() => pick(i, b)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors",
                      chosen === b
                        ? "border-primary bg-primary/10 text-primary"
                        : "hover:bg-muted",
                      checked && "cursor-default"
                    )}
                  >
                    {b}
                  </button>
                ))}
              </div>
              {bad && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Belongs in{" "}
                  <span className="font-medium text-foreground">{it.bucket}</span>
                  .
                </p>
              )}
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!checked && (
          <Button size="sm" onClick={check} disabled={!allAssigned}>
            Check answers
          </Button>
        )}
        {checked && (
          <>
            <span
              className={cn(
                "text-sm font-semibold",
                score === items.length ? "text-success" : "text-foreground"
              )}
            >
              {score} / {items.length} correct
            </span>
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw className="size-3.5" />
              Try again
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
