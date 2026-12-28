/**
 * Modelo de dados do catálogo.
 *
 * Pensado para a evolução futura para e-commerce: os valores são
 * guardados em centavos e cada produto tem `id` e `slug` estáveis,
 * de modo que esta mesma estrutura possa vir de uma API ou alimentar
 * um carrinho sem alterar os componentes de apresentação.
 */
export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Quantidade de fotoímãs no kit. */
  quantity: number;
  /** Dimensão de cada fotoímã, já formatada para exibição. */
  size: string;
  /** Preço normal (débito ou crédito), em centavos. */
  priceCents: number;
  /** Preço especial no Pix, em centavos. */
  pixPriceCents: number;
  /** Destaque visual do card. */
  featured?: boolean;
  /** Selo exibido no card em destaque. */
  badge?: string;
  /** Mensagem pré-preenchida enviada ao WhatsApp. */
  whatsappMessage: string;
  /** Disposição dos fotoímãs na imagem ilustrativa do card. */
  preview: {
    columns: number;
    /** Largura da grade em relação à área da imagem (0–100). */
    widthPercent: number;
  };
}

export interface CommerceConditions {
  pix: {
    /** Desconto máximo no Pix, em porcentagem. */
    maxDiscountPercent: number;
    /** Percentual pago na confirmação do pedido; o restante, antes do envio. */
    depositPercent: number;
  };
  card: {
    /** Parcelamento disponível (mediante consulta) para compras acima deste valor, em centavos. */
    installmentsAboveCents: number;
  };
  /** Pedidos acima desta quantidade recebem orçamento personalizado. */
  customQuoteAboveUnits: number;
  paymentMethods: string[];
  production: {
    minBusinessDays: number;
    maxBusinessDays: number;
  };
  shipping: {
    originCity: string;
    /** Dia da semana em que os envios são realizados. */
    dispatchDay: string;
  };
}
