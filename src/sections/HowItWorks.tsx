import { Gift, HeartHandshake, LayoutGrid, type LucideIcon, Send } from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { howItWorksSection, steps } from "@/config/content";

const icons: LucideIcon[] = [LayoutGrid, Send, HeartHandshake, Gift];

export function HowItWorks() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="bg-beige py-20 sm:py-28 lg:py-32"
    >
      <div className="container-page">
        <SectionHeading
          id="como-funciona-title"
          eyebrow={howItWorksSection.eyebrow}
          title={howItWorksSection.title}
        />

        <ol className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 sm:gap-y-12 lg:mt-20 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = icons[index] ?? LayoutGrid;
            return (
              <li key={step.number}>
                <Reveal delay={index * 0.1} className="group relative h-full">
                  {/* Linha de progresso */}
                  <div aria-hidden className="flex items-center gap-4">
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-cream text-sage-700 shadow-soft transition-colors duration-500 group-hover:bg-sage-700 group-hover:text-cream">
                      <Icon className="size-5" strokeWidth={1.5} />
                    </span>
                    <span className="h-px flex-1 bg-sage-700/20" />
                  </div>

                  <p
                    aria-hidden
                    className="font-display mt-7 text-6xl text-sage-400/80 transition-colors duration-500 group-hover:text-sage-600"
                  >
                    {step.number}
                  </p>
                  <h3 className="mt-4 font-serif text-[1.75rem] leading-tight font-semibold text-ink">
                    <span className="sr-only">Passo {index + 1}: </span>
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs leading-relaxed text-stone">{step.description}</p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
