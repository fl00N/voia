import { RiArrowRightLine } from "@remixicon/react";

import { Monogram } from "@/components/monogram";

const suggestions = ["Trim with Alex", "What's the earliest slot today?"];

export function ChatEmptyState({
  onSelect,
}: {
  onSelect: (text: string) => void;
}) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12 text-center">
      <Monogram className="size-16 text-3xl shadow-[0_0_60px_-10px] shadow-primary/50" />

      <h1 className="mt-8 font-heading text-4xl tracking-tight text-balance sm:text-5xl">
        What can I <em className="text-primary">book</em> for you?
      </h1>
      <p className="mt-4 max-w-sm text-pretty text-muted-foreground">
        Tell me the service, your barber and when suits you. I&apos;ll find a
        slot.
      </p>

      <div className="mt-10 grid w-full max-w-lg gap-2 sm:grid-cols-2">
        {suggestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onSelect(suggestion)}
            className="group flex items-center justify-between gap-3 rounded-2xl border bg-card/60 px-4 py-3.5 text-left text-sm transition-colors outline-none hover:border-primary/40 hover:bg-card focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30"
          >
            {suggestion}
            <RiArrowRightLine className="size-4 shrink-0 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:text-primary" />
          </button>
        ))}
      </div>
    </div>
  );
}
