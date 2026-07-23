import type { Accent } from "./curriculum";

export interface AccentClasses {
  /** Accent-colored text. */
  text: string;
  /** Soft tinted chip background for icons. */
  chip: string;
  /** Very soft tinted surface. */
  soft: string;
  /** Tinted border. */
  border: string;
  /** Solid bar / dot fill. */
  fill: string;
  /** Gradient start, for hero washes. */
  gradient: string;
}

/*
  Static class strings (Tailwind can't build class names dynamically), using
  the default v4 palette so each level reads as its own color.
*/
export const ACCENTS: Record<Accent, AccentClasses> = {
  indigo: {
    text: "text-indigo-600 dark:text-indigo-400",
    chip: "bg-indigo-500/15 text-indigo-600 dark:text-indigo-300",
    soft: "bg-indigo-500/5",
    border: "border-indigo-500/25",
    fill: "bg-indigo-500",
    gradient: "from-indigo-500/20",
  },
  teal: {
    text: "text-teal-600 dark:text-teal-400",
    chip: "bg-teal-500/15 text-teal-600 dark:text-teal-300",
    soft: "bg-teal-500/5",
    border: "border-teal-500/25",
    fill: "bg-teal-500",
    gradient: "from-teal-500/20",
  },
  amber: {
    text: "text-amber-600 dark:text-amber-400",
    chip: "bg-amber-500/15 text-amber-600 dark:text-amber-300",
    soft: "bg-amber-500/5",
    border: "border-amber-500/25",
    fill: "bg-amber-500",
    gradient: "from-amber-500/20",
  },
  violet: {
    text: "text-violet-600 dark:text-violet-400",
    chip: "bg-violet-500/15 text-violet-600 dark:text-violet-300",
    soft: "bg-violet-500/5",
    border: "border-violet-500/25",
    fill: "bg-violet-500",
    gradient: "from-violet-500/20",
  },
  rose: {
    text: "text-rose-600 dark:text-rose-400",
    chip: "bg-rose-500/15 text-rose-600 dark:text-rose-300",
    soft: "bg-rose-500/5",
    border: "border-rose-500/25",
    fill: "bg-rose-500",
    gradient: "from-rose-500/20",
  },
  sky: {
    text: "text-sky-600 dark:text-sky-400",
    chip: "bg-sky-500/15 text-sky-600 dark:text-sky-300",
    soft: "bg-sky-500/5",
    border: "border-sky-500/25",
    fill: "bg-sky-500",
    gradient: "from-sky-500/20",
  },
  emerald: {
    text: "text-emerald-600 dark:text-emerald-400",
    chip: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300",
    soft: "bg-emerald-500/5",
    border: "border-emerald-500/25",
    fill: "bg-emerald-500",
    gradient: "from-emerald-500/20",
  },
};
