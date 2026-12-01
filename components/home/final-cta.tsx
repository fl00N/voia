import Link from "next/link";
import { RiArrowRightLine, RiPhoneLine } from "@remixicon/react";

import { Button } from "@/components/ui/button";

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden border-t py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-[at_50%_100%] from-primary/15 via-transparent to-transparent"
      />

      <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6">
        <h2 className="font-heading text-5xl leading-[1] tracking-tight text-balance sm:text-7xl">
          Your chair is <em className="text-primary">waiting.</em>
        </h2>
        <p className="mt-6 max-w-md text-lg text-pretty text-muted-foreground">
          Book in under a minute, any time of day.
        </p>

        <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <Button
            className="group h-12 rounded-full px-7 text-[15px] shadow-[0_10px_40px_-12px] shadow-primary/60"
            render={<Link href="/chat" />}
            nativeButton={false}
          >
            Chat with Voia
            <RiArrowRightLine
              data-icon="inline-end"
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Button>
          <Button
            variant="outline"
            className="h-12 rounded-full border-border bg-transparent px-7 text-[15px] hover:bg-accent"
            render={<Link href="/call" />}
            nativeButton={false}
          >
            <RiPhoneLine data-icon="inline-start" />
            Call Voia
          </Button>
        </div>
      </div>
    </section>
  );
}
