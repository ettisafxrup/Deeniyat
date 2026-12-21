import { SITE } from '../../data/site';
import type { OrderRecord } from './payload';

export const buildWhatsAppMessage = (order: OrderRecord): string => {
  const payment =
    order.paymentMethod === 'bKash'
      ? `বিকাশ (TrxID: ${order.trxId}, পাঠানো নম্বর: ${order.bkashSender})`
      : 'ক্যাশ অন ডেলিভারি';

  return [
    'আসসালামু আলাইকুম, আমি Deeniyat-এ একটি অর্ডার করেছি।',
    `অর্ডার আইডি: ${order.orderId}`,
    `নাম: ${order.name}`,
    `মোবাইল: ${order.phone}`,
    `ঠিকানা: ${order.address}`,
    `ডেলিভারি: ${order.deliveryName}`,
    ...order.lines.map((line) => `• ${line}`),
    `সাবটোটাল: ${order.subtotal} BDT`,
    order.discount ? `প্রোমো কোড ${order.promoCode}: −${order.discount} BDT` : '',
    `ডেলিভারি চার্জ: ${order.deliveryCharge} BDT`,
    `সর্বমোট: ${order.total} BDT`,
    `পেমেন্ট: ${payment}`,
    order.note ? `নোট: ${order.note}` : '',
  ]
    .filter(Boolean)
    .join('\n');
};

export const whatsappOrderLink = (order: OrderRecord): string =>
  `https://wa.me/${SITE.whatsapp.intl}?text=${encodeURIComponent(buildWhatsAppMessage(order))}`;

export const whatsappContactLink = (message = 'আসসালামু আলাইকুম, আমি Deeniyat সম্পর্কে জানতে চাই।'): string =>
  `https://wa.me/${SITE.whatsapp.intl}?text=${encodeURIComponent(message)}`;

export const whatsappProductLink = (name: string): string =>
  whatsappContactLink(`আসসালামু আলাইকুম, আমি ${name} সম্পর্কে জানতে চাই।`);
