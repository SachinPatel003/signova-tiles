import { z } from 'zod';

export const enquiryRoleValues = ['Dealer', 'Architect', 'Homeowner'] as const;

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone or WhatsApp number.')
    .max(20, 'Phone number must be 20 characters or fewer.')
    .regex(/^[+\d\s()-]+$/, 'Phone number may contain only digits, spaces, +, -, and parentheses.'),
  city: z
    .string()
    .trim()
    .min(2, 'Please enter your city.')
    .max(80, 'City must be 80 characters or fewer.'),
  role: z.enum(enquiryRoleValues, {
    message: 'Please select your role.',
  }),
  message: z
    .string()
    .trim()
    .max(1500, 'Message must be 1500 characters or fewer.')
    .optional()
    .default(''),
});

export type EnquiryFormInput = z.input<typeof enquirySchema>;
export type EnquiryFormValues = z.output<typeof enquirySchema>;
