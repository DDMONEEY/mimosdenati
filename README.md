# Mimos de Nati — Website

Site institucional/comercial da **Mimos de Nati** (fotoímãs personalizados 5×5 cm).
Vitrine digital com conversão pelo WhatsApp — sem carrinho, checkout ou login.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · shadcn/ui (Radix) · Lucide · Framer Motion

## Comandos

```bash
npm install       # instala as dependências
npm run dev       # ambiente de desenvolvimento
npm run build     # checagem de tipos + build de produção (pasta dist/)
npm run preview   # serve o build localmente
npm run images    # otimiza as fotos de image-sources/ → public/images/
npm run og-image  # gera public/og-image.jpg (imagem de compartilhamento)
```

## Antes de publicar

1. **WhatsApp** — preencha `WHATSAPP_NUMBER` em [`src/config/site.ts`](src/config/site.ts)
   (formato `55` + DDD + número, apenas dígitos).
2. **Domínio** — preencha `VITE_SITE_URL` em [`.env`](.env) para que a imagem de
   compartilhamento funcione em todas as redes.
3. **Fotos** — as imagens atuais são ilustrativas (Unsplash). Substitua os arquivos em
   `image-sources/` pelas fotos reais (mantendo os nomes) e rode `npm run images`
   e `npm run og-image`.
4. **Logotipo** — o logo é tipográfico; para usar o arquivo oficial, edite
   [`src/components/shared/Logo.tsx`](src/components/shared/Logo.tsx).

O conteúdo de `dist/` é estático e pode ser publicado em Vercel, Netlify,
Cloudflare Pages, Hostinger etc.

## Onde editar cada coisa

| O quê | Arquivo |
| --- | --- |
| WhatsApp, Instagram, menu, faixa superior | `src/config/site.ts` |
| Kits, preços, Pix, cartão, prazo, envios | `src/config/products.ts` |
| Origem, embalagens e regiões com frete incluso | `api/frete.ts` |
| Textos das seções e FAQ | `src/config/content.ts` |
| Fotos usadas em cada seção | `src/config/images.ts` |
| Cores, fontes e sombras | `src/index.css` |

Preços e condições têm uma única fonte (`products.ts`): cards, FAQ, rodapé e
dados estruturados (SEO) são derivados dela.

## Estrutura

```
src/
├── config/        # dados: site, produtos, conteúdo, imagens
├── types/         # modelo de dados do catálogo
├── lib/           # utilitários (formatação, link do WhatsApp)
├── hooks/
├── components/
│   ├── ui/        # componentes shadcn/ui (button, accordion, sheet)
│   ├── shared/    # Magnet, Reveal, SectionHeading, Logo, WhatsAppLink…
│   ├── layout/    # cabeçalho, menu mobile, rodapé, botão flutuante
│   ├── product/   # KitCard
│   └── seo/       # dados estruturados (schema.org)
├── sections/      # seções da home
└── pages/         # HomePage
```

## Evolução para e-commerce

A arquitetura já prevê a transição:

- `Product` (`src/types/catalog.ts`) usa `id`, `slug` e valores em centavos —
  pode passar a vir de uma API sem alterar os componentes.
- `KitCard` recebe um `Product`; basta trocar o `WhatsAppLink` por uma ação de
  "adicionar ao carrinho".
- `SiteLayout` envolve as páginas; novas rotas (produto, carrinho, checkout)
  entram em `src/pages/` com a adição de um roteador.

## Consulta de frete (Melhor Envio)

O bloco "Consulte o frete" (seção de kits) chama a função serverless
[`api/frete.ts`](api/frete.ts), que cota o envio na API do Melhor Envio a partir
de Marialva/PR (CEP 86990-000).

Para ativar na Vercel, em **Settings → Environment Variables**:

| Variável | Obrigatória | Valor |
| --- | --- | --- |
| `MELHOR_ENVIO_TOKEN` | sim | token gerado no painel do Melhor Envio (permissão de cálculo de frete) |
| `MELHOR_ENVIO_EMAIL` | não | e-mail de contato enviado à API |
| `MELHOR_ENVIO_SANDBOX` | não | `true` para usar o ambiente de testes |

Depois de salvar, faça um novo deploy. Enquanto o token não estiver configurado,
o bloco informa que a consulta online está indisponível e oferece o WhatsApp.

No topo de `api/frete.ts` ficam os ajustes do frete:

- `ORIGIN_POSTAL_CODE` — CEP de origem.
- `PACKAGES` — peso e medidas de cada kit embalado (**valores estimados, conferir**).
- `FREE_SHIPPING_CEP_RANGES` — faixas de CEP com frete incluso (**vazio, preencher**).

Para testar localmente, crie `.env.local` com `MELHOR_ENVIO_TOKEN=...` e rode
`npm run dev` (o arquivo não vai para o GitHub).
