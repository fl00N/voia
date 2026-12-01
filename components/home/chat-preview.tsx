import {
  RiArrowUpLine,
  RiCheckboxCircleFill,
  RiMicLine,
  RiPhoneFill,
} from "@remixicon/react";

import { MessageBubble } from "@/components/chat/message-bubble";
import { Monogram } from "@/components/monogram";
import { Waveform } from "@/components/waveform";
import { cn } from "@/lib/utils";

const slots = ["14:00", "15:30", "16:30"];
const pickedSlot = "15:30";

export function ChatPreview({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative mx-auto w-full max-w-md", className)}
    >
      <div className="absolute -inset-10 -z-10 rounded-[3rem] bg-primary/10 blur-3xl" />

      <div className="overflow-hidden rounded-[2rem] border border-border bg-card/80 shadow-2xl shadow-black/50 backdrop-blur-xl">
        <div className="flex items-center gap-3 border-b px-5 py-4">
          <Monogram className="size-9 text-lg" />
          <div>
            <p className="font-heading text-lg leading-none">Voia</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="size-1.5 rounded-full bg-success" />
              Online · replies instantly
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 p-5">
          <MessageBubble from="assistant" className="text-sm">
            Good afternoon. What can I book for you?
          </MessageBubble>
          <MessageBubble from="user" className="text-sm">
            A trim with Alex tomorrow afternoon?
          </MessageBubble>
          <MessageBubble from="assistant" className="text-sm">
            Alex is free tomorrow at:
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {slots.map((slot) => (
                <span
                  key={slot}
                  className={cn(
                    "rounded-full border border-border px-3 py-1 text-xs font-medium tabular-nums",
                    slot === pickedSlot &&
                      "border-primary bg-primary text-primary-foreground",
                  )}
                >
                  {slot}
                </span>
              ))}
            </div>
          </MessageBubble>
          <MessageBubble from="user" className="text-sm">
            15:30 works
          </MessageBubble>
          <MessageBubble from="assistant" className="text-sm">
            <span className="flex items-center gap-1.5 font-medium">
              <RiCheckboxCircleFill className="size-4 text-success" />
              You&apos;re booked
            </span>
            <span className="text-muted-foreground">
              Tomorrow, 15:30 with Alex
            </span>
          </MessageBubble>
        </div>

        <div className="flex items-center gap-2 border-t px-4 py-3">
          <div className="flex-1 rounded-full bg-muted px-4 py-2.5 text-sm text-muted-foreground">
            Message Voia…
          </div>
          <span className="flex size-9 items-center justify-center rounded-full text-muted-foreground">
            <RiMicLine className="size-4" />
          </span>
          <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <RiArrowUpLine className="size-4" />
          </span>
        </div>
      </div>

      <CallPill />
    </div>
  );
}

function CallPill() {
  return (
    <div className="absolute -top-7 right-4 flex items-center gap-3 rounded-full bg-foreground py-2 pr-4 pl-2 text-background shadow-xl shadow-black/40">
      <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <RiPhoneFill className="size-4" />
      </span>
      <div className="leading-tight">
        <p className="text-xs font-medium">Voia is on a call</p>
        <p className="text-[11px] opacity-60">Booking a trim · 0:42</p>
      </div>
      <Waveform />
    </div>
  );
}
