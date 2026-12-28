/**
 * CONFIGURAÇÃO GERAL DO SITE
 * ---------------------------------------------------------------
 * Este é o único arquivo que precisa ser editado para alterar os
 * canais de contato (WhatsApp e Instagram) e os dados da marca.
 */

/**
 * ⚠️ PREENCHER: número de WhatsApp que receberá os pedidos.
 *
 * Use o formato internacional, apenas dígitos: 55 + DDD + número.
 * Exemplo: "5511999999999"
 *
 * Enquanto estiver vazio, os botões abrem o WhatsApp com a mensagem
 * pronta, mas sem destinatário definido (o visitante precisa escolher
 * o contato manualmente).
 */
const WHATSAPP_NUMBER = "5544991733734";

const INSTAGRAM_HANDLE = "mimosdenati";

export const siteConfig = {
  name: "Mimos de Nati",
  slogan: "Memórias que o tempo não apaga.",
  description:
    "Fotoímãs personalizados de 5×5 cm, produzidos com carinho para você reviver seus momentos mais especiais todos os dias.",
  announcement: "Transforme suas lembranças em pequenos momentos de felicidade. 🤍",

  whatsapp: {
    number: WHATSAPP_NUMBER,
    messages: {
      order:
        "Olá! Conheci a Mimos de Nati pelo site e gostaria de fazer um pedido. Poderia me passar as informações?",
      contact:
        "Olá! Conheci a Mimos de Nati pelo site e gostaria de transformar minhas fotos em fotoímãs. Poderia me ajudar?",
      question:
        "Olá! Conheci a Mimos de Nati pelo site e fiquei com uma dúvida. Poderia me ajudar?",
    },
  },

  instagram: {
    handle: INSTAGRAM_HANDLE,
    url: `https://www.instagram.com/${INSTAGRAM_HANDLE}/`,
  },
} as const;

export interface NavItem {
  label: string;
  href: `#${string}`;
}

/** Links de navegação usados no cabeçalho, no menu mobile e no rodapé. */
export const navigation: NavItem[] = [
  { label: "Kits", href: "#kits" },
  { label: "Galeria", href: "#galeria" },
  { label: "Como funciona", href: "#como-funciona" },
  { label: "Sobre", href: "#sobre" },
  { label: "Entrega", href: "#entrega" },
  { label: "Dúvidas", href: "#duvidas" },
];
