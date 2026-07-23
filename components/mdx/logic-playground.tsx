"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

type Values = Record<string, number | boolean>;

interface InputSpec {
  key: string;
  label: string;
  kind: "number" | "boolean";
  def: number | boolean;
  min?: number;
  max?: number;
}

interface Demo {
  inputs: InputSpec[];
  lines: string[];
  compute: (v: Values) => { output: string; active: number[]; note: string };
}

const DEMOS: Record<string, Demo> = {
  canBook: {
    inputs: [
      { key: "slotsLeft", label: "slotsLeft", kind: "number", def: 3, min: 0, max: 5 },
      { key: "isMember", label: "isMember", kind: "boolean", def: false },
    ],
    lines: [
      "function canBook(slotsLeft, isMember) {",
      "  if (slotsLeft <= 0) {",
      "    return 'Sorry — fully booked'",
      "  }",
      "  if (!isMember && slotsLeft === 1) {",
      "    return 'Last spot is members only'",
      "  }",
      "  return 'Booking confirmed!'",
      "}",
    ],
    compute: (v) => {
      const slots = v.slotsLeft as number;
      const member = v.isMember as boolean;
      if (slots <= 0)
        return {
          output: "Sorry — fully booked",
          active: [1, 2],
          note: "slotsLeft is 0, so the first if is true and we return right away.",
        };
      if (!member && slots === 1)
        return {
          output: "Last spot is members only",
          active: [4, 5],
          note: "Not a member and only 1 slot left → the second if runs.",
        };
      return {
        output: "Booking confirmed!",
        active: [7],
        note: "Neither guard matched, so we fall through to the last line.",
      };
    },
  },
};

export function LogicPlayground({
  demo = "canBook",
}: {
  demo?: keyof typeof DEMOS;
}) {
  const d = DEMOS[demo] ?? DEMOS.canBook;
  const [values, setValues] = React.useState<Values>(() =>
    Object.fromEntries(d.inputs.map((i) => [i.key, i.def]))
  );
  const result = d.compute(values);

  function setVal(k: string, val: number | boolean) {
    setValues((v) => ({ ...v, [k]: val }));
  }

  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="border-b bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Logic playground
      </div>

      {/* Inputs */}
      <div className="flex flex-wrap gap-4 border-b p-4">
        {d.inputs.map((i) => (
          <div key={i.key} className="flex items-center gap-2">
            <span className="font-mono text-sm text-muted-foreground">
              {i.label}
            </span>
            {i.kind === "number" ? (
              <div className="flex items-center gap-1">
                <button
                  onClick={() =>
                    setVal(
                      i.key,
                      Math.max(i.min ?? 0, (values[i.key] as number) - 1)
                    )
                  }
                  className="flex size-7 items-center justify-center rounded-md border hover:bg-muted"
                  aria-label={`decrease ${i.label}`}
                >
                  <Minus className="size-3.5" />
                </button>
                <span className="w-6 text-center font-mono text-sm font-semibold">
                  {values[i.key] as number}
                </span>
                <button
                  onClick={() =>
                    setVal(
                      i.key,
                      Math.min(i.max ?? 99, (values[i.key] as number) + 1)
                    )
                  }
                  className="flex size-7 items-center justify-center rounded-md border hover:bg-muted"
                  aria-label={`increase ${i.label}`}
                >
                  <Plus className="size-3.5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setVal(i.key, !(values[i.key] as boolean))}
                className={cn(
                  "rounded-md border px-2.5 py-1 font-mono text-xs font-semibold transition-colors",
                  values[i.key]
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300"
                    : "border-border bg-muted text-muted-foreground"
                )}
              >
                {String(values[i.key])}
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Code with active line highlight */}
      <pre className="overflow-x-auto p-4 font-mono text-[0.8rem] leading-relaxed">
        {d.lines.map((line, i) => (
          <div
            key={i}
            className={cn(
              "-mx-2 rounded px-2 transition-colors",
              result.active.includes(i)
                ? "bg-primary/10 text-foreground"
                : "text-muted-foreground"
            )}
          >
            {line || " "}
          </div>
        ))}
      </pre>

      {/* Output */}
      <div className="border-t bg-muted/30 p-4">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">returns</span>
          <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono font-semibold text-primary">
            {result.output}
          </span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">{result.note}</p>
      </div>
    </div>
  );
}
