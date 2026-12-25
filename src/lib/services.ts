export type ServiceId =
  | "structural-balance"
  | "metabolic-online"
  | "metabolic-gold"
  | "metabolic-platinum"
  | "training-40"
  | "training-60"
  | "custom-program"
  | "pemf";

export interface BookingService {
  id: ServiceId;
  name: string;
  durationMinutes: number;
  durationLabel: string;
  description: string;
}

export const BOOKING_SERVICES: BookingService[] = [
  {
    id: "structural-balance",
    name: "Structural Balance Screening",
    durationMinutes: 60,
    durationLabel: "1 hr",
    description:
      "A movement screening that finds imbalances and becomes the foundation of your program.",
  },
  {
    id: "metabolic-online",
    name: "Metabolic Mastery – Online Program",
    durationMinutes: 60,
    durationLabel: "1 hr",
    description:
      "Remote 90-day nutrition and training coaching for busy professionals and parents.",
  },
  {
    id: "metabolic-gold",
    name: "Metabolic Mastery – GOLD – In-Person",
    durationMinutes: 60,
    durationLabel: "1 hr",
    description:
      "In-person assessments, advanced hormonal and metabolic testing, and precision body composition analysis.",
  },
  {
    id: "metabolic-platinum",
    name: "Metabolic Mastery – PLATINUM – In-Person",
    durationMinutes: 60,
    durationLabel: "1 hr",
    description: "The in-person program with more frequent check-ins.",
  },
  {
    id: "training-40",
    name: "1 on 1 Training Session (40 min)",
    durationMinutes: 40,
    durationLabel: "40 min",
    description: "Customized strength and conditioning with Coach Marc.",
  },
  {
    id: "training-60",
    name: "1 on 1 Training Session (60 min)",
    durationMinutes: 60,
    durationLabel: "1 hr",
    description: "Customized strength and conditioning with Coach Marc.",
  },
  {
    id: "custom-program",
    name: "Custom Program Design",
    durationMinutes: 60,
    durationLabel: "1 hr",
    description:
      "A personalized program built from your structural balance screening and goals.",
  },
  {
    id: "pemf",
    name: "PEMF Therapy",
    durationMinutes: 20,
    durationLabel: "20 min",
    description: "Pulsed Electromagnetic Field therapy for clinical recovery.",
  },
];

export interface ProgramCard {
  id: string;
  title: string;
  description: string;
  bookingServiceId: ServiceId;
  badge?: string;
}

export const PROGRAMS: ProgramCard[] = [
  {
    id: "mm-online",
    title: "Metabolic Mastery — Online",
    description:
      "A 90-day metabolic and nutrition program with remote coaching and accountability for busy professionals and parents.",
    bookingServiceId: "metabolic-online",
    badge: "Online",
  },
  {
    id: "mm-gold",
    title: "Metabolic Mastery — GOLD",
    description:
      "Everything in the online program, plus in-person assessments, advanced hormonal and metabolic testing, and precision body composition analysis.",
    bookingServiceId: "metabolic-gold",
    badge: "In-person",
  },
  {
    id: "mm-platinum",
    title: "Metabolic Mastery — PLATINUM",
    description:
      "The in-person Metabolic Mastery program with more frequent check-ins and direct oversight.",
    bookingServiceId: "metabolic-platinum",
    badge: "In-person",
  },
  {
    id: "structural",
    title: "Structural Balance & Custom Design",
    description:
      "A proprietary structural balance screening to identify movement imbalances and prevent injuries — the foundation of every personalized program.",
    bookingServiceId: "structural-balance",
  },
  {
    id: "gbc",
    title: "GBC Group Training",
    description:
      "Train in a motivating group environment with expert coaching, personalized progressions, and science-based programming based on your structural balance screening.",
    bookingServiceId: "structural-balance",
  },
  {
    id: "one-on-one",
    title: "1-on-1 Strength Training",
    description:
      "Customized strength and conditioning programs built around your assessment.",
    bookingServiceId: "training-60",
  },
  {
    id: "pemf",
    title: "PEMF Therapy",
    description:
      "Pulsed Electromagnetic Field therapy — a clinical recovery service available at the centre.",
    bookingServiceId: "pemf",
  },
];

export const GOAL_CHIPS = [
  "Fat loss",
  "Energy",
  "Strength",
  "Hormonal health / menopause",
  "Body composition",
  "Something else",
] as const;

export type GoalChip = (typeof GOAL_CHIPS)[number];

export type ContactMethod = "instagram" | "email";
