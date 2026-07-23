"use client";

import * as React from "react";
import { Menu } from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { CurriculumNav } from "./curriculum-nav";

export function MobileNav() {
  const [open, setOpen] = React.useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="outline" size="sm" />}>
        <Menu className="size-4" />
        Lessons
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-[86vw] max-w-sm gap-0 overflow-y-auto"
      >
        <SheetHeader className="border-b">
          <SheetTitle>Curriculum</SheetTitle>
        </SheetHeader>
        <div className="p-4">
          <CurriculumNav onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}
