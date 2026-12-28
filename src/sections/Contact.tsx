import { InstagramIcon, SprigIcon, WhatsAppIcon } from "@/components/shared/icons";
import { Magnet } from "@/components/shared/Magnet";
import { Reveal } from "@/components/shared/Reveal";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { contact } from "@/config/content";
import { photos } from "@/config/images";
import { siteConfig } from "@/config/site";

/** Fotoímãs decorativos nas laterais (apenas em telas grandes). */
const sideMagnets = [
  { photo: photos.couple2, className: "left-[4%] top-[18%] w-32 xl:w-36", rotate: -8 },
  { photo: photos.pet3, className: "left-[11%] bottom-[14%] w-24 xl:w-28", rotate: 6 },
  { photo: photos.travel3, className: "right-[5%] top-[14%] w-28 xl:w-32", rotate: 7 },
  { photo: photos.family4, className: "right-[10%] bottom-[16%] w-28 xl:w-36", rotate: -5 },
];

export function Contact() {
  return (
    <section
      id="contato"
      aria-labelledby="contato-title"
      className="relative overflow-hidden bg-sage-700 py-24 text-cream sm:py-32 lg:py-40"
    >
      <div aria-hidden className="hidden lg:block">
        {sideMagnets.map(({ photo, className, rotate }) => (
          <Magnet
            key={photo.square}
            photo={photo}
            decorative
            className={`absolute! ${className}`}
            style={{ rotate: `${rotate}deg` }}
          />
        ))}
      </div>

      <div className="container-page relative">
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <SprigIcon className="h-16 text-sage-300" />
          <p className="eyebrow mt-6 text-sage-200">{contact.eyebrow}</p>
          <h2
            id="contato-title"
            className="font-display mt-5 text-[2.75rem] sm:text-6xl lg:text-7xl"
          >
            {contact.title}
          </h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-sage-100 sm:text-lg">
            {contact.subtitle}
          </p>

          <Button asChild variant="light" size="lg" className="mt-10 max-w-full">
            <WhatsAppLink message={siteConfig.whatsapp.messages.contact}>
              <WhatsAppIcon className="size-4" />
              {contact.cta}
            </WhatsAppLink>
          </Button>

          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 py-2 text-sm text-sage-100 underline decoration-sage-100/30 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream"
          >
            <InstagramIcon className="size-4" />
            Acompanhe no Instagram @{siteConfig.instagram.handle}
            <span className="sr-only"> (abre em uma nova aba)</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
