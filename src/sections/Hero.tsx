import { m } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { SprigIcon, WhatsAppIcon } from "@/components/shared/icons";
import { Magnet } from "@/components/shared/Magnet";
import { EASE_GENTLE } from "@/components/shared/Reveal";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { hero } from "@/config/content";
import { heroMagnets } from "@/config/images";

/** Posição de cada fotoímã no painel (em % do painel) e sua inclinação. */
const layout = [
  { left: 6, top: 5, width: 29, rotate: -4 },
  { left: 37.5, top: 7.5, width: 27, rotate: 2.5 },
  { left: 67, top: 4, width: 27, rotate: -2 },
  { left: 8, top: 36.5, width: 27, rotate: 3 },
  { left: 37, top: 37, width: 29, rotate: -2.5 },
  { left: 68.5, top: 34, width: 26, rotate: 4 },
  { left: 5, top: 67, width: 29, rotate: -2.5 },
  { left: 36.5, top: 69, width: 27, rotate: 3 },
  { left: 66, top: 64.5, width: 29, rotate: -3.5 },
] as const;

const textReveal = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE_GENTLE },
});

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-page grid items-center gap-12 pt-9 pb-20 sm:pt-14 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pt-16 lg:pb-28">
        <div className="max-w-xl">
          <m.p {...textReveal(0.05)} className="eyebrow text-sage-600">
            {hero.eyebrow}
          </m.p>

          <m.h1
            id="hero-title"
            {...textReveal(0.15)}
            className="font-display mt-6 text-[2.875rem] text-ink sm:text-6xl xl:text-[4.5rem]"
          >
            {hero.title.lead} <em className="text-sage-600">{hero.title.emphasis}</em>
          </m.h1>

          <m.p
            {...textReveal(0.28)}
            className="mt-6 max-w-lg text-base leading-relaxed text-stone sm:text-lg"
          >
            {hero.subtitle}
          </m.p>

          <m.div
            {...textReveal(0.4)}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Button asChild size="lg">
              <a href="#kits">
                {hero.primaryCta}
                <ArrowDown
                  className="size-4 transition-transform duration-300 ease-gentle group-hover/button:translate-y-0.5"
                  strokeWidth={1.5}
                />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <WhatsAppLink>
                <WhatsAppIcon className="size-4" />
                {hero.secondaryCta}
              </WhatsAppLink>
            </Button>
          </m.div>

          <m.p {...textReveal(0.52)} className="mt-8 hidden text-sm text-stone sm:block">
            {hero.note}
          </m.p>
        </div>

        <HeroBoard />
      </div>
    </section>
  );
}

/** Painel com fotoímãs — a "fotografia" da primeira dobra. */
function HeroBoard() {
  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-[33rem]">
      {/* Formas orgânicas de fundo */}
      <div
        aria-hidden
        className="absolute -top-10 -right-12 size-64 rounded-full bg-sage-200/70 blur-3xl sm:size-80"
      />
      <div
        aria-hidden
        className="absolute -bottom-12 -left-12 size-56 rounded-full bg-sand/80 blur-3xl sm:size-72"
      />
      <SprigIcon
        aria-hidden
        className="absolute -top-7 -right-3 hidden h-28 rotate-[24deg] text-sage-500 sm:block"
      />

      <m.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1.1, ease: EASE_GENTLE }}
        role="group"
        aria-label="Exemplos de fotoímãs personalizados"
        className="relative aspect-[10/11] rounded-[2.5rem] bg-linear-to-br from-white via-white to-beige shadow-lift ring-1 ring-sage-900/5"
      >
        {heroMagnets.map((photo, index) => {
          const position = layout[index];
          if (!position) return null;
          return (
            <m.div
              key={photo.square}
              className="absolute"
              style={{
                left: `${position.left}%`,
                top: `${position.top}%`,
                width: `${position.width}%`,
              }}
              initial={{ opacity: 0, y: 28, scale: 0.88, rotate: 0 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: position.rotate }}
              transition={{ duration: 0.9, delay: 0.35 + index * 0.07, ease: EASE_GENTLE }}
              whileHover={{
                scale: 1.07,
                rotate: 0,
                zIndex: 10,
                transition: { duration: 0.35, ease: EASE_GENTLE },
              }}
            >
              <Magnet photo={photo} priority />
            </m.div>
          );
        })}
      </m.div>

      <m.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.1, ease: EASE_GENTLE }}
        className="absolute -bottom-5 left-6 rounded-full bg-sage-700 px-5 py-2.5 font-serif text-lg leading-none font-medium text-cream italic shadow-soft sm:left-10"
      >
        Feitos com carinho, um a um
      </m.p>
    </div>
  );
}
