import { SectionHeading } from "@/components/home/section-heading";

const steps = [
  {
    title: "Chat or call",
    description:
      "Tell Voia what you're after: a trim, a beard, your usual barber. Type it or just say it.",
  },
  {
    title: "Pick a time",
    description:
      "Voia checks the shop's live diary and only offers times that are genuinely free.",
  },
  {
    title: "Show up fresh",
    description:
      "Your booking is confirmed instantly. Add it to your calendar in a tap.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-18 border-t py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From{" "}
              <em className="text-primary">&ldquo;I need a haircut&rdquo;</em>{" "}
              to booked in three steps.
            </>
          }
        />

        <ol className="mt-16 grid gap-12 sm:grid-cols-3 sm:gap-8">
          {steps.map((step, i) => (
            <li key={step.title} className="border-t pt-8">
              <span className="font-heading text-6xl text-primary/80 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-lg font-medium">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-pretty text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
