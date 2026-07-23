import type { Metadata } from "next";
import { BookMarked } from "lucide-react";

import { glossaryCount } from "@/lib/glossary";
import { GlossaryList } from "@/components/glossary-list";

export const metadata: Metadata = {
  title: "Glossary",
  description: "A plain-English dictionary of every backend term in the course.",
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <header className="mb-8">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <BookMarked className="size-6" />
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          Glossary
        </h1>
        <p className="mt-2 text-muted-foreground">
          {glossaryCount} plain-English definitions of every backend term in the
          course. Search, or skim by level.
        </p>
      </header>
      <GlossaryList />
    </div>
  );
}
