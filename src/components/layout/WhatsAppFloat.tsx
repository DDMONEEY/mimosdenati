import { AnimatePresence, m } from "framer-motion";
import { WhatsAppIcon } from "@/components/shared/icons";
import { EASE_GENTLE } from "@/components/shared/Reveal";
import { siteConfig } from "@/config/site";
import { useScrolled } from "@/hooks/useScrolled";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** Botão flutuante do WhatsApp, presente em todas as páginas. */
export function WhatsAppFloat() {
  const visible = useScrolled(320);

  return (
    <AnimatePresence>
      {visible && (
        <m.a
          href={buildWhatsAppUrl(siteConfig.whatsapp.messages.order)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fazer pedido pelo WhatsApp (abre em uma nova aba)"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.5, ease: EASE_GENTLE }}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.94 }}
          className="group fixed right-4 bottom-4 z-40 flex h-14 items-center rounded-full bg-sage-700 text-cream shadow-lift ring-1 ring-white/20 transition-colors duration-300 hover:bg-sage-800 sm:right-6 sm:bottom-6"
        >
          <span className="flex size-14 items-center justify-center">
            <WhatsAppIcon className="size-6" />
          </span>
          <span
            aria-hidden
            className="hidden max-w-0 overflow-hidden text-[0.6875rem] font-semibold tracking-[0.18em] whitespace-nowrap uppercase opacity-0 transition-all duration-500 ease-gentle group-hover:max-w-40 group-hover:pr-6 group-hover:opacity-100 group-focus-visible:max-w-40 group-focus-visible:pr-6 group-focus-visible:opacity-100 lg:block"
          >
            Faça seu pedido
          </span>
        </m.a>
      )}
    </AnimatePresence>
  );
}
