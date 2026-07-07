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
  // Populated at submit time via reCAPTCHA v3, not a visible field.
  captchaToken: z.string().optional(),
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

// Post schema for admin
export const postSchema = z.object({
  title: z.string().min(1, 'כותרת חובה').max(200, 'כותרת לא יכולה להיות יותר מ-200 תווים'),
  content: z.string().min(1, 'תוכן חובה'),
  excerpt: z.string().max(500, 'תקציר לא יכול להיות יותר מ-500 תווים').optional(),
  imageUrl: z.string().url('כתובת תמונה לא תקינה').optional().or(z.literal('')),
  category: z.string().max(100, 'קטגוריה לא יכולה להיות יותר מ-100 תווים').optional(),
  tags: z.array(z.string()).optional(),
  isPublished: z.boolean().optional(),
  // Accept both ISO datetimes (API) and datetime-local (admin UI), or empty string.
  publishedAt: z
    .union([
      z.string().datetime(),
      z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'תאריך פרסום לא תקין'),
      z.literal(''),
    ])
    .optional(),
});

export type PostFormData = z.infer<typeof postSchema>;

// Event schema for admin
export const eventSchema = z.object({
  title: z.string().min(1, 'כותרת חובה').max(200, 'כותרת לא יכולה להיות יותר מ-200 תווים'),
  description: z.string().optional(),
  // Accept both ISO datetimes (API) and datetime-local (admin UI)
  startDate: z.union([
    z.string().datetime(),
    z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'תאריך התחלה לא תקין'),
  ]),
  // Accept ISO, datetime-local, or empty string
  endDate: z
    .union([
      z.string().datetime(),
      z.string().regex(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/, 'תאריך סיום לא תקין'),
      z.literal(''),
    ])
    .optional(),
  location: z.string().max(200, 'מיקום לא יכול להיות יותר מ-200 תווים').optional(),
  maxRegistrations: z.number().int().positive('מספר רשומים מקסימלי חייב להיות מספר חיובי').optional(),
  isPublic: z.boolean().optional(),
  imageUrl: z.string().url('כתובת תמונה לא תקינה').optional().or(z.literal('')),
});

export type EventFormData = z.infer<typeof eventSchema>;

// Gallery schema for admin
export const gallerySchema = z.object({
  title: z.string().min(1, 'כותרת חובה').max(200, 'כותרת לא יכולה להיות יותר מ-200 תווים'),
  description: z.string().optional(),
  coverImage: z.string().url('כתובת תמונה לא תקינה').optional().or(z.literal('')),
  isPublic: z.boolean().optional(),
});

export type GalleryFormData = z.infer<typeof gallerySchema>;

