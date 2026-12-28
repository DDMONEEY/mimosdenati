import { products } from "@/config/products";
import { siteConfig } from "@/config/site";

/** Dados estruturados (schema.org) gerados a partir da configuração do site. */
export function StructuredData() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: siteConfig.name,
    slogan: siteConfig.slogan,
    description: siteConfig.description,
    sameAs: [siteConfig.instagram.url],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Kits de fotoímãs personalizados",
      itemListElement: products.map((product) => ({
        "@type": "Offer",
        price: (product.priceCents / 100).toFixed(2),
        priceCurrency: "BRL",
        itemOffered: {
          "@type": "Product",
          name: product.name,
          description: `${product.quantity} fotoímãs personalizados de ${product.size}.`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
