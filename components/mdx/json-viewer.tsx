"use client";

import * as React from "react";
import { ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

type JsonValue =
  | null
  | boolean
  | number
  | string
  | JsonValue[]
  | { [key: string]: JsonValue };

function Punct({ children }: { children: React.ReactNode }) {
  return <span className="text-muted-foreground">{children}</span>;
}

function Leaf({ value }: { value: null | boolean | number | string }) {
  if (value === null)
    return <span className="italic text-muted-foreground">null</span>;
  if (typeof value === "string")
    return (
      <span className="break-all text-emerald-600 dark:text-emerald-400">
        &quot;{value}&quot;
      </span>
    );
  if (typeof value === "number")
    return <span className="text-amber-600 dark:text-amber-400">{value}</span>;
  return (
    <span className="text-violet-600 dark:text-violet-400">
      {String(value)}
    </span>
  );
}

function Row({
  name,
  value,
  depth,
  isLast,
}: {
  name?: string;
  value: JsonValue;
  depth: number;
  isLast: boolean;
}) {
  const isArray = Array.isArray(value);
  const isObject = value !== null && typeof value === "object" && !isArray;
  const isContainer = isArray || isObject;
  const [open, setOpen] = React.useState(depth < 2);

  const keyLabel =
    name !== undefined ? (
      <>
        <span className="text-sky-700 dark:text-sky-300">&quot;{name}&quot;</span>
        <Punct>: </Punct>
      </>
    ) : null;

  if (!isContainer) {
    return (
      <div style={{ paddingLeft: depth * 14 }}>
        {keyLabel}
        <Leaf value={value as null | boolean | number | string} />
        {!isLast && <Punct>,</Punct>}
      </div>
    );
  }

  const entries = isArray
    ? (value as JsonValue[]).map((v, i) => [String(i), v] as const)
    : Object.entries(value as Record<string, JsonValue>);
  const openBrace = isArray ? "[" : "{";
  const closeBrace = isArray ? "]" : "}";

  return (
    <div>
      <div
        style={{ paddingLeft: depth * 14 }}
        className="flex cursor-pointer items-center gap-1 rounded hover:bg-muted/60"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((o) => !o);
        }}
      >
        <ChevronRight
          className={cn(
            "size-3 shrink-0 text-muted-foreground transition-transform",
            open && "rotate-90"
          )}
        />
        {keyLabel}
        <Punct>{openBrace}</Punct>
        {!open && (
          <span className="text-muted-foreground">
            {" "}
            {entries.length} {isArray ? "items" : "keys"} <Punct>{closeBrace}</Punct>
            {!isLast && <Punct>,</Punct>}
          </span>
        )}
      </div>
      {open && (
        <>
          {entries.map(([k, v], i) => (
            <Row
              key={k}
              name={isArray ? undefined : k}
              value={v}
              depth={depth + 1}
              isLast={i === entries.length - 1}
            />
          ))}
          <div style={{ paddingLeft: depth * 14 }}>
            <Punct>{closeBrace}</Punct>
            {!isLast && <Punct>,</Punct>}
          </div>
        </>
      )}
    </div>
  );
}

export function JsonViewer({
  data,
  className,
  title,
}: {
  data: JsonValue;
  className?: string;
  title?: string;
}) {
  return (
    <div
      className={cn(
        "not-prose overflow-hidden rounded-xl border bg-muted/30",
        className
      )}
    >
      {title && (
        <div className="border-b bg-muted/50 px-3 py-1.5 font-mono text-xs text-muted-foreground">
          {title}
        </div>
      )}
      <div className="overflow-x-auto p-3 font-mono text-[0.8rem] leading-relaxed">
        <Row value={data} depth={0} isLast />
      </div>
    </div>
  );
}
