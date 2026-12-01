import { Monogram } from "@/components/monogram";
import { cn } from "@/lib/utils";

export const assistantSurface = "bg-secondary ring-1 ring-border ring-inset";

export function MessageBubble({
  from,
  className,
  children,
}: {
  from: "assistant" | "user";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex max-w-[85%] flex-col rounded-2xl px-4 py-2.5 text-[15px] leading-relaxed text-pretty",
        from === "assistant"
          ? cn("self-start rounded-bl-md", assistantSurface)
          : "self-end rounded-br-md bg-primary text-primary-foreground",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function AssistantAvatar({ className }: { className?: string }) {
  return <Monogram className={cn("size-8 text-base", className)} />;
}

export function AssistantMessage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <AssistantAvatar className="mt-0.5" />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-3">
        {children}
      </div>
    </div>
  );
}

export function TypingIndicator() {
  return (
    <AssistantMessage>
      <div
        role="status"
        aria-label="Voia is typing"
        className={cn(
          "flex items-center gap-1 rounded-2xl rounded-bl-md px-4 py-3.5",
          assistantSurface,
        )}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="size-1.5 animate-typing rounded-full bg-primary motion-reduce:animate-none"
            style={{ animationDelay: `${i * 150}ms` }}
          />
        ))}
      </div>
    </AssistantMessage>
  );
}
