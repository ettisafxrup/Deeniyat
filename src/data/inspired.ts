export type InspiredItem = {
  slug: string;
  inspiredBy: string;
  width: number;
  height: number;
  /** Where the bottle sits in the photo, so it stays in view when a card crops it. */
  focus: string;
};

export const INSPIRED_ITEMS: InspiredItem[] = [
  { slug: 'dior-sauvage', inspiredBy: 'Dior', width: 689, height: 861, focus: '25% 50%' },
  { slug: 'bleu-de-chanel', inspiredBy: 'Chanel', width: 860, height: 1075, focus: '50% 50%' },
  { slug: 'lattafa-khamrah', inspiredBy: 'Lattafa', width: 740, height: 925, focus: '75% 50%' },
];

export const inspiredImage = (item: InspiredItem) => ({
  src: `/media/inspired/${item.slug}-900.webp`,
  small: `/media/inspired/${item.slug}-480.webp`,
  srcSet: `/media/inspired/${item.slug}-480.webp 480w, /media/inspired/${item.slug}-900.webp ${item.width}w`,
});

/** One message, used on the Inspired page and in the welcome pop-up. */
export const INSPIRED_REQUEST_COPY = {
  title: "Can't find your perfume here?",
  text: 'We can prepare an inspired version of most popular perfumes, even ones not listed on our website. Message us on Facebook or WhatsApp with the perfume name and the amount you need, and we will confirm availability and price.',
  whatsappMessage: 'আসসালামু আলাইকুম, আমি একটি ইন্সপায়ার্ড পারফিউম অর্ডার করতে চাই। পারফিউমের নাম: ',
};
