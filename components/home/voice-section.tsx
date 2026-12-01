import Link from "next/link";
import { RiPhoneLine } from "@remixicon/react";

import { VoiceOrb } from "@/components/call/voice-orb";
import { SectionHeading } from "@/components/home/section-heading";
import { Button } from "@/components/ui/button";

export function VoiceSection() {
  return (
    <section className="relative isolate overflow-hidden border-t py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-radial-[at_25%_50%] from-primary/8 via-transparent to-transparent"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <div aria-hidden className="flex justify-center lg:order-last">
          <VoiceOrb status="active" isSpeaking />
        </div>

        <div className="flex flex-col items-start">
          <SectionHeading
            eyebrow="Voice"
            title={
              <>
                Prefer to talk? <em className="text-primary">Just call.</em>
              </>
            }
          />
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-muted-foreground">
            Voia picks up straight away, understands what you need and books it
            while you&apos;re still on the line. No hold music, ever.
          </p>
          <Button
            variant="outline"
            className="mt-10 h-12 rounded-full border-primary/40 bg-transparent px-7 text-[15px] text-primary hover:bg-primary/10 hover:text-primary"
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
