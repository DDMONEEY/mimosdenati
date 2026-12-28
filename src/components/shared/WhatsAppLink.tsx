import type { ComponentProps } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppLinkProps extends Omit<ComponentProps<"a">, "href" | "target" | "rel"> {
  /** Mensagem pré-preenchida. Se omitida, usa a mensagem padrão de pedido. */
  message?: string;
}

/**
 * Link para o WhatsApp — ponto único de conversão do site.
 *
 * Futuro e-commerce: este é o componente a ser trocado por uma ação de
 * "adicionar ao carrinho" quando a loja virtual for implementada.
 */
export function WhatsAppLink({ message, children, ...props }: WhatsAppLinkProps) {
  return (
    <a href={buildWhatsAppUrl(message)} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> (abre o WhatsApp em uma nova aba)</span>
    </a>
  );
}
