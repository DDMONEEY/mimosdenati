import { siteConfig } from "@/config/site";

/**
 * Monta o link do WhatsApp com a mensagem pré-preenchida.
 * O número vem exclusivamente de `src/config/site.ts`.
 */
export function buildWhatsAppUrl(message: string = siteConfig.whatsapp.messages.order) {
  const number = siteConfig.whatsapp.number.replace(/\D/g, "");
  const text = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${text}`;
}

if (import.meta.env.DEV && !siteConfig.whatsapp.number) {
  console.warn(
    "[Mimos de Nati] Número de WhatsApp não configurado. Preencha WHATSAPP_NUMBER em src/config/site.ts.",
  );
}
