"use client";

import * as React from "react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * An inline glossary term with a hover/focus definition. In Phase 4 these
 * also link into the full glossary page.
 */
export function KeyTerm({
  def,
  children,
}: {
  def: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <span
            tabIndex={0}
            className="cursor-help font-medium text-foreground underline decoration-primary/50 decoration-dotted underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent className="max-w-xs bg-popover text-popover-foreground shadow-md">
        <span className="block text-sm leading-relaxed">{def}</span>
      </TooltipContent>
    </Tooltip>
  );
}
