export const SITE = {
  name: 'Deeniyat',
  legalName: 'Deeniyat',
  tagline: 'Pure attar, pure intention.',
  description:
    'Pure perfume oils from 3ml to 100ml — alcohol-free roll-on and oil spray — made for everyday wear. Delivered across Bangladesh with cash on delivery, bKash or free campus pickup at BUET and KUET.',
  url: 'https://www.deeniyatfrag.com',
  locale: 'en_BD',
  country: 'Bangladesh',
  serviceArea: 'Delivered across Bangladesh',
  campuses: 'Free pickup at BUET & KUET',
  currency: 'BDT',
  facebook: 'https://www.facebook.com/DEENIYAT.Official.25',
  facebookLabel: 'DEENIYAT on Facebook',
  instagram: 'https://www.instagram.com/deeniyat_fragrance/',
  instagramLabel: 'Deeniyat on Instagram',
  whatsapp: {
    display: '01522123642',
    intl: '8801522123642',
  },
  phoneAlt: {
    display: '01711308962',
    intl: '8801711308962',
  },
  bkash: {
    display: '01711125777',
    intl: '8801711125777',
  },
  orderEndpoint:
    (import.meta.env.VITE_ORDER_ENDPOINT as string | undefined) ??
    'https://script.google.com/macros/s/AKfycbzrv-bHUWmegmBrma1ttteG3bo3yfYWYJtwLMFYJiCke5Qm-q_sOqMSiJ4ds4US3_-nWg/exec',
} as const;

export const FOUNDERS = [
  {
    name: 'Shouhardo Mahmud',
    role: 'Founder & CEO',
    university: 'KUET — Electrical & Electronic Engineering',
    focus: '50% 38%',
    image: {
      src: '/media/team/shouhardo-640.webp',
      srcSet:
        '/media/team/shouhardo-400.webp 400w, /media/team/shouhardo-640.webp 640w, /media/team/shouhardo-1000.webp 1000w',
      width: 1000,
      height: 1000,
      alt: 'Shouhardo Mahmud, Founder and CEO of Deeniyat',
    },
    bio: 'Shouhardo looks after the products, the brand and the day-to-day running of Deeniyat. He studies Electrical & Electronic Engineering at KUET.',
  },
  {
    name: 'Meherab Hasan',
    role: 'Co-Founder',
    university: 'BUET — Urban & Regional Planning',
    focus: '50% 78%',
    image: {
      src: '/media/team/meherab-640.webp',
      srcSet:
        '/media/team/meherab-400.webp 400w, /media/team/meherab-640.webp 640w, /media/team/meherab-1000.webp 1000w',
      width: 1000,
      height: 1500,
      alt: 'Meherab Hasan, Co-Founder of Deeniyat',
    },
    bio: 'Meherab leads planning, partnerships and growth. He studies Urban & Regional Planning at BUET.',
  },
] as const;

export const STORY = {
  eyebrow: 'Our story',
  title: 'Two friends. One standard.',
  intro:
    'Deeniyat began with two school friends from Notre Dame College who kept coming back to the same question: why is it so hard to find an honest, alcohol-free attar that actually feels premium?',
  paragraphs: [
    'We grew up sharing benches and corridors in Dhaka. Life later took us to different campuses — one to KUET for engineering, the other to BUET for urban planning — but the conversation never really ended.',
    'We wanted to build the kind of fragrance brand we could recommend to our own families: alcohol-free oils, clear prices, real customer service and no exaggerated claims. Deeniyat is that promise, in a bottle.',
    'Every order is packed by us, confirmed on WhatsApp and delivered across Bangladesh. No accounts, no gimmicks, no fine print.',
  ],
  values: [
    {
      title: 'Purity first',
      text: 'Pure perfume oils, stored and packed with care. We only sell what we would wear ourselves.',
    },
    {
      title: 'Honest pricing',
      text: 'One price list, visible delivery charges and no surprise fees. If a combo can be cheaper, we say so.',
    },
    {
      title: 'Personal service',
      text: 'A real person confirms every order on WhatsApp. Ask us anything before or after you buy.',
    },
  ],
} as const;

export const FAQ = [
  {
    question: 'Is Deeniyat attar alcohol-free?',
    answer:
      'Our roll-on and oil spray are pure perfume oil with no alcohol. The perfume spray option (15ml and up) does contain alcohol, and it is clearly marked. If you have a specific sensitivity or ingredient question, message us on WhatsApp before ordering and we will help.',
  },
  {
    question: 'What is the difference between roll-on and spray?',
    answer:
      'Roll-on is the classic oil bottle and the default. Spray comes two ways: oil, for better projection and durability, or perfume, for finer droplets (contains alcohol, 15ml and up). In 3ml and 6ml a spray adds ৳30; for 15–100ml see the price on each attar page.',
  },
  {
    question: 'How long does an attar last?',
    answer:
      'Attar oils sit close to the skin. Longevity varies with the scent, your skin and the weather. As a guide, stronger ouds and musks tend to last longer than fresh aquatics. A 3ml bottle is a good way to try a scent before moving to 6ml.',
  },
  {
    question: 'How much is delivery?',
    answer:
      '৳60 inside Dhaka and ৳120 outside Dhaka. Pickup at BUET or KUET is free. We aim to deliver within 3 days inside Dhaka and within 5 days outside Dhaka; if we are late, the delivery charge is on us (not applicable during natural or human-made catastrophes).',
  },
  {
    question: 'How do I pay?',
    answer:
      'Cash on delivery, or bKash in advance. For bKash, send the exact total to 01711125777 and enter your sender number and TrxID in the order form. We verify the TrxID before dispatch.',
  },
  {
    question: 'Do I need an account?',
    answer:
      'No. There is no account, password or app. Tap Buy now, fill in your name, phone and address, and place the order. We confirm it on WhatsApp.',
  },
  {
    question: 'Can I order another amount or a scent that is not listed?',
    answer:
      'Yes. Most attars come in 3, 6, 15, 30, 50 and 100 ml on their page. For any other amount (choose "Other" in the size picker) or a scent that is not listed, message us on WhatsApp and we will confirm availability and price.',
  },
  {
    question: 'What if my parcel arrives damaged?',
    answer:
      'Message us with a photo as soon as you receive it. We will send you a fresh one in exchange for the damaged item, and the delivery charge for the exchange is on us.',
  },
  {
    question: 'Can I return an order?',
    answer:
      'If you choose to return a parcel, you only need to pay the delivery charge. If you paid in advance by bKash, the price of the attar is refunded to you. See the delivery page for the full policy.',
  },
  {
    question: 'Are you affiliated with Armani, Cool Water or other designer brands?',
    answer:
      'No. Some product names describe a familiar scent profile. Deeniyat is an independent Bangladeshi attar brand and is not affiliated with, endorsed by or connected to any designer fragrance house.',
  },
] as const;

export const POLICIES = [
  {
    title: 'Delivery promise',
    points: [
      'We aim to deliver within 3 days inside Dhaka and within 5 days outside Dhaka.',
      'If we miss that window, the delivery charge is complimentary from us (not applicable during natural or human-made catastrophes).',
      'Campus pickup at BUET and KUET is free.',
    ],
    note: 'The 3-day and 5-day promise does not apply during natural or human-made catastrophes, such as floods, cyclones, strikes or road blockades.',
  },
  {
    title: 'Damaged parcel',
    points: [
      'If your parcel arrives damaged, send us a photo and we will send you a fresh one in exchange for the damaged item.',
      'The delivery charge for the exchange is on us.',
    ],
  },
  {
    title: 'Returns',
    points: [
      'If you choose to return a parcel, you only pay the delivery charge.',
      'If you paid in advance by bKash, the price of the attar is refunded to you.',
      'Message us on WhatsApp with your order ID before sending anything back.',
    ],
  },
  {
    title: 'bKash payments',
    points: [
      'Send the exact order total to 01711125777.',
      'Enter the sender number and TrxID in the order form.',
      'We verify the TrxID before dispatch. If we cannot verify it, we will ask you on WhatsApp.',
    ],
  },
] as const;
