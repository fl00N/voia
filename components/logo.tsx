import Link from "next/link";

import { Monogram } from "@/components/monogram";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        "flex items-center gap-2.5 font-heading text-2xl",
        className,
      )}
    >
      <Monogram className="size-8 text-lg" />
      Voia
    </Link>
  );
}
