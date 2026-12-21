import {
  DELIVERY_OPTIONS,
  getLineSubtitle,
  getLineTitle,
  getLineUnitPrice,
} from '../../data/catalog';
import { promoDiscount, type Promo } from '../../data/promos';
import type { CartLine } from '../../data/types';
import { formatBdtLong, formatDate } from '../../lib/format';
import { makeOrderId } from '../../lib/ids';
import { normalizeBdPhone } from '../../lib/phone';
import type { OrderFormValues } from './validation';

export type OrderRecord = {
  orderId: string;
  name: string;
  phone: string;
  whatsappNumber: string;
  address: string;
  deliveryName: string;
  deliveryCharge: number;
  lines: string[];
  subtotal: number;
  promoCode: string;
  discount: number;
  total: number;
  paymentMethod: 'Cash on Delivery' | 'bKash';
  paymentStatus: string;
  trxId: string;
  bkashSender: string;
  note: string;
  createdAt: string;
};

export type OrderPayload = {
  orderId: string;
  customerName: string;
  customerPhone: string;
  whatsappNumber: string;
  deliveryAddress: string;
  deliveryArea: string;
  deliveryCharge: number;
  items: string;
  subtotal: number;
  promoCode: string;
  discount: number;
  grandTotal: number;
  paymentMethod: string;
  paymentStatus: string;
  bkashSender: string;
  trxId: string;
  specialInstruction: string;
  orderDate: string;
  source: string;
};

export type BuiltOrder = {
  payload: OrderPayload;
  record: OrderRecord;
};

export const getOrderLineText = (line: CartLine): string =>
  `${getLineTitle(line)} (${getLineSubtitle(line)}) × ${line.quantity}`;

export const getOrderSubtotal = (lines: CartLine[]): number =>
  lines.reduce((sum, line) => sum + getLineUnitPrice(line) * line.quantity, 0);

export const buildOrder = (
  values: OrderFormValues,
  lines: CartLine[],
  promo: Promo | null = null,
): BuiltOrder => {
  const delivery =
    DELIVERY_OPTIONS.find((option) => option.id === values.deliveryArea) ??
    DELIVERY_OPTIONS[0];
  const phone = normalizeBdPhone(values.phone);
  const whatsapp = normalizeBdPhone(values.whatsappSame ? values.phone : values.whatsapp ?? '');
  const whatsappLink = whatsapp ? `https://wa.me/${whatsapp.intl}` : '';
  const bkashSender = values.bkashSender ? normalizeBdPhone(values.bkashSender) : null;
  const subtotal = getOrderSubtotal(lines);
  const discount = promo ? promoDiscount(promo, subtotal) : 0;
  const total = subtotal - discount + delivery.charge;
  const orderId = makeOrderId();
  const itemLines = lines.map(getOrderLineText);
  const isBkash = values.paymentMethod === 'bkash';

  const record: OrderRecord = {
    orderId,
    name: values.name.trim(),
    phone: phone?.local ?? values.phone.trim(),
    whatsappNumber: whatsappLink,
    address: values.address.trim(),
    deliveryName: `${delivery.label} (${delivery.labelBn})`,
    deliveryCharge: delivery.charge,
    lines: itemLines,
    subtotal,
    promoCode: promo?.code ?? '',
    discount,
    total,
    paymentMethod: isBkash ? 'bKash' : 'Cash on Delivery',
    paymentStatus: isBkash ? 'bKash — verify TrxID' : 'Cash on Delivery',
    trxId: isBkash ? (values.trxId ?? '').trim().toUpperCase() : '',
    bkashSender: isBkash ? (bkashSender?.local ?? '') : '',
    note: values.note?.trim() ?? '',
    createdAt: formatDate(),
  };

  const payload: OrderPayload = {
    orderId: record.orderId,
    customerName: record.name,
    customerPhone: record.phone,
    whatsappNumber: record.whatsappNumber,
    deliveryAddress: record.address,
    deliveryArea: record.deliveryName,
    deliveryCharge: record.deliveryCharge,
    items: record.lines.join(' | '),
    subtotal: record.subtotal,
    promoCode: record.promoCode,
    discount: record.discount,
    grandTotal: record.total,
    paymentMethod: record.paymentMethod,
    paymentStatus: record.paymentStatus,
    bkashSender: record.bkashSender,
    trxId: record.trxId,
    specialInstruction: record.note,
    orderDate: record.createdAt,
    source: 'website',
  };

  return { payload, record };
};

export const describeOrderTotal = (record: OrderRecord): string =>
  `${formatBdtLong(record.total)} (${record.lines.length} item${record.lines.length === 1 ? '' : 's'})`;
