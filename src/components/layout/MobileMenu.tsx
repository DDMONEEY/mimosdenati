import { Menu } from "lucide-react";
import { type MouseEvent, useState } from "react";
import { InstagramIcon, WhatsAppIcon } from "@/components/shared/icons";
import { Logo } from "@/components/shared/Logo";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation, siteConfig } from "@/config/site";

/** Tempo para o painel fechar e liberar a rolagem da página. */
const CLOSE_DELAY_MS = 320;

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  /** Fecha o painel e só então rola até a seção escolhida. */
  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setOpen(false);
    window.setTimeout(() => {
      document.querySelector(href)?.scrollIntoView();
      window.history.pushState(null, "", href);
    }, CLOSE_DELAY_MS);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir menu">
          <Menu className="size-5" strokeWidth={1.5} />
        </Button>
      </SheetTrigger>

      <SheetContent
        closeLabel="Fechar menu"
        className="px-7 pt-7 pb-8"
        onCloseAutoFocus={(event) => event.preventDefault()}
      >
        <SheetTitle asChild>
          <div>
            <Logo />
          </div>
        </SheetTitle>
        <SheetDescription className="sr-only">Menu de navegação do site</SheetDescription>

        <nav aria-label="Navegação mobile" className="mt-10 flex-1 overflow-y-auto">
          <ul>
            {navigation.map((item, index) => (
              <li key={item.href} className="border-b border-border">
                <a
                  href={item.href}
                  onClick={(event) => handleNavigate(event, item.href)}
                  className="flex items-baseline gap-4 py-4 font-serif text-3xl font-medium text-ink transition-colors hover:text-sage-700"
                >
                  <span className="font-sans text-[0.6875rem] font-semibold tracking-[0.18em] text-sage-500">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-4">
          <Button asChild className="w-full">
            <WhatsAppLink onClick={() => setOpen(false)}>
              <WhatsAppIcon className="size-4" />
              Faça seu pedido
            </WhatsAppLink>
          </Button>
          <a
            href={siteConfig.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2 text-sm text-stone transition-colors hover:text-sage-800"
          >
            <InstagramIcon className="size-4" />@{siteConfig.instagram.handle}
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}
