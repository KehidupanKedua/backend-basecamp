import {
  ArrowRightLeft,
  Cloud,
  Compass,
  Cpu,
  Database,
  PencilRuler,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/** Explicit map keeps the client bundle small (vs importing all of lucide). */
export const LEVEL_ICONS: Record<string, LucideIcon> = {
  Compass,
  ArrowRightLeft,
  Database,
  Cpu,
  ShieldCheck,
  Cloud,
  PencilRuler,
};

export function LevelIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = LEVEL_ICONS[name] ?? Compass;
  return <Icon className={className} />;
}
