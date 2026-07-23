import * as React from "react";
import { AlertTriangle, CheckCircle2, Info, Lightbulb } from "lucide-react";

import { cn } from "@/lib/utils";

type CalloutVariant = "info" | "tip" | "warning" | "success";

const VARIANTS: Record<
  CalloutVariant,
  { icon: React.ElementType; wrap: string; icon_: string; label: string }
> = {
  info: {
    icon: Info,
    wrap: "border-info/30 bg-info/5",
    icon_: "text-info",
    label: "Note",
  },
  tip: {
    icon: Lightbulb,
    wrap: "border-primary/30 bg-primary/5",
    icon_: "text-primary",
    label: "Tip",
  },
  warning: {
    icon: AlertTriangle,
    wrap: "border-warning/40 bg-warning/10",
    icon_: "text-warning",
    label: "Watch out",
  },
  success: {
    icon: CheckCircle2,
    wrap: "border-success/30 bg-success/10",
    icon_: "text-success",
    label: "Key idea",
  },
};

export function Callout({
  variant = "info",
  title,
  children,
  className,
}: {
  variant?: CalloutVariant;
  title?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const v = VARIANTS[variant];
  const Icon = v.icon;
  return (
    <div
      className={cn(
        "not-prose my-6 flex gap-3 rounded-xl border p-4",
        v.wrap,
        className
      )}
    >
      <Icon className={cn("mt-0.5 size-5 shrink-0", v.icon_)} />
      <div className="min-w-0 space-y-1.5 text-sm leading-relaxed">
        <p className="font-semibold text-foreground">{title ?? v.label}</p>
        <div className="text-muted-foreground [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_strong]:text-foreground [&>*+*]:mt-2">
          {children}
        </div>
      </div>
    </div>
  );
}
