import Link from "next/link";
import { Mountain } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-8 text-sm sm:flex-row sm:justify-between sm:px-6">
        <div className="flex items-center gap-2 font-medium">
          <Mountain className="size-4 text-primary" />
          Backend Basecamp
        </div>
        <nav className="flex items-center gap-4 text-muted-foreground">
          <Link href="/learn" className="transition-colors hover:text-foreground">
            Curriculum
          </Link>
          <Link
            href="/glossary"
            className="transition-colors hover:text-foreground"
          >
            Glossary
          </Link>
        </nav>
        <p className="text-xs text-muted-foreground">
          Learn the hidden half of the web.
        </p>
      </div>
    </footer>
  );
}
