"use client";

import * as React from "react";
import { Check, RotateCcw, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";

interface Slot {
  role: string;
  /** The label of the correct piece. */
  correct: string;
}

const DEFAULT_PIECES = [
  "Client (browser)",
  "API server",
  "Database",
  "Auth service",
  "Cache",
  "Payment API",
];

const DEFAULT_SLOTS: Slot[] = [
  { role: "The part the user sees and clicks", correct: "Client (browser)" },
  {
    role: "Receives requests and runs the business logic",
    correct: "API server",
  },
  { role: "Stores data so it survives between visits", correct: "Database" },
  { role: "Checks who the user is when they log in", correct: "Auth service" },
  {
    role: "Keeps popular results ready so repeat requests are fast",
    correct: "Cache",
  },
  {
    role: "An outside service that charges the customer's card",
    correct: "Payment API",
  },
];

export function BlueprintBuilder({
  id = "blueprint",
  pieces = DEFAULT_PIECES,
  slots = DEFAULT_SLOTS,
}: {
  id?: string;
  pieces?: string[];
  slots?: Slot[];
}) {
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [placed, setPlaced] = React.useState<Record<number, string>>({});
  const [checked, setChecked] = React.useState(false);

  const usedPieces = new Set(Object.values(placed));
  const pool = pieces.filter((p) => !usedPieces.has(p));
  const allFilled = slots.every((_, i) => placed[i] !== undefined);
  const score = slots.filter((s, i) => placed[i] === s.correct).length;

  function placeInSlot(slotIndex: number) {
    if (checked) return;
    setPlaced((prev) => {
      const next = { ...prev };
      // Clicking a filled slot clears it (returns piece to pool).
      if (next[slotIndex] !== undefined && selected === null) {
        delete next[slotIndex];
        return next;
      }
      if (selected) {
        // Remove the selected piece from any other slot first.
        for (const k of Object.keys(next)) {
          if (next[Number(k)] === selected) delete next[Number(k)];
        }
        next[slotIndex] = selected;
      }
      return next;
    });
    setSelected(null);
  }

  function check() {
    setChecked(true);
    recordQuiz(id, { correct: score, total: slots.length, at: Date.now() });
  }
  function reset() {
    setPlaced({});
    setSelected(null);
    setChecked(false);
  }

  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="border-b bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Build the blueprint
      </div>

      <div className="p-4">
        {/* Component pool */}
        <p className="mb-2 text-xs text-muted-foreground">
          {checked
            ? "Your architecture:"
            : "Tap a component, then tap the slot it belongs in."}
        </p>
        {!checked && (
          <div className="mb-4 flex flex-wrap gap-2">
            {pool.length === 0 && (
              <span className="text-sm text-muted-foreground">
                All components placed — check your work below.
              </span>
            )}
            {pool.map((p) => (
              <button
                key={p}
                onClick={() => setSelected((s) => (s === p ? null : p))}
                className={cn(
                  "rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors",
                  selected === p
                    ? "border-primary bg-primary text-primary-foreground"
                    : "hover:border-primary/50 hover:bg-primary/5"
                )}
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Slots (the architecture) */}
        <ol className="space-y-2">
          {slots.map((slot, i) => {
            const piece = placed[i];
            const ok = checked && piece === slot.correct;
            const bad = checked && piece !== slot.correct;
            return (
              <li key={i}>
                <button
                  onClick={() => placeInSlot(i)}
                  disabled={checked}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-colors",
                    !checked && "hover:border-primary/50",
                    !checked && selected && "border-dashed",
                    ok && "border-success/60 bg-success/10",
                    bad && "border-destructive/60 bg-destructive/10"
                  )}
                >
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted-foreground">
                      {slot.role}
                    </span>
                    <span
                      className={cn(
                        "block font-medium",
                        !piece && "text-muted-foreground/50"
                      )}
                    >
                      {piece ?? "— empty —"}
                    </span>
                    {bad && (
                      <span className="mt-0.5 block text-xs text-muted-foreground">
                        Should be:{" "}
                        <span className="font-medium text-foreground">
                          {slot.correct}
                        </span>
                      </span>
                    )}
                  </span>
                  {checked &&
                    (ok ? (
                      <Check className="size-4 shrink-0 text-success" />
                    ) : (
                      <X className="size-4 shrink-0 text-destructive" />
                    ))}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!checked && (
            <Button size="sm" onClick={check} disabled={!allFilled}>
              Check the blueprint
            </Button>
          )}
          {checked && (
            <>
              <span
                className={cn(
                  "text-sm font-semibold",
                  score === slots.length ? "text-success" : "text-foreground"
                )}
              >
                {score === slots.length
                  ? "Blueprint complete — you built the whole system!"
                  : `${score} / ${slots.length} in the right place`}
              </span>
              <Button variant="ghost" size="sm" onClick={reset}>
                <RotateCcw className="size-3.5" />
                Try again
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
