/**
 * TEXTOS DO SITE
 * ---------------------------------------------------------------
 * Conteúdo editorial das seções. As informações comerciais (preços,
 * prazos e condições) são lidas de `products.ts` para que exista
 * uma única fonte de verdade.
 */
import { commerce, products } from "@/config/products";
import { formatList, formatPrice } from "@/lib/format";

const { card, pix, production, paymentMethods, shipping: shippingRules } = commerce;

const productionTime = `${production.minBusinessDays} a ${production.maxBusinessDays} dias úteis`;
const paymentList = formatList(paymentMethods);
const installmentsThreshold = formatPrice(card.installmentsAboveCents);
const maxKitUnits = commerce.customQuoteAboveUnits;
const kitSizes = formatList(
  products.map((product) => String(product.quantity)),
  "ou",
);

export const hero = {
  eyebrow: "Fotoímãs personalizados · 5×5 cm",
  /** O trecho `emphasis` recebe destaque tipográfico. */
  title: { lead: "Suas melhores memórias merecem um", emphasis: "lugar especial." },
  subtitle:
    "Transformamos suas fotos favoritas em fotoímãs personalizados para você reviver seus momentos mais especiais todos os dias.",
  primaryCta: "Conheça nossos kits",
  secondaryCta: "Faça seu pedido",
  note: `Kits com ${kitSizes} unidades · Pedidos pelo WhatsApp`,
};

export const kitsSection = {
  eyebrow: "Nossos kits",
  title: "Escolha o kit perfeito para as suas memórias.",
  subtitle:
    "Seja para decorar seu cantinho, surpreender alguém especial ou eternizar momentos, temos o mimo perfeito para você.",
  cta: "Quero esse kit",
  customQuote: {
    text: `Precisa de mais de ${maxKitUnits} unidades?`,
    cta: "Peça um orçamento personalizado",
    message: `Olá! Conheci a Mimos de Nati pelo site e gostaria de um orçamento personalizado para mais de ${maxKitUnits} fotoímãs.`,
  },
  shippingNote: "Frete incluso para regiões selecionadas.",
  shippingCta: "Consulte pelo seu CEP",
};

export const shipping = {
  title: "Consulte o frete",
  description:
    "O frete é incluso para regiões selecionadas. Escolha o kit e informe seu CEP para consultar as condições de envio para o seu endereço.",
  origin: `Envios a partir de ${shippingRules.originCity}, realizados às ${shippingRules.dispatchDay}.`,
  kitLabel: "Kit",
  cepLabel: "CEP de entrega",
  submit: "Consultar frete",
  loading: "Consultando",
  orderWithOption: "Pedir",
  askOnWhatsApp: "Consultar o frete pelo WhatsApp",
  included: {
    title: "Frete incluso para o seu CEP",
    description: "Seu endereço está em uma das regiões com frete incluso no valor do kit.",
    cta: "Fazer pedido",
  },
  resultsFor: (productName: string, cep: string) =>
    `Opções de envio do ${productName} para o CEP ${cep}:`,
  deliveryTime: (days: number) =>
    `Entrega em até ${days} ${days === 1 ? "dia útil" : "dias úteis"} após a postagem`,
  disclaimer: `Valores e prazos estimados pelas transportadoras, confirmados no momento do pedido. O prazo de entrega é somado ao prazo de produção de ${productionTime}.`,
  errors: {
    invalidCep: "Confira o CEP informado: ele precisa ter 8 dígitos.",
    noOptions: "Não encontramos opções de envio para esse CEP.",
    unavailable: "A consulta online não está disponível no momento.",
  },
};

export const gallerySection = {
  eyebrow: "Galeria de inspiração",
  title: "Pequenos momentos. Grandes histórias.",
  subtitle: "Cada foto conta uma história. Imagine ter todas elas pertinho de você.",
  note: "Imagens ilustrativas.",
};

export const steps = [
  {
    number: "01",
    title: "Escolha seu kit",
    description: "Selecione a quantidade de fotoímãs que deseja.",
  },
  {
    number: "02",
    title: "Envie suas fotos",
    description: "Envie suas fotografias favoritas diretamente pelo WhatsApp.",
  },
  {
    number: "03",
    title: "Produzimos com carinho",
    description: "Cada pedido é produzido especialmente para você.",
  },
  {
    number: "04",
    title: "Receba suas memórias",
    description: "Tenha seus momentos especiais sempre por perto.",
  },
] as const;

export const howItWorksSection = {
  eyebrow: "Como funciona",
  title: "Das suas fotos para o seu dia a dia, em quatro passos.",
};

export const about = {
  eyebrow: "Sobre a Mimos de Nati",
  title: "Um carinho especial pelas pequenas coisas.",
  paragraphs: [
    "A Mimos de Nati nasceu de um carinho especial pelas pequenas coisas que tornam a vida extraordinária.",
    "Acreditamos que algumas lembranças merecem ir além da tela do celular. Por isso, transformamos fotografias em pequenos detalhes que fazem parte da sua rotina.",
    "Cada fotoímã é preparado especialmente para você, com atenção e cuidado em cada detalhe.",
    "Porque no final, são as memórias que tornam tudo mais especial.",
  ],
  signature: "Com carinho, Mimos de Nati. 🌿",
};

export const conditionsSection = {
  eyebrow: "Condições especiais",
  title: "Mais facilidade para eternizar seus momentos.",
  items: [
    {
      icon: "pix",
      title: `Até ${pix.maxDiscountPercent}% de desconto no Pix`,
      description: "Preço especial em todos os kits para pagamentos via Pix.",
    },
    {
      icon: "deposit",
      title: "Pix em duas etapas",
      description: `${pix.depositPercent}% na confirmação do pedido e ${100 - pix.depositPercent}% antes do envio.`,
    },
    {
      icon: "card",
      title: "Cartão",
      description: `Pagamento integral no pedido, com parcelamento disponível para compras acima de ${installmentsThreshold}, mediante consulta.`,
    },
    {
      icon: "custom",
      title: `Acima de ${maxKitUnits} unidades`,
      description: "Pedidos maiores recebem um orçamento personalizado.",
    },
    {
      icon: "shipping",
      title: "Frete incluso",
      description: "Para regiões selecionadas, mediante consulta ao CEP.",
    },
    {
      icon: "dispatch",
      title: `Envios às ${shippingRules.dispatchDay}`,
      description: "Conforme a programação de produção.",
    },
  ],
} as const;

export const delivery = {
  eyebrow: "Produção e entrega",
  title: "Seu mimo é preparado especialmente para você.",
  paragraphs: [
    "Cada pedido é produzido especialmente para você, com carinho e atenção aos detalhes.",
    `O prazo de produção é de ${productionTime} após a confirmação do pagamento e o recebimento das fotos.`,
    "A entrega presencial é combinada no momento do pedido, com taxa quando aplicável.",
    `Os envios são realizados às ${shippingRules.dispatchDay}, conforme a programação de produção, com frete incluso para regiões selecionadas, mediante consulta ao CEP.`,
  ],
  highlights: [
    { value: productionTime, label: "Prazo de produção" },
    { value: `Envios às ${shippingRules.dispatchDay}`, label: "Conforme a programação de produção" },
  ],
};

const pixPrices = formatList(
  products.map(
    (product) => `${formatPrice(product.pixPriceCents)} no kit com ${product.quantity}`,
  ),
  "e",
);

export const faqSection = {
  eyebrow: "Perguntas frequentes",
  title: "Ficou com alguma dúvida?",
  subtitle: "Reunimos as respostas para as perguntas que mais recebemos.",
  helpText: "Não encontrou o que procurava?",
  helpCta: "Fale com a gente pelo WhatsApp",
};

export const faq = [
  {
    question: "Qual o tamanho dos fotoímãs?",
    answer: "Todos os nossos fotoímãs são quadrados e medem 5×5 cm.",
  },
  {
    question: "Quantas fotos posso enviar?",
    answer: `A quantidade de fotos acompanha o kit escolhido: ${kitSizes} fotoímãs. Para pedidos acima de ${maxKitUnits} unidades, fazemos um orçamento personalizado pelo WhatsApp.`,
  },
  {
    question: "Como envio minhas fotografias?",
    answer:
      "É simples: depois de escolher seu kit, você envia suas fotografias favoritas diretamente pelo WhatsApp.",
  },
  {
    question: "Qual o prazo de produção?",
    answer: `O prazo de produção é de ${productionTime} após a confirmação do pagamento e o recebimento das fotos.`,
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: `Aceitamos ${paymentList}. No Pix, você paga ${pix.depositPercent}% na confirmação do pedido e ${100 - pix.depositPercent}% antes do envio. No cartão, o pagamento é integral no pedido, com parcelamento disponível para compras acima de ${installmentsThreshold}, mediante consulta.`,
  },
  {
    question: "Existe desconto para pagamento via Pix?",
    answer: `Sim! No Pix você tem até ${pix.maxDiscountPercent}% de desconto: ${pixPrices}.`,
  },
  {
    question: "Posso presentear alguém?",
    answer:
      "Claro! Os fotoímãs são uma forma delicada de surpreender alguém especial. Conte para nós pelo WhatsApp que é um presente e combinamos os detalhes com você.",
  },
  {
    question: "Como funciona a entrega?",
    answer:
      `A entrega presencial é combinada no momento do pedido, com taxa quando aplicável. Os envios são realizados às ${shippingRules.dispatchDay}, conforme a programação de produção.`,
  },
  {
    question: "O frete está incluso no valor do kit?",
    answer:
      "O frete é incluso para regiões selecionadas. Informe seu CEP na seção de kits ou fale com a gente pelo WhatsApp para consultar as condições para o seu endereço.",
  },
  {
    question: "Posso escolher fotos diferentes para cada fotoímã?",
    answer:
      "Sim! Você pode enviar uma foto diferente para cada fotoímã do seu kit. Se preferir repetir alguma imagem, é só nos avisar pelo WhatsApp.",
  },
] as const;

export const contact = {
  eyebrow: "Faça seu pedido",
  title: "Vamos eternizar suas melhores memórias?",
  subtitle:
    "Escolha seu kit e conte para nós quais momentos gostaria de transformar em fotoímãs.",
  cta: "Fale com a Mimos de Nati",
};

export const footer = {
  commercialInfo: [
    "Pedidos realizados pelo WhatsApp.",
    `Pagamento via ${paymentList}.`,
    `Produção em ${productionTime}.`,
    `Envios às ${shippingRules.dispatchDay}.`,
    "Frete incluso para regiões selecionadas.",
  ],
};
