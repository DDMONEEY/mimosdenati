import {
  BadgePercent,
  CalendarDays,
  CreditCard,
  type LucideIcon,
  MessagesSquare,
  Truck,
  Wallet,
} from "lucide-react";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { conditionsSection } from "@/config/content";

const icons: Record<(typeof conditionsSection.items)[number]["icon"], LucideIcon> = {
  pix: BadgePercent,
  deposit: Wallet,
  card: CreditCard,
  custom: MessagesSquare,
  shipping: Truck,
  dispatch: CalendarDays,
};

export function Conditions() {
  return (
    <section
      id="condicoes"
      aria-labelledby="condicoes-title"
      className="bg-white py-20 sm:py-28 lg:py-32"
    >
      <div className="container-page">
        <SectionHeading
          id="condicoes-title"
          eyebrow={conditionsSection.eyebrow}
          title={conditionsSection.title}
        />

        {/* As linhas divisórias vêm do fundo aparente entre os itens (gap-px) */}
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[2rem] bg-border ring-1 ring-border sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {conditionsSection.items.map((item, index) => {
            const Icon = icons[item.icon];
            return (
              <li key={item.title} className="bg-cream">
                <Reveal
                  delay={(index % 3) * 0.1}
                  className="flex h-full flex-col items-center px-8 py-11 text-center lg:px-10 lg:py-12"
                >
                  <span className="flex size-14 items-center justify-center rounded-full bg-sage-100 text-sage-700">
                    <Icon className="size-6" strokeWidth={1.25} aria-hidden />
                  </span>
                  <h3 className="mt-6 font-serif text-[1.75rem] leading-tight font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[17rem] leading-relaxed text-stone">
                    {item.description}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
