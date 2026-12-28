import { ArrowUpRight } from "lucide-react";
import { Magnet } from "@/components/shared/Magnet";
import { WhatsAppLink } from "@/components/shared/WhatsAppLink";
import { Button } from "@/components/ui/button";
import { kitsSection } from "@/config/content";
import { kitMagnets } from "@/config/images";
import { canPayInInstallments, commerce, unitPixPriceCents } from "@/config/products";
import { formatList, formatPrice } from "@/lib/format";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/catalog";

interface KitCardProps {
  product: Product;
  /** Posição inicial na sequência de fotos ilustrativas. */
  photoOffset?: number;
}

const tilts = [-2, 1.5, -1, 2, -1.5, 1];

export function KitCard({ product, photoOffset = 0 }: KitCardProps) {
  const { featured } = product;
  const { installments, paymentMethods } = commerce;
  const cardMethods = formatList(paymentMethods.filter((method) => method !== "Pix"));
  const headingId = `${product.id}-title`;

  return (
    <article
      aria-labelledby={headingId}
      className={cn(
        "group/card relative flex w-full flex-col rounded-[2rem] p-3 transition-[transform,box-shadow] duration-500 ease-gentle hover:-translate-y-1.5",
        featured
          ? "bg-sage-700 text-cream shadow-lift"
          : "bg-cream text-ink ring-1 ring-border hover:shadow-lift",
      )}
    >
      {product.badge && (
        <p className="eyebrow absolute top-7 left-7 z-10 rounded-full bg-cream px-4 py-2 text-[0.625rem] text-sage-800 shadow-soft">
          {product.badge}
        </p>
      )}

      {/* Imagem ilustrativa do kit */}
      <div
        role="img"
        aria-label={`Ilustração do ${product.name.toLowerCase()}`}
        className={cn(
          "flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.5rem]",
          featured ? "bg-sage-100" : "bg-beige",
        )}
      >
        <div
          className="grid gap-[4.5%] transition-transform duration-700 ease-gentle group-hover/card:scale-[1.04]"
          style={{
            width: `${product.preview.widthPercent}%`,
            gridTemplateColumns: `repeat(${product.preview.columns}, minmax(0, 1fr))`,
            marginTop: product.badge ? "11%" : undefined,
          }}
        >
          {Array.from({ length: product.quantity }, (_, index) => {
            const photo = kitMagnets[(photoOffset + index) % kitMagnets.length];
            if (!photo) return null;
            return (
              <Magnet
                key={index}
                photo={photo}
                decorative
                style={{ rotate: `${tilts[index % tilts.length]}deg` }}
              />
            );
          })}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-4 pt-7 pb-4 sm:px-5">
        <h3 id={headingId} className="font-display text-[2rem]">
          {product.name}
        </h3>
        <p className={cn("mt-2 text-sm", featured ? "text-sage-100" : "text-stone")}>
          {product.quantity} unidades · Tamanho {product.size}
        </p>

        <dl className="mt-7 flex flex-1 flex-col">
          <div>
            <dt className={cn("eyebrow", featured ? "text-sage-200" : "text-sage-600")}>
              Preço especial no Pix
            </dt>
            <dd className="font-display mt-2 text-[3.25rem]">
              {formatPrice(product.pixPriceCents)}
            </dd>
          </div>

          <div className={cn("mt-1 flex gap-1 text-sm", featured ? "text-sage-100" : "text-stone")}>
            <dt className="sr-only">Valor por fotoímã no Pix</dt>
            <dd>{formatPrice(unitPixPriceCents(product))} por fotoímã</dd>
          </div>

          <div
            className={cn(
              "mt-6 border-t pt-5 text-sm",
              featured ? "border-cream/20" : "border-border",
            )}
          >
            <div className="flex items-baseline justify-between gap-4">
              <dt className={featured ? "text-sage-100" : "text-stone"}>
                Preço normal
                <span className="hidden min-[22rem]:inline"> ({cardMethods})</span>
              </dt>
              <dd className="font-medium whitespace-nowrap">{formatPrice(product.priceCents)}</dd>
            </div>
            {canPayInInstallments(product) && (
              <p className={cn("mt-1.5", featured ? "text-sage-100" : "text-stone")}>
                Em até {installments.max}x de{" "}
                {formatPrice(Math.round(product.priceCents / installments.max))}
                {installments.interestFree && " sem juros"}
              </p>
            )}
          </div>
        </dl>

        <Button asChild variant={featured ? "light" : "default"} className="mt-7 w-full">
          <WhatsAppLink message={product.whatsappMessage}>
            {kitsSection.cta}
            <ArrowUpRight
              className="size-4 transition-transform duration-300 ease-gentle group-hover/button:translate-x-0.5 group-hover/button:-translate-y-0.5"
              strokeWidth={1.5}
            />
          </WhatsAppLink>
        </Button>
      </div>
    </article>
  );
}
