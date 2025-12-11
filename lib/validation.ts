import { z } from 'zod';

// Membership registration schema
export const membershipSchema = z.object({
  fullName: z.string().min(2, 'שם מלא חייב להכיל לפחות 2 תווים').max(100, 'שם מלא לא יכול להיות יותר מ-100 תווים'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  selfDeclarationConfirmed: z.boolean().refine((val) => val === true, {
    message: 'יש לאשר את הצהרת הוותק במפא״ת',
  }),
  optionalMessage: z.string().max(500, 'הודעה לא יכולה להיות יותר מ-500 תווים').optional(),
  captchaToken: z.string().min(1, 'יש להשלים את ה-CAPTCHA'),
});

export type MembershipFormData = z.infer<typeof membershipSchema>;

// Contact form schema
export const contactSchema = z.object({
  name: z.string().min(2, 'שם חייב להכיל לפחות 2 תווים'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  subject: z.string().max(200, 'נושא לא יכול להיות יותר מ-200 תווים').optional(),
  message: z.string().min(10, 'הודעה חייבת להכיל לפחות 10 תווים').max(2000, 'הודעה לא יכולה להיות יותר מ-2000 תווים'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// Support form schema
export const supportSchema = z.object({
  name: z.string().min(2, 'שם חייב להכיל לפחות 2 תווים'),
  email: z.string().email('כתובת אימייל לא תקינה'),
  type: z.enum(['donation', 'sponsorship', 'collaboration']),
  message: z.string().max(1000, 'הודעה לא יכולה להיות יותר מ-1000 תווים').optional(),
});

export type SupportFormData = z.infer<typeof supportSchema>;

