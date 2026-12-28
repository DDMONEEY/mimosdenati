const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

/** Formata um valor em centavos como moeda brasileira (8990 → "R$ 89,90"). */
export function formatPrice(cents: number) {
  return currency.format(cents / 100);
}

/** Junta itens em uma lista natural ("Pix, débito ou crédito"). */
export function formatList(items: string[], conjunction: "ou" | "e" = "ou") {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${conjunction} ${items[items.length - 1]}`;
}
