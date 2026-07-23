import { CurriculumNav } from "@/components/layout/curriculum-nav";
import { MobileNav } from "@/components/layout/mobile-nav";

export default function LearnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="lg:grid lg:grid-cols-[15rem_1fr] lg:gap-10">
        <aside className="hidden lg:block">
          <div className="sticky top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto py-8 pr-1">
            <CurriculumNav />
          </div>
        </aside>
        <div className="min-w-0 py-6 lg:py-10">
          <div className="mb-6 lg:hidden">
            <MobileNav />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
