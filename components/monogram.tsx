import { cn } from "@/lib/utils";

export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full border border-primary/40 bg-primary/10 font-heading text-primary italic",
        className,
      )}
    >
      V
    </span>
  );
}
