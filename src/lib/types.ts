export type UserRole = "admin" | "staff" | "player";

export type EventStatus = "draft" | "published" | "cancelled" | "past";

export type RegistrationType = "individual" | "team";

export type RegistrationStatus = "pending" | "confirmed" | "waitlisted" | "cancelled";

export type InquiryStatus = "new" | "contacted" | "in_talks" | "partnered" | "declined";

export const TRIVIA_CATEGORIES = [
  "General Knowledge",
  "Music & Pop Culture",
  "Movies & TV",
  "Sports",
  "Pakistani Culture",
  "Harry Potter & Fandom",
  "Special Themed Nights",
] as const;

export type TriviaCategory = (typeof TRIVIA_CATEGORIES)[number];

export const LAHORE_AREAS = [
  "Gulberg",
  "DHA",
  "Johar Town",
  "Model Town",
  "Mall Road",
  "Bahria Town",
  "Cavalry Ground",
  "Garden Town",
] as const;

export interface EventFAQ {
  question: string;
  answer: string;
}

export interface Venue {
  id: string;
  name: string;
  area: string;
  address: string;
  mapEmbedUrl: string;
  mapLink: string;
  capacity: number;
  instagram: string;
  contact: string;
  isDemo: boolean;
  createdAt: string;
}

export interface TriviaEvent {
  id: string;
  slug: string;
  title: string;
  theme: string;
  category: string;
  description: string;
  venueId: string;
  startTime: string; // ISO string (UTC), displayed in Asia/Karachi
  durationMinutes: number;
  pricePkr: number;
  priceLabel: string;
  capacity: number;
  teamSizeMin: number;
  teamSizeMax: number;
  imageUrl: string;
  faqs: EventFAQ[];
  cancellationPolicy: string;
  status: EventStatus;
  isDemo: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EnrichedEvent extends TriviaEvent {
  venue: Venue | null;
  confirmedSeats: number;
  pendingSeats: number;
  spotsRemaining: number;
  availabilityLabel: string;
  availabilityTone: "open" | "low" | "full" | "cancelled";
}

export interface Registration {
  id: string;
  eventId: string;
  fullName: string;
  email: string;
  whatsapp: string;
  registrationType: RegistrationType;
  teamName: string;
  participantCount: number;
  status: RegistrationStatus;
  adminNotes: string;
  createdAt: string;
}

export interface PartnershipInquiry {
  id: string;
  cafeName: string;
  contactPerson: string;
  email: string;
  whatsapp: string;
  location: string;
  instagram: string;
  capacity: string;
  message: string;
  status: InquiryStatus;
  notes: string;
  createdAt: string;
}

export interface PrivateEventInquiry {
  id: string;
  name: string;
  organization: string;
  email: string;
  whatsapp: string;
  eventType: string;
  headcount: string;
  preferredDate: string;
  location: string;
  message: string;
  status: InquiryStatus;
  notes: string;
  createdAt: string;
}

export interface LeaderboardEntry {
  id: string;
  eventId: string | null;
  eventLabel: string;
  teamName: string;
  score: number;
  month: string; // YYYY-MM
  isDemo: boolean;
  createdAt: string;
}

export interface DatabaseSchema {
  venues: Venue[];
  events: TriviaEvent[];
  registrations: Registration[];
  partnershipInquiries: PartnershipInquiry[];
  privateEventInquiries: PrivateEventInquiry[];
  leaderboard: LeaderboardEntry[];
}
