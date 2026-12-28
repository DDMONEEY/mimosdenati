import { ArrowUpRight, LoaderCircle, Truck } from "lucide-react";
import { type FormEvent, useId, useState } from "react";
import { WhatsAppIcon } from "@/components/shared/icons";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { shipping } from "@/config/content";
import { products } from "@/config/products";
import { formatPrice } from "@/lib/format";
import { fetchShippingQuote, formatCep, ShippingError } from "@/lib/shipping";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/catalog";
import type { ShippingOption } from "@/types/shipping";

type State =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "included"; product: Product; cep: string }
  | { status: "success"; options: ShippingOption[]; product: Product; cep: string }
  | { status: "error"; message: string; offerWhatsApp: boolean };

const quoteMessage = (product: Product, cep: string, option?: ShippingOption) =>
  option
    ? `Olá! Conheci a Mimos de Nati pelo site e gostaria de fazer um pedido do ${product.name}, com envio por ${[option.company, option.name].filter(Boolean).join(" ")} (${formatPrice(option.priceCents)}) para o CEP ${cep}. Poderia me passar as informações?`
    : `Olá! Conheci a Mimos de Nati pelo site e gostaria de saber o valor do frete do ${product.name} para o CEP ${cep}.`;

const includedMessage = (product: Product, cep: string) =>
  `Olá! Conheci a Mimos de Nati pelo site e gostaria de fazer um pedido do ${product.name}, com frete incluso para o CEP ${cep}. Poderia me passar as informações?`;

export function ShippingCalculator() {
  const cepId = useId();
  const [productId, setProductId] = useState(products[0]?.id ?? "");
  const [cep, setCep] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });

  const product = products.find((item) => item.id === productId);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!product) return;

    if (cep.replace(/\D/g, "").length !== 8) {
      setState({ status: "error", message: shipping.errors.invalidCep, offerWhatsApp: false });
      return;
    }

    setState({ status: "loading" });
    try {
      const { included, options } = await fetchShippingQuote(product.id, cep);
      if (included) {
        setState({ status: "included", product, cep });
        return;
      }
      if (options.length === 0) {
        setState({ status: "error", message: shipping.errors.noOptions, offerWhatsApp: true });
        return;
      }
      setState({ status: "success", options, product, cep });
    } catch (error) {
      const code = error instanceof ShippingError ? error.code : "provider_error";
      setState(
        code === "invalid_cep"
          ? { status: "error", message: shipping.errors.invalidCep, offerWhatsApp: false }
          : { status: "error", message: shipping.errors.unavailable, offerWhatsApp: true },
      );
    }
  };

  return (
    <div
      id="frete"
      className="grid scroll-mt-28 gap-10 rounded-[2rem] bg-cream p-7 ring-1 ring-border sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 lg:p-12"
    >
      <div>
        <span className="flex size-12 items-center justify-center rounded-full bg-sage-100 text-sage-700">
          <Truck className="size-5" strokeWidth={1.5} aria-hidden />
        </span>
        <h3 className="font-display mt-6 text-[2rem] text-ink sm:text-[2.5rem]">
          {shipping.title}
        </h3>
        <p className="mt-4 leading-relaxed text-stone">{shipping.description}</p>
        <p className="mt-4 text-sm text-stone">{shipping.origin}</p>
      </div>

      <div>
        <form onSubmit={handleSubmit} noValidate>
          <fieldset>
            <legend className="eyebrow text-sage-600">{shipping.kitLabel}</legend>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {products.map((item) => (
                <label key={item.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="shipping-kit"
                    value={item.id}
                    checked={productId === item.id}
                    onChange={() => {
                      setProductId(item.id);
                      setState({ status: "idle" });
                    }}
                    className="peer sr-only"
                  />
                  <span className="flex h-12 items-center justify-center rounded-full border border-sage-700/25 text-sm text-sage-800 transition-colors duration-300 peer-checked:border-sage-700 peer-checked:bg-sage-700 peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring hover:border-sage-700/60">
                    {item.quantity} <span className="ml-1 hidden sm:inline">fotoímãs</span>
                    <span className="ml-1 sm:hidden">un.</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <label htmlFor={cepId} className="eyebrow mt-7 block text-sage-600">
            {shipping.cepLabel}
          </label>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row">
            <input
              id={cepId}
              type="text"
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="00000-000"
              maxLength={9}
              value={cep}
              onChange={(event) => setCep(formatCep(event.target.value))}
              aria-invalid={state.status === "error" && !state.offerWhatsApp}
              className="h-12 w-full min-w-0 shrink-0 rounded-full border border-sage-700/25 bg-white px-6 text-base text-ink transition-colors placeholder:text-stone/60 hover:border-sage-700/60 focus-visible:border-sage-700 sm:w-auto sm:flex-1 sm:shrink"
            />
            <Button type="submit" disabled={state.status === "loading"}>
              {state.status === "loading" && (
                <LoaderCircle className="size-4 animate-spin" aria-hidden />
              )}
              {state.status === "loading" ? shipping.loading : shipping.submit}
            </Button>
          </div>
        </form>

        <div aria-live="polite" className="mt-6">
          {state.status === "error" && (
            <div className="rounded-2xl bg-beige px-6 py-5 text-sm leading-relaxed text-ink">
              <p>{state.message}</p>
              {state.offerWhatsApp && product && (
                <WhatsAppLink
                  message={quoteMessage(product, cep)}
                  className="mt-3 inline-flex items-center gap-2 font-medium text-sage-700 underline decoration-sage-300 underline-offset-4 transition-colors hover:text-sage-900"
                >
                  <WhatsAppIcon className="size-4" />
                  {shipping.askOnWhatsApp}
                </WhatsAppLink>
              )}
            </div>
          )}

          {state.status === "included" && (
            <div className="rounded-2xl bg-sage-100 px-6 py-5">
              <p className="font-serif text-2xl leading-tight font-semibold text-sage-900">
                {shipping.included.title}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-sage-900/80">
                {shipping.included.description}
              </p>
              <Button asChild size="sm" className="mt-4">
                <WhatsAppLink message={includedMessage(state.product, state.cep)}>
                  <WhatsAppIcon className="size-4" />
                  {shipping.included.cta}
                </WhatsAppLink>
              </Button>
            </div>
          )}

          {state.status === "success" && (
            <>
              <p className="text-sm text-stone">
                {shipping.resultsFor(state.product.name, state.cep)}
              </p>
              <ul className="mt-3 divide-y divide-border border-y border-border">
                {state.options.map((option) => (
                  <li key={option.id} className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 py-4">
                    <div className="min-w-0 basis-full sm:flex-1 sm:basis-0">
                      <p className="font-medium text-ink">
                        {[option.company, option.name].filter(Boolean).join(" · ")}
                      </p>
                      {option.days !== null && (
                        <p className="text-sm text-stone">{shipping.deliveryTime(option.days)}</p>
                      )}
                    </div>
                    <p className="font-display text-[1.75rem] text-ink">
                      {formatPrice(option.priceCents)}
                    </p>
                    <WhatsAppLink
                      message={quoteMessage(state.product, state.cep, option)}
                      className={cn(
                        "inline-flex h-10 items-center gap-1.5 rounded-full border border-sage-700/30 px-4",
                        "text-[0.6875rem] font-semibold tracking-[0.14em] text-sage-800 uppercase",
                        "transition-colors duration-300 hover:border-sage-700 hover:bg-sage-700 hover:text-cream",
                      )}
                    >
                      {shipping.orderWithOption}
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden />
                    </WhatsAppLink>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-stone">{shipping.disclaimer}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
