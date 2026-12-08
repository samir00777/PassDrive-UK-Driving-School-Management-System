import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ_CONTENT } from "@/data/content";

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold tracking-[0.22em] text-gold-dark uppercase">
            {FAQ_CONTENT.eyebrow}
          </p>
          <h2
            id="faq-heading"
            className="mt-3 font-heading text-3xl font-semibold text-racing-green-dark sm:text-4xl"
          >
            {FAQ_CONTENT.heading}
          </h2>
        </div>

        <Accordion
          defaultValue={[FAQ_CONTENT.items[0].id]}
          className="mt-12 divide-y divide-border rounded-2xl border border-racing-green/15 bg-cream/40 px-6 py-2 shadow-xs"
        >
          {FAQ_CONTENT.items.map((item) => (
            <AccordionItem key={item.id} value={item.id} className="border-border">
              <AccordionTrigger className="py-5 text-base font-semibold text-racing-green-dark hover:text-racing-green hover:no-underline">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
