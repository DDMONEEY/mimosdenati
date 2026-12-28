/**
 * BANCO DE IMAGENS DO SITE
 * ---------------------------------------------------------------
 * As fotos atuais são ilustrativas (banco de imagens Unsplash).
 * Para trocar pelas fotos reais da marca:
 *   1. Substitua os arquivos em `image-sources/` mantendo os nomes
 *      (ou adicione novos e registre-os aqui).
 *   2. Rode `npm run images` para gerar as versões otimizadas.
 */
const base = `${import.meta.env.BASE_URL}images/`;

export interface Photo {
  alt: string;
  /** Recorte quadrado 480×480 — usado dentro dos fotoímãs. */
  square: string;
}

export interface LargePhoto extends Photo {
  medium: string;
  large: string;
}

const photo = (name: string, alt: string): Photo => ({
  alt,
  square: `${base}${name}-sq.webp`,
});

const largePhoto = (name: string, alt: string): LargePhoto => ({
  ...photo(name, alt),
  medium: `${base}${name}-md.webp`,
  large: `${base}${name}-lg.webp`,
});

export const photos = {
  family1: largePhoto("family-1", "Pai sorrindo com os dois filhos no colo"),
  family2: largePhoto("family-2", "Família de mãos dadas à beira-mar"),
  family3: photo("family-3", "Família reunida no jardim com o cachorro"),
  family4: photo("family-4", "Família abraçada vendo o pôr do sol na praia"),
  kid1: photo("kid-1", "Criança sorrindo com o rosto pintado de tinta"),
  kid2: photo("kid-2", "Criança correndo e sorrindo"),
  baby1: photo("baby-1", "Bebê de óculos escuros em uma boia"),
  couple1: largePhoto("couple-1", "Casal formando um coração com as mãos ao pôr do sol"),
  couple2: largePhoto("couple-2", "Noivos celebrando o casamento com balões"),
  couple3: photo("couple-3", "Casal de mãos dadas"),
  couple4: photo("couple-4", "Casal cozinhando junto"),
  travel1: largePhoto("travel-1", "Barco em um lago de águas claras entre montanhas"),
  travel2: photo("travel-2", "Torre Eiffel ao entardecer"),
  travel3: photo("travel-3", "Casas coloridas em uma vila à beira-mar"),
  travel4: photo("travel-4", "Ponte sobre um canal em Veneza"),
  travel5: photo("travel-5", "Praia ao nascer do sol"),
  travel6: photo("travel-6", "Passeio de barco em um lago nas montanhas"),
  pet1: largePhoto("pet-1", "Cachorro beagle sorrindo para a câmera"),
  pet2: photo("pet-2", "Gato rajado deitado no sofá"),
  pet3: photo("pet-3", "Dois cachorros correndo juntos"),
  pet4: photo("pet-4", "Cachorro feliz na praia"),
  pet5: photo("pet-5", "Golden retriever com uma flor na boca"),
  moment1: photo("moment-1", "Balões coloridos de festa"),
  moment2: largePhoto("moment-2", "Amigos abraçados admirando a vista"),
  moment3: photo("moment-3", "Crianças brincando em um gramado"),
  moment4: photo("moment-4", "Bolo de aniversário colorido"),
} as const;

const p = photos;

/** Fotoímãs exibidos na primeira dobra (9 peças). */
export const heroMagnets: Photo[] = [
  p.family2, p.pet1, p.travel3,
  p.couple1, p.kid1, p.travel1,
  p.pet2, p.moment2, p.couple2,
];

/**
 * Sequência usada nas imagens ilustrativas dos kits. Cada kit começa em
 * um ponto diferente para que os cards não repitam a mesma composição.
 */
export const kitMagnets: Photo[] = [
  p.family1, p.travel2, p.pet3, p.couple3, p.kid2, p.travel5,
  p.moment3, p.pet4, p.family4, p.travel4, p.baby1, p.couple4,
  p.pet5, p.travel6, p.family3, p.moment4, p.kid1, p.travel3,
  p.pet2, p.couple1, p.moment1, p.family2, p.travel1, p.pet1,
  p.moment2, p.couple2,
];

/** Fotoímãs da composição "na geladeira" da galeria. */
export const fridgeMagnets: Photo[] = [
  p.travel2, p.family3, p.pet5, p.kid2, p.couple4, p.travel5, p.moment4,
];

/** Fotoímãs da composição "decoração" da galeria. */
export const decorMagnets: Photo[] = [
  p.travel4, p.baby1, p.pet3, p.couple3, p.family4, p.travel6,
];

/** Fotoímãs sobrepostos à fotografia da seção "Sobre". */
export const aboutMagnets: Photo[] = [p.kid1, p.pet4];
