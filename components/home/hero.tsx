import Link from "next/link";
import { RiArrowRightLine, RiPhoneLine } from "@remixicon/react";

import { ChatPreview } from "@/components/home/chat-preview";
import { Eyebrow } from "@/components/home/section-heading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const perks = ["No app to download", "Open 24/7", "Instant confirmation"];

const reveal =
  "animate-in duration-1000 fill-mode-both fade-in slide-in-from-bottom-4 motion-reduce:animate-none";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-64 left-1/2 size-[52rem] -translate-x-1/2 rounded-full bg-primary/12 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-20 px-4 pt-20 pb-28 sm:px-6 lg:grid-cols-[1.15fr_1fr] lg:pt-28 lg:pb-36">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <Eyebrow className={reveal}>Barbershop concierge</Eyebrow>

          <h1
            className={cn(
              "mt-8 font-heading text-6xl leading-[0.95] tracking-tight text-balance sm:text-7xl lg:text-[5.5rem]",
              reveal,
              "[animation-delay:120ms]",
            )}
          >
            Book your next cut,{" "}
            <em className="text-primary">just by asking.</em>
          </h1>

          <p
            className={cn(
              "mt-8 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground",
              reveal,
              "[animation-delay:240ms]",
            )}
          >
            Chat or call Voia, the shop&apos;s AI receptionist. It finds a time
            with your favourite barber and books it in under a minute, day or
            night.
          </p>

          <div
            className={cn(
              "mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row",
              reveal,
              "[animation-delay:360ms]",
            )}
          >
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

          <ul
            className={cn(
              "mt-10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground lg:justify-start",
              reveal,
              "[animation-delay:480ms]",
            )}
          >
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-2">
                <span className="size-1 rounded-full bg-primary" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        <ChatPreview
          className={cn(
            "animate-in duration-1000 fill-mode-both fade-in zoom-in-95 motion-reduce:animate-none",
            "[animation-delay:300ms]",
          )}
        />
      </div>
    </section>
  );
}
