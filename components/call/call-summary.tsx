import Link from "next/link";
import {
  RiCheckboxCircleFill,
  RiCloseCircleFill,
  RiPhoneFill,
  RiRestartLine,
} from "@remixicon/react";

import {
  BookingCard,
  type BookingStatus,
} from "@/components/chat/booking-card";
import { Button } from "@/components/ui/button";
import { formatDuration } from "@/lib/call";
import type { Booking } from "@/lib/chat";
import { cn } from "@/lib/utils";

export type CallOutcome = { status: BookingStatus; booking: Booking };

const headlines: Record<BookingStatus, string> = {
  confirmed: "You're booked!",
  moved: "Booking moved",
  cancelled: "Booking cancelled",
};

export function CallSummary({
  outcome,
  error,
  seconds,
  onRestart,
}: {
  outcome?: CallOutcome;
  error?: string;
  seconds: number;
  onRestart: () => void;
}) {
  const positive = outcome && outcome.status !== "cancelled";

  return (
    <div className="flex flex-1 animate-in flex-col items-center justify-center duration-500 fade-in zoom-in-95">
      <span
        className={cn(
          "flex size-14 items-center justify-center rounded-full",
          positive
            ? "bg-success/10 text-success"
            : "bg-muted text-muted-foreground",
        )}
      >
        {positive ? (
          <RiCheckboxCircleFill className="size-7" />
        ) : outcome ? (
          <RiCloseCircleFill className="size-7" />
        ) : (
          <RiPhoneFill className="size-6 rotate-135" />
        )}
      </span>

      <h2 className="mt-6 font-heading text-5xl tracking-tight">
        {outcome ? headlines[outcome.status] : "Call ended"}
      </h2>
      <p className="mt-1 text-sm text-muted-foreground tabular-nums">
        {outcome
          ? `Call ended · ${formatDuration(seconds)}`
          : (error ?? "No booking was made. You can call again anytime.")}
      </p>

      {outcome && (
        <div className="mt-8 flex w-full justify-center text-left">
          <BookingCard booking={outcome.booking} status={outcome.status} />
        </div>
      )}

      <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
        <Button
          variant="outline"
          size="lg"
          className="h-12 rounded-full border-border bg-transparent px-6 hover:bg-accent"
          onClick={onRestart}
        >
          <RiRestartLine data-icon="inline-start" />
          Call again
        </Button>
        <Button
          size="lg"
          className="h-12 rounded-full px-6"
          render={<Link href="/" />}
          nativeButton={false}
        >
          Back to home
        </Button>
      </div>
    </div>
  );
}
