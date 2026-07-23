"use client";

import * as React from "react";
import { KeyRound, Link2 } from "lucide-react";

import { cn } from "@/lib/utils";

interface Field {
  name: string;
  type?: string;
  pk?: boolean;
  /** "tableName.fieldName" this field points to. */
  fk?: string;
}
interface Table {
  name: string;
  fields: Field[];
}

const DEFAULT_TABLES: Table[] = [
  {
    name: "coaches",
    fields: [
      { name: "id", type: "number", pk: true },
      { name: "name", type: "text" },
      { name: "sport", type: "text" },
    ],
  },
  {
    name: "bookings",
    fields: [
      { name: "id", type: "number", pk: true },
      { name: "coachId", type: "number", fk: "coaches.id" },
      { name: "clientName", type: "text" },
      { name: "time", type: "text" },
    ],
  },
];

export function RelationshipExplorer({
  tables = DEFAULT_TABLES,
}: {
  tables?: Table[];
}) {
  const [active, setActive] = React.useState<{ from: string; to: string } | null>(
    null
  );

  const idOf = (t: string, f: string) => `${t}.${f}`;
  const lit = (id: string) => active && (active.from === id || active.to === id);

  return (
    <div className="not-prose my-6 rounded-2xl border bg-card p-5 shadow-sm">
      <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Explore the tables
      </p>
      <p className="mb-4 text-sm text-muted-foreground">
        Click a{" "}
        <span className="inline-flex items-center gap-1 font-medium text-primary">
          <Link2 className="size-3" />
          linked
        </span>{" "}
        field to see what it points to.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {tables.map((t) => (
          <div key={t.name} className="overflow-hidden rounded-xl border">
            <div className="border-b bg-muted/50 px-3 py-1.5 font-mono text-sm font-semibold">
              {t.name}
            </div>
            <ul className="divide-y">
              {t.fields.map((f) => {
                const id = idOf(t.name, f.name);
                const hl = lit(id);
                const clickable = !!f.fk;
                return (
                  <li key={f.name}>
                    <button
                      disabled={!clickable}
                      onClick={() => f.fk && setActive({ from: id, to: f.fk })}
                      className={cn(
                        "flex w-full items-center gap-2 px-3 py-2 text-left font-mono text-sm transition-colors",
                        clickable ? "cursor-pointer hover:bg-primary/5" : "cursor-default",
                        hl && "bg-primary/10"
                      )}
                    >
                      {f.pk && (
                        <KeyRound className="size-3.5 shrink-0 text-amber-500" />
                      )}
                      {f.fk && (
                        <Link2 className="size-3.5 shrink-0 text-primary" />
                      )}
                      <span className={cn(hl && "font-semibold text-primary")}>
                        {f.name}
                      </span>
                      <span className="ml-auto text-xs text-muted-foreground">
                        {f.type}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-4 min-h-[2.75rem] rounded-xl border bg-muted/40 p-3 text-sm text-muted-foreground">
        {active ? (
          <span>
            <span className="font-mono font-medium text-foreground">
              {active.from}
            </span>{" "}
            points to{" "}
            <span className="font-mono font-medium text-foreground">
              {active.to}
            </span>{" "}
            — that link is called a <strong>foreign key</strong>, and it&rsquo;s
            how the two tables connect.
          </span>
        ) : (
          <span className="inline-flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <KeyRound className="size-3.5 text-amber-500" /> primary key (unique
              id)
            </span>
            <span className="inline-flex items-center gap-1">
              <Link2 className="size-3.5 text-primary" /> foreign key (a link to
              another table)
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
