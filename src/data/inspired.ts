export type InspiredItem = {
  /** Image file name in /media/inspired. */
  image: string;
  name: string;
  /** Catalog slug, when the scent can be ordered on its own page. */
  attarSlug?: string;
  /** Only where we are sure which perfume house it follows. */
  inspiredBy?: string;
  width: number;
  height: number;
  /** Large photos also have a 640 px copy. */
  hasSmall?: boolean;
};

export const INSPIRED_ITEMS: InspiredItem[] = [
  { image: 'dior-sauvage', name: 'Dior Sauvage', attarSlug: 'dior-sauvage', inspiredBy: 'Dior', width: 539, height: 448 },
  { image: 'bleu-de-chanel', name: 'Bleu de Chanel', attarSlug: 'bleu-de-chanel', inspiredBy: 'Chanel', width: 540, height: 526 },
  { image: 'creed', name: 'Creed', attarSlug: 'creed', inspiredBy: 'Creed', width: 1200, height: 1200, hasSmall: true },
  { image: 'lattafa-khamrah', name: 'Lattafa Khamrah', attarSlug: 'lattafa-khamrah', inspiredBy: 'Lattafa', width: 1086, height: 1448, hasSmall: true },
  { image: 'hawas-ice', name: 'Hawas Ice', attarSlug: 'hawas-ice', inspiredBy: 'Rasasi', width: 540, height: 462 },
  { image: 'ahsas-al-arabian', name: 'Ehsas Al Arabia', attarSlug: 'ahsas-al-arabian', width: 539, height: 462 },
  { image: 'cool-water', name: 'Cool Water', attarSlug: 'cool-water', inspiredBy: 'Davidoff', width: 1086, height: 1448, hasSmall: true },
  { image: 'vampire-blood', name: 'Vampire Blood', attarSlug: 'vampire-blood', width: 540, height: 448 },
  { image: 'fire', name: 'Hawas Fire', attarSlug: 'hawas-fire', inspiredBy: 'Rasasi', width: 539, height: 526 },
];

export const INSPIRED_GROUP = {
  src: '/media/inspired/group.webp',
  srcSet: '/media/inspired/group-800.webp 800w, /media/inspired/group.webp 1448w',
  width: 1448,
  height: 1025,
};

export const inspiredImage = (item: InspiredItem) => ({
  src: `/media/inspired/${item.image}.webp?v=2027-01-01`,
  srcSet: item.hasSmall
    ? `/media/inspired/${item.image}-640.webp?v=2027-01-01 640w, /media/inspired/${item.image}.webp?v=2027-01-01 ${item.width}w`
    : undefined,
});

/** One message, used on the Inspired page and in the welcome pop-up. */
export const INSPIRED_REQUEST_COPY = {
  title: "Can't find your perfume here?",
  text: 'We can prepare an inspired version of most popular perfumes, even ones not listed on our website. Message us on Facebook or WhatsApp with the perfume name and the amount you need, and we will confirm availability and price.',
  whatsappMessage: 'আসসালামু আলাইকুম, আমি একটি ইন্সপায়ার্ড পারফিউম অর্ডার করতে চাই। পারফিউমের নাম: ',
};
