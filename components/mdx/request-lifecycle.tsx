"use client";

import * as React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, RotateCcw } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Stage {
  label: string;
  detail: string;
}

const DEFAULT_STAGES: Stage[] = [
  {
    label: "Your browser",
    detail:
      "You type a URL and press Enter. The browser needs to find the right server to talk to.",
  },
  {
    label: "DNS lookup",
    detail:
      "The domain name is turned into an IP address — like looking up a contact to get their street address.",
  },
  {
    label: "The server",
    detail: "The request arrives at the server that owns this website.",
  },
  {
    label: "Database",
    detail:
      "The server gathers whatever data it needs to answer — your posts, your profile, today's prices.",
  },
  {
    label: "Response",
    detail:
      "The finished page travels back across the internet, and your browser paints it on screen.",
  },
];

export function RequestLifecycle({
  stages = DEFAULT_STAGES,
  title = "The journey of a request",
}: {
  stages?: Stage[];
  title?: string;
}) {
  const [active, setActive] = React.useState(-1);
  const [playing, setPlaying] = React.useState(false);

  React.useEffect(() => {
    if (!playing) return;
    if (active >= stages.length - 1) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setActive((a) => a + 1), 1500);
    return () => clearTimeout(t);
  }, [playing, active, stages.length]);

  function play() {
    setActive(0);
    setPlaying(true);
  }
  function reset() {
    setPlaying(false);
    setActive(-1);
  }

  return (
    <div className="not-prose my-6 rounded-2xl border bg-card p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm font-semibold">{title}</p>
        <div className="flex gap-2">
          {active >= 0 && (
            <Button variant="ghost" size="sm" onClick={reset}>
              <RotateCcw className="size-3.5" />
              Reset
            </Button>
          )}
          <Button size="sm" onClick={play} disabled={playing}>
            <Play className="size-3.5" />
            {active >= 0 ? "Replay" : "Send request"}
          </Button>
        </div>
      </div>

      <ol className="relative">
        {stages.map((s, i) => {
          const reached = i <= active;
          const isActive = i === active;
          const notLast = i < stages.length - 1;
          return (
            <li key={i} className="relative flex gap-3 pb-5 last:pb-0">
              {notLast && (
                <span className="absolute bottom-0 left-[15px] top-8 w-0.5 bg-border">
                  <motion.span
                    className="absolute inset-x-0 top-0 bg-primary"
                    initial={{ height: 0 }}
                    animate={{ height: i < active ? "100%" : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                </span>
              )}
              <motion.div
                animate={{ scale: isActive ? 1.1 : 1 }}
                className={cn(
                  "z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 text-xs font-semibold transition-colors",
                  reached
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-muted text-muted-foreground"
                )}
              >
                {i + 1}
              </motion.div>
              <div className="flex-1 pt-1">
                <p
                  className={cn(
                    "font-medium transition-colors",
                    reached ? "text-foreground" : "text-muted-foreground"
                  )}
                >
                  {s.label}
                </p>
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.p
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden text-sm text-muted-foreground"
                    >
                      <span className="block pt-1">{s.detail}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </li>
          );
        })}
      </ol>

      {active < 0 && (
        <p className="mt-1 text-sm text-muted-foreground">
          Press <strong className="text-foreground">Send request</strong> to
          watch a request travel from your browser to a server and back.
        </p>
      )}
    </div>
  );
}
