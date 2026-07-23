"use client";

import * as React from "react";
import { Search } from "lucide-react";

import { glossary } from "@/lib/glossary";
import { ACCENTS } from "@/lib/accent";
import type { Accent } from "@/lib/curriculum";
import { cn } from "@/lib/utils";

export function GlossaryList() {
  const [q, setQ] = React.useState("");
  const query = q.trim().toLowerCase();

  const groups = glossary
    .map((g) => ({
      ...g,
      terms: g.terms.filter(
        (t) =>
          !query ||
          t.term.toLowerCase().includes(query) ||
          t.def.toLowerCase().includes(query)
      ),
    }))
    .filter((g) => g.terms.length > 0);

  const total = groups.reduce((n, g) => n + g.terms.length, 0);

  return (
    <div>
      <div className="sticky top-16 z-10 -mx-1 mb-8 bg-background/85 px-1 py-2 backdrop-blur">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search terms…"
            className="w-full rounded-xl border bg-card py-2.5 pl-9 pr-3 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring/50"
            aria-label="Search glossary terms"
          />
        </div>
      </div>

      {total === 0 ? (
        <p className="text-sm text-muted-foreground">
          No terms match &ldquo;{q}&rdquo;.
        </p>
      ) : (
        <div className="space-y-8">
          {groups.map((g) => {
            const accent = ACCENTS[g.accent as Accent] ?? ACCENTS.indigo;
            return (
              <section key={g.title}>
                <h2
                  className={cn(
                    "mb-3 text-sm font-semibold uppercase tracking-wide",
                    accent.text
                  )}
                >
                  {g.title}
                </h2>
                <dl className="space-y-2.5">
                  {g.terms.map((t) => (
                    <div
                      key={t.term}
                      className="rounded-xl border bg-card p-4 shadow-sm"
                    >
                      <dt className="font-semibold">{t.term}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {t.def}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
