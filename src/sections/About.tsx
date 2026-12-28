import { Magnet } from "@/components/shared/Magnet";
import { Reveal } from "@/components/shared/Reveal";
import { about } from "@/config/content";
import { aboutMagnets, photos } from "@/config/images";

export function About() {
  const [firstMagnet, secondMagnet] = aboutMagnets;
  const [lead, ...paragraphs] = about.paragraphs;
  const image = photos.family2;

  return (
    <section id="sobre" aria-labelledby="sobre-title" className="py-20 sm:py-28 lg:py-32">
      <div className="container-page grid items-center gap-16 lg:grid-cols-[0.9fr_1fr] lg:gap-24">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div
            aria-hidden
            className="absolute -top-5 -left-5 h-2/3 w-2/3 rounded-[2rem] bg-sage-200/70"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] rounded-b-[2rem] bg-beige shadow-soft">
            <img
              src={image.medium}
              srcSet={`${image.medium} 800w, ${image.large} 1400w`}
              sizes="(min-width: 1024px) 40vw, 90vw"
              alt={image.alt}
              loading="lazy"
              decoding="async"
              className="size-full object-cover"
            />
          </div>
          {firstMagnet && (
            <Magnet
              photo={firstMagnet}
              className="absolute! -right-2 bottom-16 w-[30%] sm:-right-6"
              style={{ rotate: "6deg" }}
            />
          )}
          {secondMagnet && (
            <Magnet
              photo={secondMagnet}
              className="absolute! right-[20%] -bottom-7 w-[26%]"
              style={{ rotate: "-5deg" }}
            />
          )}
        </Reveal>

        <div className="max-w-xl">
          <Reveal>
            <p className="eyebrow text-sage-600">{about.eyebrow}</p>
            <h2 id="sobre-title" className="font-display mt-5 text-[2.375rem] text-ink sm:text-5xl lg:text-[3.5rem]">
              {about.title}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-8 font-serif text-2xl leading-snug font-medium text-sage-800 sm:text-[1.75rem]">
              {lead}
            </p>
          </Reveal>

          <Reveal delay={0.2} className="mt-6 space-y-5 leading-relaxed text-stone sm:text-lg">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>

          <Reveal delay={0.3}>
            <p className="mt-10 border-t border-border pt-7 font-serif text-2xl font-medium text-sage-700 italic">
              {about.signature}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
