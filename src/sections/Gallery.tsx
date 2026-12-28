import type { ReactNode } from "react";
import { SprigIcon } from "@/components/shared/icons";
import { Magnet } from "@/components/shared/Magnet";
import { Reveal } from "@/components/shared/Reveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { gallerySection } from "@/config/content";
import { decorMagnets, fridgeMagnets, type LargePhoto, photos } from "@/config/images";
import { cn } from "@/lib/utils";

export function Gallery() {
  return (
    <section id="galeria" aria-labelledby="galeria-title" className="py-20 sm:py-28 lg:py-32">
      <div className="container-page">
        <SectionHeading
          id="galeria-title"
          eyebrow={gallerySection.eyebrow}
          title={gallerySection.title}
          subtitle={gallerySection.subtitle}
        />

        {/* Layout editorial: mosaico com proporções variadas */}
        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-20 lg:auto-rows-[7.9rem] lg:grid-cols-12">
          <Tile
            label="Família"
            className="col-span-2 aspect-[4/5] sm:aspect-[16/11] lg:col-span-5 lg:row-span-4"
          >
            <TilePhoto photo={photos.family1} sizes="(min-width: 1024px) 40vw, 100vw" />
          </Tile>

          <Tile
            label="Viagens"
            delay={0.08}
            className="col-span-2 aspect-[16/9] lg:col-span-7 lg:row-span-2"
          >
            <TilePhoto photo={photos.travel1} sizes="(min-width: 1024px) 56vw, 100vw" />
          </Tile>

          <Tile
            label="Animais de estimação"
            delay={0.12}
            className="aspect-square lg:col-span-3 lg:row-span-2"
          >
            <TilePhoto photo={photos.pet1} sizes="(min-width: 1024px) 24vw, 50vw" />
          </Tile>

          <Tile label="Casais" delay={0.16} className="aspect-square lg:col-span-4 lg:row-span-2">
            <TilePhoto photo={photos.couple1} sizes="(min-width: 1024px) 32vw, 50vw" />
          </Tile>

          <Tile
            label="Na geladeira"
            className="col-span-2 aspect-[5/4] sm:aspect-[16/10] lg:col-span-5 lg:row-span-3"
          >
            <FridgeScene />
          </Tile>

          <Tile
            label="Momentos especiais"
            delay={0.08}
            className="aspect-[3/4] lg:col-span-3 lg:row-span-3"
          >
            <TilePhoto photo={photos.moment2} sizes="(min-width: 1024px) 24vw, 50vw" />
          </Tile>

          <Tile label="Decoração" delay={0.16} className="aspect-[3/4] lg:col-span-4 lg:row-span-3">
            <DecorScene />
          </Tile>
        </div>

        <p className="mt-5 text-right text-xs text-stone">{gallerySection.note}</p>
      </div>
    </section>
  );
}

interface TileProps {
  label: string;
  className?: string;
  delay?: number;
  children: ReactNode;
}

function Tile({ label, className, delay, children }: TileProps) {
  return (
    <Reveal delay={delay} className={cn("lg:aspect-auto!", className)}>
      <figure className="group relative size-full overflow-hidden rounded-[1.25rem] bg-beige sm:rounded-[1.75rem]">
        {children}
        <figcaption className="absolute bottom-3 left-3 rounded-full bg-cream/90 px-3.5 py-1.5 text-[0.6875rem] font-medium tracking-wide text-sage-900 backdrop-blur-sm sm:bottom-4 sm:left-4 sm:px-4 sm:text-xs">
          {label}
        </figcaption>
      </figure>
    </Reveal>
  );
}

function TilePhoto({ photo, sizes }: { photo: LargePhoto; sizes: string }) {
  return (
    <img
      src={photo.medium}
      srcSet={`${photo.medium} 800w, ${photo.large} 1400w`}
      sizes={sizes}
      alt={photo.alt}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 size-full object-cover transition-transform duration-[1.2s] ease-gentle group-hover:scale-[1.04]"
    />
  );
}

/** Fotoímãs na porta de uma geladeira. */
function FridgeScene() {
  const layout = [
    { left: 6, top: 8, width: 21, rotate: -5 },
    { left: 29.5, top: 15, width: 20, rotate: 3 },
    { left: 52, top: 7, width: 21, rotate: -2 },
    { left: 13, top: 50, width: 20, rotate: 4 },
    { left: 36, top: 54, width: 21, rotate: -3 },
    { left: 60, top: 48, width: 20, rotate: 5 },
    { left: 74.5, top: 17, width: 17, rotate: 6 },
  ];

  return (
    <div
      role="img"
      aria-label="Fotoímãs com fotos de família, viagens e animais de estimação na porta de uma geladeira"
      className="absolute inset-0 bg-linear-to-br from-[#fbfbf9] via-[#f0f1ed] to-[#dfe2dc]"
    >
      {/* Puxador da porta */}
      <span
        aria-hidden
        className="absolute top-[12%] right-[4.5%] bottom-[12%] w-[1.6%] rounded-full bg-linear-to-r from-[#c9cdc6] to-[#eef0ec] shadow-[2px_0_6px_rgb(42_47_41/0.12)]"
      />
      {fridgeMagnets.map((photo, index) => {
        const position = layout[index];
        if (!position) return null;
        return (
          <Magnet
            key={photo.square}
            photo={photo}
            decorative
            className="absolute! transition-transform duration-700 ease-gentle group-hover:scale-[1.03]"
            style={{
              left: `${position.left}%`,
              top: `${position.top}%`,
              width: `${position.width}%`,
              rotate: `${position.rotate}deg`,
            }}
          />
        );
      })}
    </div>
  );
}

/** Fotoímãs organizados em um quadro, como peça de decoração. */
function DecorScene() {
  return (
    <div
      role="img"
      aria-label="Fotoímãs organizados em um quadro decorativo"
      className="absolute inset-0 flex items-center justify-center bg-linear-to-b from-beige to-sand"
    >
      <SprigIcon className="absolute top-[6%] right-[7%] h-[22%] rotate-12 text-sage-500/70" />
      <div className="grid w-[58%] -translate-y-[6%] grid-cols-2 gap-[7%] rounded-xl bg-sage-600 p-[7%] shadow-lift ring-1 ring-sage-900/10 transition-transform duration-700 ease-gentle group-hover:scale-[1.03]">
        {decorMagnets.map((photo) => (
          <Magnet key={photo.square} photo={photo} decorative />
        ))}
      </div>
    </div>
  );
}
