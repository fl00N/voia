import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-medium tracking-[0.25em] text-primary uppercase before:h-px before:w-8 before:bg-primary/50",
        className,
      )}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="max-w-2xl font-heading text-4xl leading-[1.05] tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
