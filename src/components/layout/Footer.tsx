import { InstagramIcon, WhatsAppIcon } from "@/components/shared/icons";
import { Logo } from "@/components/shared/Logo";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { footer } from "@/config/content";
import { navigation, siteConfig } from "@/config/site";

const linkClass =
  "inline-flex items-center gap-2.5 py-1.5 text-sm text-sage-100/85 transition-colors duration-300 hover:text-cream";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-sage-900 text-sage-100">
      <div className="container-page py-16 lg:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-10">
          <div>
            <a href="#inicio" aria-label={`${siteConfig.name} — voltar ao início`}>
              <Logo tone="light" className="text-3xl" />
            </a>
            <p className="mt-5 font-serif text-xl font-medium text-sage-200 italic">{siteConfig.slogan}</p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-sage-100/70">
              {siteConfig.description}
            </p>
          </div>

          <nav aria-label="Navegação do rodapé">
            <h2 className="eyebrow text-sage-300">Navegação</h2>
            <ul className="mt-4 space-y-0.5">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow text-sage-300">Contato</h2>
            <ul className="mt-4 space-y-0.5">
              <li>
                <WhatsAppLink className={linkClass}>
                  <WhatsAppIcon className="size-4" />
                  WhatsApp
                </WhatsAppLink>
              </li>
              <li>
                <a
                  href={siteConfig.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <InstagramIcon className="size-4" />@{siteConfig.instagram.handle}
                  <span className="sr-only"> (abre o Instagram em uma nova aba)</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-sage-300">Informações</h2>
            <ul className="mt-5 space-y-3">
              {footer.commercialInfo.map((info) => (
                <li key={info} className="text-sm leading-relaxed text-sage-100/85">
                  {info}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-sage-100/15 pt-8 text-xs text-sage-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p>Fotoímãs personalizados feitos com carinho.</p>
        </div>
      </div>
    </footer>
  );
}
