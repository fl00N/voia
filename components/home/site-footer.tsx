import Link from "next/link";

import { Logo } from "@/components/logo";
import { weeklyHours } from "@/lib/booking/hours";
import { toTime } from "@/lib/utils";

const links = [
  { href: "/chat", label: "Chat with Voia" },
  { href: "/call", label: "Call Voia" },
  { href: "/#menu", label: "Menu" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteFooter() {
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:grid-cols-3 sm:px-6">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Fresh cuts, zero phone tag. Your barbershop&apos;s AI receptionist.
          </p>
        </div>

        <div>
          <p className="text-xs font-medium tracking-[0.25em] text-muted-foreground uppercase">
            Hours
          </p>
          <dl className="mt-4 flex flex-col gap-2 text-sm">
            {weeklyHours.map((row) => (
              <div key={row.days} className="flex gap-3">
                <dt className="text-muted-foreground">{row.days}</dt>
                <dd className="tabular-nums">
                  {toTime(row.open)} – {toTime(row.close)}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="text-xs font-medium tracking-[0.25em] text-muted-foreground uppercase">
            Explore
          </p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
