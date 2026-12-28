import { KitCard } from "@/components/product/KitCard";
import { ShippingCalculator } from "@/components/product/ShippingCalculator";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { kitsSection } from "@/config/content";
import { products } from "@/config/products";

/** Ponto de início de cada kit na sequência de fotos ilustrativas. */
const photoOffsets = [0, 6, 14];

const inlineLink =
  "font-medium text-sage-700 underline decoration-sage-300 underline-offset-4 transition-colors hover:text-sage-900 hover:decoration-sage-700";

export function Kits() {
  return (
    <section id="kits" aria-labelledby="kits-title" className="bg-white py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <SectionHeading
          id="kits-title"
          eyebrow={kitsSection.eyebrow}
          title={kitsSection.title}
          subtitle={kitsSection.subtitle}
        />

        <ul className="mt-14 grid gap-6 md:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:items-stretch lg:gap-7">
          {products.map((product, index) => (
            <li
              key={product.id}
              className="flex md:last:col-span-2 md:last:mx-auto md:last:w-[calc(50%-0.75rem)] lg:last:col-span-1 lg:last:w-auto"
            >
              <Reveal delay={index * 0.1} className="flex w-full">
                <KitCard product={product} photoOffset={photoOffsets[index] ?? 0} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal className="mx-auto mt-10 max-w-xl space-y-2 text-center text-sm leading-relaxed text-stone">
          <p>
            {kitsSection.customQuote.text}{" "}
            <WhatsAppLink message={kitsSection.customQuote.message} className={inlineLink}>
              {kitsSection.customQuote.cta}
            </WhatsAppLink>
            .
          </p>
          <p>
            {kitsSection.shippingNote}{" "}
            <a href="#frete" className={inlineLink}>
              {kitsSection.shippingCta}
            </a>
            .
          </p>
        </Reveal>

        <Reveal className="mt-14 lg:mt-20">
          <ShippingCalculator />
        </Reveal>
      </div>
    </section>
  );
}
