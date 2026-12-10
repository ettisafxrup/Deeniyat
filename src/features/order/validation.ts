import { z } from 'zod';
import { DELIVERY_OPTIONS } from '../../data/catalog';
import { normalizeBdPhone } from '../../lib/phone';

const deliveryIds = DELIVERY_OPTIONS.map((option) => option.id) as [string, ...string[]];

export const orderFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, 'Please enter your full name.')
      .max(80, 'Please use a shorter name.'),
    phone: z
      .string()
      .trim()
      .min(1, 'Please enter your mobile number.')
      .refine((value) => normalizeBdPhone(value) !== null, {
        message: 'Enter a valid Bangladeshi number, for example 01XXXXXXXXX.',
      }),
    whatsappSame: z.boolean(),
    whatsapp: z.string().trim().optional(),
    address: z
      .string()
      .trim()
      .min(5, 'Please enter your delivery address.')
      .max(300, 'Please keep the address under 300 characters.'),
    deliveryArea: z.enum(deliveryIds, { message: 'Choose a delivery area.' }),
    paymentMethod: z.enum(['cod', 'bkash'], { message: 'Choose a payment method.' }),
    bkashSender: z.string().trim().optional(),
    trxId: z.string().trim().optional(),
    note: z.string().trim().max(300, 'Please keep the note under 300 characters.').optional(),
  })
  .superRefine((values, ctx) => {
    if (!values.whatsappSame) {
      if (!values.whatsapp || normalizeBdPhone(values.whatsapp) === null) {
        ctx.addIssue({
          code: 'custom',
          path: ['whatsapp'],
          message: 'Enter a valid WhatsApp number, for example 01XXXXXXXXX.',
        });
      }
    }

    if (values.paymentMethod === 'bkash') {
      if (!values.bkashSender || normalizeBdPhone(values.bkashSender) === null) {
        ctx.addIssue({
          code: 'custom',
          path: ['bkashSender'],
          message: 'Enter the bKash number you sent the money from.',
        });
      }
      if (!values.trxId || !/^[A-Za-z0-9]{8,14}$/.test(values.trxId.trim())) {
        ctx.addIssue({
          code: 'custom',
          path: ['trxId'],
          message: 'Enter a valid bKash TrxID, for example 8N7A6D5EE3.',
        });
      }
    }
  });

export type OrderFormValues = z.infer<typeof orderFormSchema>;

export type FieldErrors = Partial<Record<keyof OrderFormValues, string>>;
