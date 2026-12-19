import { z } from "zod";

/**
 * Accepts Pakistani mobile formats such as:
 *   +92 300 1234567
 *   +923001234567
 *   0300-1234567
 *   03001234567
 *   923001234567
 */
export const PK_PHONE_REGEX = /^(?:\+92|92|0)?\s*3\d{2}[\s-]?\d{7}$/;

export function normalizePkPhone(input: string): string {
  const digits = input.replace(/[^\d]/g, "");
  if (digits.startsWith("923") && digits.length === 12) return `+${digits}`;
  if (digits.startsWith("03") && digits.length === 11) return `+92${digits.slice(1)}`;
  if (digits.startsWith("3") && digits.length === 10) return `+92${digits}`;
  return input.trim();
}

export const pkPhoneSchema = z
  .string()
  .trim()
  .min(10, "Enter a valid Pakistani WhatsApp number (e.g. +92 300 1234567).")
  .refine((val) => PK_PHONE_REGEX.test(val.trim()), {
    message: "Use a valid Pakistani mobile number (e.g. +92 300 1234567 or 0300 1234567).",
  })
  .transform(normalizePkPhone);

export const registrationSchema = z
  .object({
    eventId: z.string().min(1),
    fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
    email: z.string().trim().email("Please enter a valid email address.").max(120),
    whatsapp: pkPhoneSchema,
    registrationType: z.enum(["individual", "team"]),
    teamName: z.string().trim().max(80).optional().default(""),
    participantCount: z.coerce.number().int().min(1).max(20),
    website: z.string().optional().default(""), // honeypot
  })
  .superRefine((data, ctx) => {
    if (data.registrationType === "team" && data.teamName.trim().length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["teamName"],
        message: "Enter your team name so we can call it out on stage.",
      });
    }
  });

export const partnershipInquirySchema = z.object({
  cafeName: z.string().trim().min(2, "Enter your cafe or venue name.").max(120),
  contactPerson: z.string().trim().min(2, "Enter your name.").max(100),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  whatsapp: pkPhoneSchema,
  location: z.string().trim().min(2, "Share your area or address in Lahore.").max(200),
  instagram: z.string().trim().max(120).optional().default(""),
  capacity: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().max(1200).optional().default(""),
  website: z.string().optional().default(""), // honeypot
});

export const privateEventInquirySchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100),
  organization: z.string().trim().max(120).optional().default(""),
  email: z.string().trim().email("Enter a valid email address.").max(120),
  whatsapp: pkPhoneSchema,
  eventType: z.string().trim().min(2, "Select an event type.").max(80),
  headcount: z.string().trim().min(1, "Estimate your guest count.").max(40),
  preferredDate: z.string().trim().max(60).optional().default(""),
  location: z.string().trim().max(160).optional().default(""),
  message: z.string().trim().max(1200).optional().default(""),
  website: z.string().optional().default(""), // honeypot
});

export const venueInputSchema = z.object({
  name: z.string().trim().min(2).max(120),
  area: z.string().trim().min(2).max(80),
  address: z.string().trim().min(4).max(240),
  mapEmbedUrl: z.string().trim().max(600).optional().default(""),
  mapLink: z.string().trim().max(300).optional().default(""),
  capacity: z.coerce.number().int().min(5).max(2000),
  instagram: z.string().trim().max(120).optional().default(""),
  contact: z.string().trim().max(120).optional().default(""),
  isDemo: z.boolean().optional().default(false),
});

export const eventInputSchema = z.object({
  title: z.string().trim().min(3).max(120),
  slug: z.string().trim().max(140).optional(),
  theme: z.string().trim().min(2).max(120),
  category: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10).max(2500),
  venueId: z.string().trim().min(1),
  startTime: z.string().trim().min(10),
  durationMinutes: z.coerce.number().int().min(30).max(480).default(150),
  pricePkr: z.coerce.number().int().min(0).max(50000),
  priceLabel: z.string().trim().min(2).max(40).default("per person"),
  capacity: z.coerce.number().int().min(4).max(1000),
  teamSizeMin: z.coerce.number().int().min(1).max(20).default(1),
  teamSizeMax: z.coerce.number().int().min(1).max(20).default(6),
  imageUrl: z.string().trim().min(1).default("/images/event-general.png"),
  cancellationPolicy: z
    .string()
    .trim()
    .max(500)
    .default(
      "Full refund or credit toward another TukkaTrivia night if cancelled via WhatsApp at least 24 hours before start time."
    ),
  status: z.enum(["draft", "published", "cancelled", "past"]).default("draft"),
  isDemo: z.boolean().optional().default(false),
});

export const leaderboardInputSchema = z.object({
  eventId: z.string().nullable().optional().default(null),
  eventLabel: z.string().trim().min(2).max(120),
  teamName: z.string().trim().min(2).max(80),
  score: z.coerce.number().int().min(0).max(1000),
  month: z.string().trim().regex(/^\d{4}-\d{2}$/, "Use YYYY-MM format."),
  isDemo: z.boolean().optional().default(false),
});
