import Link from "next/link";
import { Mountain } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/65">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4 sm:px-6">
        <Link
          href="/"
          className="group flex items-center gap-2 font-semibold tracking-tight"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm transition-transform group-hover:-translate-y-0.5">
            <Mountain className="size-5" />
          </span>
          <span className="text-[0.95rem]">Backend Basecamp</span>
        </Link>

        <nav className="ml-auto flex items-center gap-1">
          <Link
            href="/learn"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            Curriculum
          </Link>
          <Link
            href="/glossary"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "hidden sm:inline-flex"
            )}
          >
            Glossary
          </Link>
          <ThemeToggle />
          <Link
            href="/learn"
            className={cn(buttonVariants({ variant: "default", size: "sm" }))}
          >
            Start
          </Link>
        </nav>
      </div>
    </header>
  );
}
