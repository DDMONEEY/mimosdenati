import { KitCard } from "@/components/product/KitCard";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { kitsSection } from "@/config/content";
import { products } from "@/config/products";

/** Ponto de início de cada kit na sequência de fotos ilustrativas. */
const photoOffsets = [0, 6, 14];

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
            <li key={product.id} className="flex md:last:col-span-2 md:last:mx-auto md:last:w-[calc(50%-0.75rem)] lg:last:col-span-1 lg:last:w-auto">
              <Reveal delay={index * 0.1} className="flex w-full">
                <KitCard product={product} photoOffset={photoOffsets[index] ?? 0} />
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <p className="mx-auto mt-10 max-w-xl text-center text-sm leading-relaxed text-stone">
            {kitsSection.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
