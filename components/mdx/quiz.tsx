"use client";

import * as React from "react";
import { Check, RotateCcw, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { useProgress } from "@/lib/progress";
import { Button } from "@/components/ui/button";

export interface QuizOption {
  text: React.ReactNode;
  correct?: boolean;
}

export interface QuizProps {
  /** Unique id, e.g. "foundations/frontend-vs-backend#q1". */
  id: string;
  question: React.ReactNode;
  options: QuizOption[];
  /** Allow selecting more than one answer (needs a Check button). */
  multiple?: boolean;
  explanation?: React.ReactNode;
}

export function Quiz({
  id,
  question,
  options,
  multiple = false,
  explanation,
}: QuizProps) {
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const [selected, setSelected] = React.useState<number[]>([]);
  const [submitted, setSubmitted] = React.useState(false);

  const correctIdx = React.useMemo(
    () =>
      options
        .map((o, i) => (o.correct ? i : -1))
        .filter((i): i is number => i >= 0),
    [options]
  );

  const isCorrect =
    submitted &&
    selected.length === correctIdx.length &&
    correctIdx.every((i) => selected.includes(i));

  function finish(sel: number[]) {
    setSubmitted(true);
    const ok =
      sel.length === correctIdx.length &&
      correctIdx.every((i) => sel.includes(i));
    recordQuiz(id, { correct: ok ? 1 : 0, total: 1, at: Date.now() });
  }

  function choose(i: number) {
    if (submitted) return;
    if (multiple) {
      setSelected((s) =>
        s.includes(i) ? s.filter((x) => x !== i) : [...s, i]
      );
    } else {
      setSelected([i]);
      finish([i]);
    }
  }

  function reset() {
    setSelected([]);
    setSubmitted(false);
  }

  return (
    <div className="not-prose my-6 rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-primary">
          ?
        </span>
        Quick check
      </div>
      <p className="mb-4 font-medium leading-relaxed">{question}</p>

      <div className="space-y-2">
        {options.map((opt, i) => {
          const chosen = selected.includes(i);
          const showCorrect = submitted && opt.correct;
          const showWrong = submitted && chosen && !opt.correct;
          return (
            <button
              key={i}
              type="button"
              disabled={submitted}
              onClick={() => choose(i)}
              aria-pressed={chosen}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors disabled:cursor-default",
                !submitted && "hover:border-primary/50 hover:bg-primary/5",
                chosen && !submitted && "border-primary bg-primary/5",
                showCorrect && "border-success/60 bg-success/10",
                showWrong && "border-destructive/60 bg-destructive/10",
                submitted && !showCorrect && !showWrong && "opacity-60"
              )}
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full border text-xs transition-colors",
                  showCorrect &&
                    "border-success bg-success text-success-foreground",
                  showWrong &&
                    "border-destructive bg-destructive text-destructive-foreground",
                  !submitted && chosen && "border-primary bg-primary/10"
                )}
              >
                {showCorrect ? (
                  <Check className="size-3.5" />
                ) : showWrong ? (
                  <X className="size-3.5" />
                ) : multiple && chosen ? (
                  <Check className="size-3.5 text-primary" />
                ) : null}
              </span>
              <span className="flex-1">{opt.text}</span>
            </button>
          );
        })}
      </div>

      {multiple && !submitted && (
        <div className="mt-4">
          <Button
            size="sm"
            disabled={selected.length === 0}
            onClick={() => finish(selected)}
          >
            Check answer
          </Button>
        </div>
      )}

      {submitted && (
        <div
          className={cn(
            "mt-4 rounded-xl border p-4 text-sm",
            isCorrect
              ? "border-success/40 bg-success/5"
              : "border-destructive/40 bg-destructive/5"
          )}
        >
          <p
            className={cn(
              "font-semibold",
              isCorrect ? "text-success" : "text-destructive"
            )}
          >
            {isCorrect ? "Correct!" : "Not quite —"}
          </p>
          {explanation && (
            <div className="mt-1 leading-relaxed text-muted-foreground [&_strong]:text-foreground">
              {explanation}
            </div>
          )}
          <button
            type="button"
            onClick={reset}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="size-3.5" /> Try again
          </button>
        </div>
      )}
    </div>
  );
}
