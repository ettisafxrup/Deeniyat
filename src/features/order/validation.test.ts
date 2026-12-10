import { describe, expect, it } from 'vitest';
import { orderFormSchema } from './validation';

const valid = {
  name: 'Ayesha Rahman',
  phone: '01712345678',
  whatsappSame: true,
  whatsapp: '',
  address: 'House 4, Road 7, Dhanmondi, Dhaka',
  deliveryArea: 'inside-dhaka',
  paymentMethod: 'cod' as const,
  bkashSender: '',
  trxId: '',
  note: '',
};

describe('order form', () => {
  it('accepts a valid cash-on-delivery order', () => {
    const result = orderFormSchema.safeParse(valid);
    expect(result.success).toBe(true);
  });

  it('requires a WhatsApp number when it differs from the phone', () => {
    const result = orderFormSchema.safeParse({ ...valid, whatsappSame: false, whatsapp: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === 'whatsapp')).toBe(true);
    }
  });

  it('requires sender and TrxID for bKash', () => {
    const result = orderFormSchema.safeParse({
      ...valid,
      paymentMethod: 'bkash',
      bkashSender: '01712345678',
      trxId: 'ABC',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === 'trxId')).toBe(true);
    }
  });

  it('accepts a valid bKash transaction', () => {
    const result = orderFormSchema.safeParse({
      ...valid,
      paymentMethod: 'bkash',
      bkashSender: '01712345678',
      trxId: '8N7A6D5EE3',
    });
    expect(result.success).toBe(true);
  });

  it('rejects an unknown delivery area', () => {
    const result = orderFormSchema.safeParse({ ...valid, deliveryArea: 'mars' });
    expect(result.success).toBe(false);
  });
});
