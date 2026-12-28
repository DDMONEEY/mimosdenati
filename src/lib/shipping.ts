import type { ShippingErrorCode, ShippingOption, ShippingQuote } from "@/types/shipping";

export class ShippingError extends Error {
  code: ShippingErrorCode;

  constructor(code: ShippingErrorCode) {
    super(code);
    this.code = code;
  }
}

/** Aplica a máscara 00000-000 enquanto o visitante digita. */
export function formatCep(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

/** Consulta as condições de frete para um kit e um CEP de destino. */
export async function fetchShippingQuote(productId: string, cep: string): Promise<ShippingQuote> {
  let response: Response;
  try {
    response = await fetch("/api/frete", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, cep }),
    });
  } catch {
    throw new ShippingError("provider_error");
  }

  const data = (await response.json().catch(() => null)) as {
    included?: boolean;
    options?: ShippingOption[];
    error?: ShippingErrorCode;
  } | null;

  if (!response.ok || !data?.options) {
    throw new ShippingError(data?.error ?? "provider_error");
  }

  return { included: data.included === true, options: data.options };
}
