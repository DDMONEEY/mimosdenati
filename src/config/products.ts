/**
 * CATÁLOGO E CONDIÇÕES COMERCIAIS
 * ---------------------------------------------------------------
 * Todos os preços e condições do site saem deste arquivo.
 * Valores em centavos (R$ 89,90 → 8990).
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
    priceCents: 8990,
    pixPriceCents: 8400,
    whatsappMessage: kitMessage(6),
    preview: { columns: 3, widthPercent: 74 },
  },
  {
    id: "kit-9",
    slug: "kit-com-9-fotoimas",
    name: "Kit com 9 fotoímãs",
    quantity: 9,
    size: "5×5 cm",
    priceCents: 12590,
    pixPriceCents: 11700,
    whatsappMessage: kitMessage(9),
    preview: { columns: 3, widthPercent: 58 },
  },
  {
    id: "kit-12",
    slug: "kit-com-12-fotoimas",
    name: "Kit com 12 fotoímãs",
    quantity: 12,
    size: "5×5 cm",
    priceCents: 15490,
    pixPriceCents: 14400,
    featured: true,
    badge: "Melhor custo-benefício",
    whatsappMessage: kitMessage(12),
    preview: { columns: 4, widthPercent: 68 },
  },
];

export const commerce: CommerceConditions = {
  pix: { maxDiscountPercent: 7 },
  installments: { max: 2, minOrderCents: 10000, interestFree: true },
  paymentMethods: ["Pix", "débito", "crédito"],
  production: { minBusinessDays: 3, maxBusinessDays: 5 },
};

/** Valor de cada fotoímã no Pix, em centavos. */
export const unitPixPriceCents = (product: Product) =>
  Math.round(product.pixPriceCents / product.quantity);

/** Indica se o preço normal do produto permite parcelamento. */
export const canPayInInstallments = (product: Product) =>
  product.priceCents >= commerce.installments.minOrderCents;
