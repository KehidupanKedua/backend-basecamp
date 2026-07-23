import Link from "next/link";
import { Compass } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center px-4 py-24 text-center">
      <span className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
        <Compass className="size-7" />
      </span>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Off the trail</h1>
      <p className="mt-2 text-muted-foreground">
        This page doesn&rsquo;t exist — a{" "}
        <span className="font-medium text-foreground">404</span>, which (as
        you&rsquo;ll learn in Level 2) means &ldquo;the client asked for
        something that isn&rsquo;t here.&rdquo; Let&rsquo;s get you back to base.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
          Home
        </Link>
        <Link href="/learn" className={cn(buttonVariants())}>
          Curriculum
        </Link>
      </div>
    </div>
  );
}
