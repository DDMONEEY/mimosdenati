import { SprigIcon } from "@/components/shared/icons";
import { Reveal } from "@/components/shared/Reveal";
import { delivery } from "@/config/content";

export function Delivery() {
  return (
    <section
      id="entrega"
      aria-labelledby="entrega-title"
      className="relative overflow-hidden bg-sage-100 py-20 sm:py-28 lg:py-32"
    >
      <SprigIcon className="absolute -top-6 right-[6%] hidden h-56 rotate-[160deg] text-sage-400/60 lg:block" />

      <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-24">
        <Reveal>
          <p className="eyebrow text-sage-700">{delivery.eyebrow}</p>
          <h2
            id="entrega-title"
            className="font-display mt-5 max-w-md text-[2.375rem] text-ink sm:text-5xl lg:text-[3.5rem]"
          >
            {delivery.title}
          </h2>
        </Reveal>

        <div>
          <Reveal delay={0.1} className="space-y-5 leading-relaxed text-sage-900/80 sm:text-lg">
            {delivery.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid gap-8 border-t border-sage-700/20 pt-9 sm:grid-cols-2">
              {delivery.highlights.map((highlight) => (
                <div key={highlight.label} className="flex flex-col-reverse gap-2">
                  <dt className="text-sm text-sage-900/70">{highlight.label}</dt>
                  <dd className="font-display text-[2rem] text-sage-800">{highlight.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
