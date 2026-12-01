import { Suspense } from "react";
import Link from "next/link";
import { RiArrowRightLine } from "@remixicon/react";

import { SectionHeading } from "@/components/home/section-heading";
import { Button } from "@/components/ui/button";
import { weeklyHours } from "@/lib/booking/hours";
import { formatPrice } from "@/lib/booking/money";
import { listBarbers, listServices } from "@/lib/booking/store";
import { toTime } from "@/lib/utils";

export function Menu() {
  return (
    <section id="menu" className="scroll-mt-18 border-t py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="The menu"
          title={
            <>
              Simple cuts. <em className="text-primary">Honest prices.</em>
            </>
          }
        />

        <div className="mt-16 grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          <Suspense fallback={<MenuSkeleton />}>
            <Services />
          </Suspense>

          <div className="flex flex-col gap-10">
            <Suspense fallback={<MenuSkeleton rows={2} />}>
              <Barbers />
            </Suspense>
            <Hours />
          </div>
        </div>
      </div>
    </section>
  );
}

async function Services() {
  const services = await listServices();

  return (
    <div>
      <ul className="border-t">
        {services.map((service) => (
          <li key={service.id} className="flex items-end gap-5 border-b py-6">
            <div>
              <p className="font-heading text-3xl capitalize">{service.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {service.durationMinutes} minutes
              </p>
            </div>
            <span className="mb-2.5 flex-1 border-b border-dotted border-muted-foreground/30" />
            <p className="font-heading text-3xl text-primary tabular-nums">
              {formatPrice(service.price)}
            </p>
          </li>
        ))}
      </ul>

      <Button
        variant="link"
        className="group mt-8 h-auto px-0 text-[15px] text-primary"
        render={<Link href="/chat" />}
        nativeButton={false}
      >
        Book a chair
        <RiArrowRightLine
          data-icon="inline-end"
          className="transition-transform group-hover:translate-x-0.5"
        />
      </Button>
    </div>
  );
}

async function Barbers() {
  const barbers = await listBarbers();

  return (
    <div>
      <p className="text-xs font-medium tracking-[0.25em] text-muted-foreground uppercase">
        The chairs
      </p>
      <ul className="mt-5 flex flex-col gap-3">
        {barbers.map((barber) => (
          <li
            key={barber.id}
            className="flex items-center gap-4 rounded-2xl border bg-card/60 p-4"
          >
            <span className="flex size-12 items-center justify-center rounded-full border border-primary/30 bg-primary/10 font-heading text-2xl text-primary">
              {barber.name.charAt(0)}
            </span>
            <div>
              <p className="font-heading text-2xl leading-none">
                {barber.name}
              </p>
              <p className="mt-1.5 text-sm text-muted-foreground">Barber</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Hours() {
  return (
    <div>
      <p className="text-xs font-medium tracking-[0.25em] text-muted-foreground uppercase">
        Opening hours
      </p>
      <dl className="mt-5 flex flex-col divide-y rounded-2xl border bg-card/60 px-4">
        {weeklyHours.map((row) => (
          <div
            key={row.days}
            className="flex justify-between gap-4 py-3.5 text-sm"
          >
            <dt className="text-muted-foreground">{row.days}</dt>
            <dd className="tabular-nums">
              {toTime(row.open)} – {toTime(row.close)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function MenuSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div className="flex flex-col gap-4" aria-hidden>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="h-20 animate-pulse rounded-2xl bg-muted/60" />
      ))}
    </div>
  );
}
