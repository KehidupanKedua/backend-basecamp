import type { Metadata } from "next";

import { curriculum, totalLessons, readyLessons } from "@/lib/curriculum";
import { LevelCard } from "@/components/learn/level-card";
import { CourseProgress } from "@/components/learn/course-progress";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "Seven levels from “what even is a backend?” to reading a real system's blueprint.",
};

export default function LearnPage() {
  return (
    <div>
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          The curriculum
        </h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">
          Seven levels take you from &ldquo;what even is a backend?&rdquo; to
          reading a real system&rsquo;s blueprint. Work top to bottom, or jump
          around &mdash; your progress saves automatically in this browser.
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          {readyLessons.length} of {totalLessons} lessons ready · more arriving
          each phase
        </p>
      </header>

      <CourseProgress />

      <div className="grid gap-4 sm:grid-cols-2">
        {curriculum.map((level) => (
          <LevelCard key={level.slug} level={level} />
        ))}
      </div>
    </div>
  );
}
