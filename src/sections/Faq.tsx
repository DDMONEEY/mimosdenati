import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faq, faqSection } from "@/config/content";
import { siteConfig } from "@/config/site";

export function Faq() {
  return (
    <section id="duvidas" aria-labelledby="duvidas-title" className="py-20 sm:py-28 lg:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading
            id="duvidas-title"
            align="left"
            eyebrow={faqSection.eyebrow}
            title={faqSection.title}
            subtitle={faqSection.subtitle}
          />
          <Reveal delay={0.1} className="mt-8 hidden lg:block">
            <FaqHelp />
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible defaultValue="item-0" className="border-t border-border">
            {faq.map((item, index) => (
              <AccordionItem key={item.question} value={`item-${index}`}>
                <AccordionTrigger>{item.question}</AccordionTrigger>
                <AccordionContent>{item.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-10 lg:hidden">
            <FaqHelp />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FaqHelp() {
  return (
    <p className="text-stone">
      {faqSection.helpText}{" "}
      <WhatsAppLink
        message={siteConfig.whatsapp.messages.question}
        className="group inline-flex items-center gap-1 font-medium text-sage-700 underline decoration-sage-300 underline-offset-4 transition-colors hover:text-sage-900 hover:decoration-sage-700"
      >
        {faqSection.helpCta}
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.5}
          aria-hidden
        />
      </WhatsAppLink>
    </p>
  );
}
