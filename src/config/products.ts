/**
 * CATÁLOGO E CONDIÇÕES COMERCIAIS
 * ---------------------------------------------------------------
 * Todos os preços e condições do site saem deste arquivo.
 * Valores em centavos (R$ 99,99 → 9999).
 */
import type { CommerceConditions, Product } from "@/types/catalog";

const kitMessage = (quantity: number) =>
  `Olá! Conheci a Mimos de Nati pelo site e gostaria de fazer um pedido do Kit com ${quantity} fotoímãs. Poderia me passar as informações?`;

export const products: Product[] = [
  {
    id: "kit-6",
    slug: "kit-com-6-fotoimas",
    name: "Kit com 6 fotoímãs",
    quantity: 6,
    size: "5×5 cm",
    priceCents: 9999,
    pixPriceCents: 9300,
    whatsappMessage: kitMessage(6),
    preview: { columns: 3, widthPercent: 74 },
  },
  {
    id: "kit-9",
    slug: "kit-com-9-fotoimas",
    name: "Kit com 9 fotoímãs",
    quantity: 9,
    size: "5×5 cm",
    priceCents: 13990,
    pixPriceCents: 13100,
    whatsappMessage: kitMessage(9),
    preview: { columns: 3, widthPercent: 58 },
  },
  {
    id: "kit-12",
    slug: "kit-com-12-fotoimas",
    name: "Kit com 12 fotoímãs",
    quantity: 12,
    size: "5×5 cm",
    priceCents: 17990,
    pixPriceCents: 16800,
    featured: true,
    badge: "Melhor custo-benefício",
    whatsappMessage: kitMessage(12),
    preview: { columns: 4, widthPercent: 68 },
  },
];

export const commerce: CommerceConditions = {
  pix: { maxDiscountPercent: 7, depositPercent: 50 },
  card: { installmentsAboveCents: 10000 },
  customQuoteAboveUnits: 12,
  paymentMethods: ["Pix", "débito", "crédito"],
  production: { minBusinessDays: 3, maxBusinessDays: 5 },
  shipping: { originCity: "Marialva – PR", dispatchDay: "segundas-feiras" },
};

/** Valor de cada fotoímã no Pix, em centavos. */
export const unitPixPriceCents = (product: Product) =>
  Math.round(product.pixPriceCents / product.quantity);

/** Indica se o preço no cartão permite parcelamento (mediante consulta). */
export const canPayInInstallments = (product: Product) =>
  product.priceCents > commerce.card.installmentsAboveCents;
