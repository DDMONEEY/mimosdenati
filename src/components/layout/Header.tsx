import { MobileMenu } from "@/components/layout/MobileMenu";
import { Logo } from "@/components/shared/Logo";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { navigation, siteConfig } from "@/config/site";
import { useScrolled } from "@/hooks/useScrolled";
import { cn } from "@/lib/utils";

export function Header() {
  const scrolled = useScrolled();

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-500",
        scrolled
          ? "border-border/80 bg-cream/85 shadow-[0_8px_30px_-18px_rgb(42_47_41/0.25)] backdrop-blur-md"
          : "border-transparent bg-cream",
      )}
    >
      <div className="container-page flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#inicio" aria-label={`${siteConfig.name} — voltar ao início`} className="shrink-0">
          <Logo />
        </a>

        <nav aria-label="Navegação principal" className="hidden lg:block">
          <ul className="flex items-center gap-8 xl:gap-10">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="group relative py-2 text-sm text-ink/80 transition-colors duration-300 hover:text-sage-800"
                >
                  {item.label}
                  <span
                    aria-hidden
                    className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-sage-600 transition-transform duration-500 ease-gentle group-hover:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <WhatsAppLink>Faça seu pedido</WhatsAppLink>
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
