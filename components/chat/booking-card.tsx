import {
  RiCalendarCheckLine,
  RiCalendarLine,
  RiCalendarScheduleFill,
  RiCheckboxCircleFill,
  RiCloseCircleFill,
  RiPriceTag3Line,
  RiTimeLine,
  RiUserLine,
} from "@remixicon/react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { downloadBookingIcs } from "@/lib/calendar";
import type { Booking } from "@/lib/chat";
import { cn } from "@/lib/utils";

const statuses = {
  confirmed: {
    label: "Booking confirmed",
    icon: RiCheckboxCircleFill,
    className: "text-success",
  },
  moved: {
    label: "Booking moved",
    icon: RiCalendarScheduleFill,
    className: "text-success",
  },
  cancelled: {
    label: "Booking cancelled",
    icon: RiCloseCircleFill,
    className: "text-destructive",
  },
};

export type BookingStatus = keyof typeof statuses;

export function BookingCard({
  booking,
  status = "confirmed",
  onReschedule,
  className,
}: {
  booking: Booking;
  status?: BookingStatus;
  onReschedule?: () => void;
  className?: string;
}) {
  const { label, icon: Icon, className: statusClassName } = statuses[status];
  const cancelled = status === "cancelled";

  const details = [
    { icon: RiUserLine, label: "Barber", value: booking.barber },
    { icon: RiCalendarLine, label: "Date", value: booking.date },
    { icon: RiTimeLine, label: "Time", value: booking.time },
    { icon: RiPriceTag3Line, label: "Price", value: booking.price },
  ];

  return (
    <Card
      size="sm"
      className={cn(
        "w-full max-w-sm rounded-3xl bg-card/80 shadow-2xl shadow-black/30 ring-border backdrop-blur",
        className,
      )}
    >
      <CardHeader>
        <p
          className={cn(
            "flex items-center gap-1.5 text-xs font-medium",
            statusClassName,
          )}
        >
          <Icon className="size-4" />
          {label}
        </p>
        <CardTitle
          className={cn(
            "text-3xl font-normal first-letter:uppercase",
            cancelled && "text-muted-foreground line-through",
          )}
        >
          {booking.service}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <dl
          className={cn(
            "grid grid-cols-2 gap-x-4 gap-y-3 rounded-2xl bg-muted/60 p-3",
            cancelled && "text-muted-foreground",
          )}
        >
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <detail.icon className="size-3.5" />
                {detail.label}
              </dt>
              <dd className="mt-0.5 font-medium">{detail.value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>

      {!cancelled && (
        <CardFooter className="gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => downloadBookingIcs(booking)}
          >
            <RiCalendarCheckLine data-icon="inline-start" />
            Add to calendar
          </Button>
          {onReschedule && (
            <Button
              variant="ghost"
              size="sm"
              className="flex-1"
              onClick={onReschedule}
            >
              Reschedule
            </Button>
          )}
        </CardFooter>
      )}
    </Card>
  );
}
