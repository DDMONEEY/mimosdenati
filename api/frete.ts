/**
 * COTAÇÃO DE FRETE — função serverless (Vercel) em /api/frete
 * ---------------------------------------------------------------
 * Consulta a API do Melhor Envio e devolve as opções de envio para um CEP.
 * O token fica apenas no servidor, nunca no navegador.
 *
 * Variáveis de ambiente (Vercel → Settings → Environment Variables):
 *   MELHOR_ENVIO_TOKEN    (obrigatória) token gerado no painel do Melhor Envio
 *   MELHOR_ENVIO_EMAIL    (opcional)    e-mail de contato exigido pela API no User-Agent
 *   MELHOR_ENVIO_SANDBOX  (opcional)    "true" para usar o ambiente de testes
 *
 * Este arquivo é autossuficiente de propósito (não importa nada de `src/`),
 * para que o deploy da função não dependa da configuração do Vite.
 */

/** CEP de origem dos envios — Marialva/PR. */
const ORIGIN_POSTAL_CODE = "86990000";

/**
 * ⚠️ PREENCHER: faixas de CEP com FRETE INCLUSO (regiões selecionadas).
 * Cada faixa é [CEP inicial, CEP final], apenas dígitos.
 * Exemplo — toda a cidade de Marialva: ["86990000", "86999999"]
 *
 * Enquanto a lista estiver vazia, nenhum CEP é tratado como frete incluso
 * e o site mostra as opções de envio com valor.
 */
const FREE_SHIPPING_CEP_RANGES: [string, string][] = [];

const hasFreeShipping = (cep: string) =>
  FREE_SHIPPING_CEP_RANGES.some(([start, end]) => cep >= start && cep <= end);

interface Package {
  /** Peso em kg, já embalado. */
  weight: number;
  /** Medidas em cm, já embalado. */
  width: number;
  height: number;
  length: number;
}

/**
 * ⚠️ CONFERIR: peso e medidas de cada kit embalado.
 * Os valores abaixo são estimativas iniciais — ajuste para os reais,
 * pois eles alteram o valor do frete. As chaves são os `id` dos
 * produtos em `src/config/products.ts`.
 */
const PACKAGES: Record<string, Package> = {
  "kit-6": { weight: 0.1, width: 11, height: 2, length: 16 },
  "kit-9": { weight: 0.15, width: 11, height: 2, length: 16 },
  "kit-12": { weight: 0.2, width: 11, height: 3, length: 16 },
};

interface MelhorEnvioService {
  id: number;
  name: string;
  price?: string;
  custom_price?: string;
  delivery_time?: number;
  custom_delivery_time?: number;
  company?: { name?: string };
  error?: string;
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

export async function POST(request: Request): Promise<Response> {
  let body: { cep?: unknown; productId?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "invalid_request" }, 400);
  }

  const cep = String(body.cep ?? "").replace(/\D/g, "");
  const pkg = PACKAGES[String(body.productId ?? "")];

  if (cep.length !== 8) return json({ error: "invalid_cep" }, 400);
  if (!pkg) return json({ error: "invalid_product" }, 400);

  if (hasFreeShipping(cep)) return json({ included: true, options: [] });

  const token = process.env.MELHOR_ENVIO_TOKEN;
  if (!token) return json({ error: "not_configured" }, 503);

  const host =
    process.env.MELHOR_ENVIO_SANDBOX === "true"
      ? "https://sandbox.melhorenvio.com.br"
      : "https://melhorenvio.com.br";
  const contact = process.env.MELHOR_ENVIO_EMAIL;

  try {
    const response = await fetch(`${host}/api/v2/me/shipment/calculate`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "User-Agent": contact ? `Mimos de Nati (${contact})` : "Mimos de Nati (site)",
      },
      body: JSON.stringify({
        from: { postal_code: ORIGIN_POSTAL_CODE },
        to: { postal_code: cep },
        package: pkg,
        options: { insurance_value: 0, receipt: false, own_hand: false },
      }),
      signal: AbortSignal.timeout(12_000),
    });

    if (!response.ok) {
      console.error("Melhor Envio respondeu", response.status, await response.text());
      return json({ error: "provider_error" }, 502);
    }

    const data: unknown = await response.json();
    const services = (Array.isArray(data) ? data : [data]) as MelhorEnvioService[];

    const options = services
      .filter((service) => !service.error && (service.custom_price ?? service.price))
      .map((service) => ({
        id: String(service.id),
        name: service.name,
        company: service.company?.name ?? "",
        priceCents: Math.round(Number(service.custom_price ?? service.price) * 100),
        days: service.custom_delivery_time ?? service.delivery_time ?? null,
      }))
      .filter((option) => Number.isFinite(option.priceCents) && option.priceCents > 0)
      .sort((a, b) => a.priceCents - b.priceCents);

    return json({ included: false, options });
  } catch (error) {
    console.error("Falha ao consultar o Melhor Envio", error);
    return json({ error: "provider_error" }, 502);
  }
}
