import { z } from 'zod';
import { DELIVERY_OPTIONS } from '../../data/catalog';
import { normalizeBdPhone } from '../../lib/phone';

const deliveryIds = DELIVERY_OPTIONS.map((option) => option.id) as [string, ...string[]];

export const orderFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'আপনার পূর্ণ নাম লিখুন। (Please enter your full name.)')
      .max(80, 'নামটি একটু ছোট করে লিখুন। (Please use a shorter name.)'),
    phone: z
      .string()
      .trim()
      .min(1, 'আপনার মোবাইল নম্বর লিখুন। (Please enter your mobile number.)')
      .refine((value) => normalizeBdPhone(value) !== null, {
        message: 'সঠিক মোবাইল নম্বর দিন, যেমন 01XXXXXXXXX। (Enter a valid Bangladeshi number.)',
      }),
    whatsappSame: z.boolean(),
    whatsapp: z.string().trim().optional(),
    address: z
      .string()
      .trim()
      .min(5, 'ডেলিভারির ঠিকানা লিখুন। (Please enter your delivery address.)')
      .max(300, 'ঠিকানা ৩০০ অক্ষরের মধ্যে লিখুন। (Keep the address under 300 characters.)'),
    deliveryArea: z.enum(deliveryIds, { message: 'ডেলিভারি এরিয়া বেছে নিন। (Choose a delivery area.)' }),
    paymentMethod: z.enum(['cod', 'bkash'], { message: 'পেমেন্টের উপায় বেছে নিন। (Choose a payment method.)' }),
    bkashSender: z.string().trim().optional(),
    trxId: z.string().trim().optional(),
    note: z.string().trim().max(300, 'নোটটি ৩০০ অক্ষরের মধ্যে লিখুন। (Keep the note under 300 characters.)').optional(),
  })
  .superRefine((values, ctx) => {
    if (!values.whatsappSame) {
      if (!values.whatsapp || normalizeBdPhone(values.whatsapp) === null) {
        ctx.addIssue({
          code: 'custom',
          path: ['whatsapp'],
          message: 'সঠিক হোয়াটসঅ্যাপ নম্বর দিন, যেমন 01XXXXXXXXX। (Enter a valid WhatsApp number.)',
        });
      }
    }

    if (values.paymentMethod === 'bkash') {
      if (!values.bkashSender || normalizeBdPhone(values.bkashSender) === null) {
        ctx.addIssue({
          code: 'custom',
          path: ['bkashSender'],
          message: 'যে বিকাশ নম্বর থেকে টাকা পাঠিয়েছেন সেটি লিখুন। (Enter the bKash number you sent from.)',
        });
      }
      if (!values.trxId || !/^[A-Za-z0-9]{8,14}$/.test(values.trxId.trim())) {
        ctx.addIssue({
          code: 'custom',
          path: ['trxId'],
          message: 'সঠিক বিকাশ TrxID দিন, যেমন 8N7A6D5EE3। (Enter a valid bKash TrxID.)',
        });
      }
    }
  });

export type OrderFormValues = z.infer<typeof orderFormSchema>;

export type FieldErrors = Partial<Record<keyof OrderFormValues, string>>;
