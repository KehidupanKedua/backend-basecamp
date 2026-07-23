"use client";

import * as React from "react";
import { Check, RotateCcw, Undo2, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

/**
 * A "put the steps in the right order" challenge. Steps are given in their
 * correct order; the pool is scrambled deterministically (stable across SSR).
 */
export function OrderingChallenge({
  id,
  prompt,
  steps,
}: {
  id: string;
  prompt: string;
  steps: string[];
}) {
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const pool = React.useMemo(
    () =>
      steps
        .map((s, i) => ({ s, i }))
        .sort((a, b) => hash(a.s) - hash(b.s)),
    [steps]
  );
  const [placed, setPlaced] = React.useState<number[]>([]);
  const [checked, setChecked] = React.useState(false);

  const remaining = pool.filter((p) => !placed.includes(p.i));
  const correct =
    placed.length === steps.length && placed.every((orig, pos) => orig === pos);

  function place(i: number) {
    if (checked) return;
    setPlaced((p) => [...p, i]);
  }
  function undo() {
    if (checked) return;
    setPlaced((p) => p.slice(0, -1));
  }
  function check() {
    setChecked(true);
    recordQuiz(id, { correct: correct ? 1 : 0, total: 1, at: Date.now() });
  }
  function reset() {
    setPlaced([]);
    setChecked(false);
  }

  return (
    <div className="not-prose my-6 rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Put it in order
      </div>
      <p className="mb-4 font-medium leading-relaxed">{prompt}</p>

      <ol className="space-y-2">
        {placed.map((orig, pos) => {
          const ok = checked && orig === pos;
          const bad = checked && orig !== pos;
          return (
            <li
              key={pos}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-4 py-2.5 text-sm",
                !checked && "bg-muted/40",
                ok && "border-success/60 bg-success/10",
                bad && "border-destructive/60 bg-destructive/10"
              )}
            >
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                {pos + 1}
              </span>
              <span className="flex-1">{steps[orig]}</span>
              {checked &&
                (ok ? (
                  <Check className="size-4 shrink-0 text-success" />
                ) : (
                  <X className="size-4 shrink-0 text-destructive" />
                ))}
            </li>
          );
        })}
        {placed.length === 0 && (
          <li className="rounded-xl border border-dashed px-4 py-3 text-sm text-muted-foreground">
            Click the steps below in the order they happen…
          </li>
        )}
      </ol>

      {!checked && remaining.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {remaining.map((p) => (
            <button
              key={p.i}
              onClick={() => place(p.i)}
              className="rounded-lg border px-3 py-2 text-left text-sm transition-colors hover:border-primary/50 hover:bg-primary/5"
            >
              {p.s}
            </button>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {!checked && placed.length > 0 && (
          <Button variant="ghost" size="sm" onClick={undo}>
            <Undo2 className="size-3.5" />
            Undo
          </Button>
        )}
        {!checked && placed.length === steps.length && (
          <Button size="sm" onClick={check}>
            Check order
          </Button>
        )}
        {checked && (
          <>
            <span
              className={cn(
                "text-sm font-semibold",
                correct ? "text-success" : "text-destructive"
              )}
            >
              {correct ? "Perfect order!" : "Not quite — reset and try again."}
            </span>
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw className="size-3.5" />
              Reset
            </Button>
          </>
        )}
      </div>
    </div>
  );
}
