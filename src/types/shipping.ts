/** Opção de envio devolvida por `/api/frete`. */
export interface ShippingOption {
  id: string;
  /** Nome do serviço (ex.: "PAC", "SEDEX"). */
  name: string;
  /** Transportadora (ex.: "Correios"). */
  company: string;
  priceCents: number;
  /** Prazo de entrega em dias úteis, quando informado. */
  days: number | null;
}

export type ShippingErrorCode =
  | "invalid_request"
  | "invalid_cep"
  | "invalid_product"
  | "not_configured"
  | "provider_error";

/** Resultado da consulta de frete para um CEP. */
export interface ShippingQuote {
  /** `true` quando o CEP está em uma região com frete incluso. */
  included: boolean;
  options: ShippingOption[];
}
