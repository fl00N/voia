import { RiAddLine } from "@remixicon/react";

import { SectionHeading } from "@/components/home/section-heading";

const questions = [
  {
    question: "Do I need to download an app?",
    answer:
      "No. Chat with Voia or call it right here in your browser, on your phone or your laptop.",
  },
  {
    question: "Can I cancel or move my booking?",
    answer:
      "Yes. Tell Voia the phone number you booked with and it will find your appointment, then cancel it or move it to a time that suits you.",
  },
  {
    question: "How does Voia know when barbers are free?",
    answer:
      "It reads the shop's live diary on every request, so it only ever offers times that are genuinely open.",
  },
  {
    question: "Am I talking to a real person?",
    answer:
      "No, Voia is an AI receptionist. It's quick, polite and available at any hour, and it can make mistakes, so check the details on your confirmation.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-18 border-t py-28">
      <div className="mx-auto grid max-w-6xl gap-16 px-4 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <SectionHeading
          eyebrow="FAQ"
          title={
            <>
              Questions, <em className="text-primary">answered.</em>
            </>
          }
        />

        <div className="border-t">
          {questions.map((item) => (
            <details key={item.question} className="group border-b">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-heading text-2xl transition-colors hover:text-primary [&::-webkit-details-marker]:hidden">
                {item.question}
                <RiAddLine className="size-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-45" />
              </summary>
              <p className="max-w-xl pb-6 leading-relaxed text-pretty text-muted-foreground">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
