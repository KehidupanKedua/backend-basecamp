"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Send } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { JsonViewer } from "./json-viewer";

type Method = "GET" | "POST" | "PUT" | "DELETE";

interface Endpoint {
  method: Method;
  path: string;
  status: number;
  statusText?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  response: any;
}

const METHOD_COLORS: Record<Method, string> = {
  GET: "bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-500/30",
  POST: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-500/30",
  PUT: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-500/30",
  DELETE: "bg-rose-500/15 text-rose-600 dark:text-rose-300 border-rose-500/30",
};

function statusColor(status: number) {
  if (status < 300) return "text-emerald-600 dark:text-emerald-400";
  if (status < 400) return "text-sky-600 dark:text-sky-400";
  if (status < 500) return "text-amber-600 dark:text-amber-400";
  return "text-rose-600 dark:text-rose-400";
}

const DEFAULT_ENDPOINTS: Endpoint[] = [
  {
    method: "GET",
    path: "/api/coaches",
    status: 200,
    statusText: "OK",
    response: [
      { id: 1, name: "Maya", sport: "Tennis" },
      { id: 2, name: "Leo", sport: "Swimming" },
    ],
  },
  {
    method: "GET",
    path: "/api/coaches/1",
    status: 200,
    statusText: "OK",
    response: { id: 1, name: "Maya", sport: "Tennis", ratePerHour: 60 },
  },
  {
    method: "GET",
    path: "/api/coaches/99",
    status: 404,
    statusText: "Not Found",
    response: { error: "No coach with id 99" },
  },
  {
    method: "POST",
    path: "/api/bookings",
    status: 201,
    statusText: "Created",
    response: { id: 812, coachId: 1, time: "Tue 3:00pm", status: "confirmed" },
  },
  {
    method: "DELETE",
    path: "/api/bookings/812",
    status: 200,
    statusText: "OK",
    response: { deleted: true, id: 812 },
  },
];

export function ApiSimulator({
  endpoints = DEFAULT_ENDPOINTS,
}: {
  endpoints?: Endpoint[];
}) {
  const [selected, setSelected] = React.useState(0);
  const [phase, setPhase] = React.useState<"idle" | "sending" | "done">("idle");
  const ep = endpoints[selected];

  function send() {
    setPhase("sending");
    const t = setTimeout(() => setPhase("done"), 650);
    return () => clearTimeout(t);
  }
  function pick(i: number) {
    setSelected(i);
    setPhase("idle");
  }

  return (
    <div className="not-prose my-6 overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="border-b bg-muted/40 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        API request simulator
      </div>
      <div className="p-4">
        <p className="mb-2 text-xs text-muted-foreground">Pick a request to send:</p>
        <div className="flex flex-wrap gap-2">
          {endpoints.map((e, i) => (
            <button
              key={i}
              onClick={() => pick(i)}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors",
                selected === i
                  ? "border-primary bg-primary/5"
                  : "hover:bg-muted"
              )}
            >
              <span
                className={cn(
                  "rounded border px-1.5 py-0.5 text-[0.65rem] font-bold",
                  METHOD_COLORS[e.method]
                )}
              >
                {e.method}
              </span>
              <span>{e.path}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-lg border bg-muted/30 p-2 font-mono text-sm">
          <span
            className={cn(
              "rounded border px-1.5 py-0.5 text-xs font-bold",
              METHOD_COLORS[ep.method]
            )}
          >
            {ep.method}
          </span>
          <span className="flex-1 truncate">{ep.path}</span>
          <Button size="sm" onClick={send} disabled={phase === "sending"}>
            {phase === "sending" ? (
              <Loader2 className="size-3.5 animate-spin" />
            ) : (
              <Send className="size-3.5" />
            )}
            Send
          </Button>
        </div>

        <AnimatePresence mode="wait">
          {phase === "done" && (
            <motion.div
              key={selected}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-4"
            >
              <div className="mb-2 flex items-center gap-2 text-sm">
                <span className="text-muted-foreground">Response</span>
                <span
                  className={cn(
                    "font-mono font-semibold",
                    statusColor(ep.status)
                  )}
                >
                  {ep.status} {ep.statusText}
                </span>
              </div>
              <JsonViewer data={ep.response} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
