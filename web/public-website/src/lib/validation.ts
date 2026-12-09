import { z } from "zod";

// Official UK postcode pattern (supports SW1A 1AA, M1 1AE, EC1A 1BB, B33 8TH, etc.)
export const UK_POSTCODE_REGEX = /^(GIR\s?0AA|[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2})$/i;

// Validates UK mobile numbers starting with 07 or +44 7 (spaces/hyphens allowed before normalising)
export const UK_MOBILE_REGEX = /^(?:\+44\s?7\d{3}|07\d{3})[\s-]?\d{3}[\s-]?\d{3}$/;

export function normaliseUkPostcode(postcode: string): string {
  return postcode.trim().toUpperCase().replace(/\s+/g, " ");
}

export function isValidUkPostcode(postcode: string): boolean {
  return UK_POSTCODE_REGEX.test(normaliseUkPostcode(postcode));
}

export function extractOutwardCode(postcode: string): string {
  const cleaned = postcode.trim().toUpperCase().replace(/\s+/g, "");
  // Full UK postcode has a 3-character inward code at the end; outward code is everything before it
  if (cleaned.length >= 5 && UK_POSTCODE_REGEX.test(cleaned)) {
    return cleaned.slice(0, -3);
  }
  return postcode.trim().toUpperCase().split(/\s+/)[0] || "";
}

export const EXPERIENCE_LEVELS = [
  "complete-beginner",
  "some-experience",
  "test-ready",
  "international-licence",
  "refresher",
] as const;

export const PREFERRED_DAY_OPTIONS = [
  "Weekday Mornings",
  "Weekday Afternoons",
  "Weekday Evenings",
  "Weekends",
] as const;

export const bookingSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name (at least 2 characters)."),
  email: z.string().trim().email("Please enter a valid email address."),
  mobile: z
    .string()
    .trim()
    .regex(
      UK_MOBILE_REGEX,
      "Enter a valid UK mobile number (e.g. 07700 900123 or +44 7700 900123)."
    ),
  postcode: z
    .string()
    .trim()
    .refine(isValidUkPostcode, "Enter a valid UK postcode (e.g. SW1A 1AA)."),
  transmission: z.enum(["manual", "automatic"], {
    error: "Please select Manual or Automatic tuition.",
  }),
  experienceLevel: z.enum(EXPERIENCE_LEVELS, {
    error: "Please choose your current driving experience.",
  }),
  preferredDays: z.array(z.string()).min(1, "Select at least one preferred time slot."),
  message: z.string().trim().max(1000, "Message must be 1,000 characters or fewer.").optional(),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "You must agree to the Privacy Policy before submitting.",
  }),
  // Hidden honeypot field: human users leave this blank
  website: z.string().max(0).optional(),
});

export type BookingFormValues = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || UK_MOBILE_REGEX.test(val),
      "Enter a valid UK mobile number or leave blank."
    ),
  subject: z.string().trim().min(3, "Please enter a brief subject."),
  message: z.string().trim().min(10, "Please enter at least 10 characters."),
  privacyConsent: z.boolean().refine((val) => val === true, {
    message: "Please confirm you accept our Privacy Policy.",
  }),
  website: z.string().max(0).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
