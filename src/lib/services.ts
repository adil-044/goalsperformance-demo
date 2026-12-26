export type ServiceId =
  | "structural-balance"
  | "training-40"
  | "training-60"
  | "pemf"
  | "metabolic-online"
  | "metabolic-gold"
  | "metabolic-platinum"
  | "custom-program";

export type ServiceFormat = "Cambridge studio" | "Online" | "In-person · Cambridge";

export interface BookingService {
  id: ServiceId;
  name: string;
  durationMinutes: number;
  durationLabel: string;
  format: ServiceFormat;
  description: string;
  isOnline: boolean;
}

/** Exact Wix booking list names — order matches brief step 1. */
export const BOOKING_SERVICES: BookingService[] = [
  {
    id: "structural-balance",
    name: "Structural Balance Screening",
    durationMinutes: 60,
    durationLabel: "1 hr",
    format: "Cambridge studio",
    description:
      "A proprietary structural balance screening to identify movement imbalances and prevent injuries.",
    isOnline: false,
  },
  {
    id: "training-40",
    name: "1 on 1 Training Session (40 min)",
    durationMinutes: 40,
    durationLabel: "40 min",
    format: "Cambridge studio",
    description: "Customized strength and conditioning with Coach Marc.",
    isOnline: false,
  },
  {
    id: "training-60",
    name: "1 on 1 Training Session (60 min)",
    durationMinutes: 60,
    durationLabel: "1 hr",
    format: "Cambridge studio",
    description: "Customized strength and conditioning with Coach Marc.",
    isOnline: false,
  },
  {
    id: "pemf",
    name: "PEMF Therapy",
    durationMinutes: 20,
    durationLabel: "20 min",
    format: "Cambridge studio",
    description: "Pulsed Electromagnetic Field therapy — a clinical recovery service.",
    isOnline: false,
  },
  {
    id: "metabolic-online",
    name: "Metabolic Mastery - Online Program",
    durationMinutes: 60,
    durationLabel: "1 hr",
    format: "Online",
    description:
      "Personalized nutrition and training roadmap with remote coaching and accountability.",
    isOnline: true,
  },
  {
    id: "metabolic-gold",
    name: "Metabolic Mastery - GOLD - IN-PERSON",
    durationMinutes: 60,
    durationLabel: "1 hr",
    format: "In-person · Cambridge",
    description:
      "Everything in the online program, plus in-person assessments and precision body composition analysis.",
    isOnline: false,
  },
  {
    id: "metabolic-platinum",
    name: "Metabolic Mastery - PLATINUM - IN-PERSON",
    durationMinutes: 60,
    durationLabel: "1 hr",
    format: "In-person · Cambridge",
    description:
      "The program with accountability and frequent in-person and mobile check-ins.",
    isOnline: false,
  },
  {
    id: "custom-program",
    name: "Custom Program Design",
    durationMinutes: 60,
    durationLabel: "1 hr",
    format: "Cambridge studio",
    description:
      "A personalized program built from your structural balance screening and goals.",
    isOnline: false,
  },
];

export function getService(id: ServiceId): BookingService {
  const service = BOOKING_SERVICES.find((s) => s.id === id);
  if (!service) throw new Error(`Unknown service: ${id}`);
  return service;
}

export type ExplorerCategory = "all" | "90-day" | "assessment" | "recovery";

export type MetabolicTier = "online" | "gold" | "platinum";

export interface ExplorerItem {
  id: string;
  index: string;
  title: string;
  category: Exclude<ExplorerCategory, "all">;
  summary: string;
  image?: string;
  imageAlt?: string;
  /** Default / primary booking target */
  defaultServiceId: ServiceId;
  kind:
    | "metabolic"
    | "structural"
    | "training"
    | "gbc"
    | "pemf";
}

export const EXPLORER_ITEMS: ExplorerItem[] = [
  {
    id: "metabolic-mastery",
    index: "01",
    title: "Metabolic Mastery",
    category: "90-day",
    summary:
      "A 90-day metabolic and nutrition program that uses clinical data to break through fat loss and energy plateaus.",
    image: "/images/logo-metabolic-mastery.webp",
    imageAlt: "Metabolic Mastery program mark",
    defaultServiceId: "metabolic-online",
    kind: "metabolic",
  },
  {
    id: "structural-balance",
    index: "02",
    title: "Structural Balance Screening",
    category: "assessment",
    summary:
      "A proprietary structural balance screening to identify movement imbalances and prevent injuries — the foundation of every personalized program.",
    image: "/images/caliper-test.webp",
    imageAlt: "Caliper body composition assessment in the Cambridge studio",
    defaultServiceId: "structural-balance",
    kind: "structural",
  },
  {
    id: "one-on-one",
    index: "03",
    title: "1-on-1 Strength Training",
    category: "assessment",
    summary: "Customized strength and conditioning programs built around your assessment.",
    image: "/images/coach-barbell.webp",
    imageAlt: "Coach spotting an athlete at the barbell",
    defaultServiceId: "training-60",
    kind: "training",
  },
  {
    id: "gbc",
    index: "04",
    title: "GBC Group Training",
    category: "assessment",
    summary:
      "Train in a motivating group environment with expert coaching, personalized progressions, and science-based programming based on your structural balance screening and metabolic profile.",
    image: "/images/facility-banner.webp",
    imageAlt: "Goals Performance Centre specialty bars and facility banner",
    defaultServiceId: "structural-balance",
    kind: "gbc",
  },
  {
    id: "pemf",
    index: "05",
    title: "PEMF Therapy",
    category: "recovery",
    summary:
      "Pulsed Electromagnetic Field therapy — a clinical recovery service at the Cambridge studio.",
    defaultServiceId: "pemf",
    kind: "pemf",
  },
];

export const METABOLIC_TIER_CONTENT: Record<
  MetabolicTier,
  {
    label: string;
    serviceId: ServiceId;
    durationLabel: string;
    format: string;
    included: string[];
    idealFor?: string;
  }
> = {
  online: {
    label: "Online Program",
    serviceId: "metabolic-online",
    durationLabel: "1 hr",
    format: "Online",
    included: [
      "Personalized nutrition & training roadmap",
      "Hormonal and metabolic questionnaire analysis",
      "Remote coaching and accountability",
      "Progress tracking and adjustments",
      "Flexible online access",
    ],
    idealFor: "Ideal for busy professionals, parents and remote clients.",
  },
  gold: {
    label: "GOLD",
    serviceId: "metabolic-gold",
    durationLabel: "1 hr",
    format: "In-person",
    included: [
      "Everything in the online program",
      "In-person assessments and consultations",
      "Advanced hormonal and metabolic testing",
      "Precision body composition analysis",
      "Direct oversight from Coach Marc",
    ],
  },
  platinum: {
    label: "PLATINUM",
    serviceId: "metabolic-platinum",
    durationLabel: "1 hr",
    format: "In-person",
    included: [
      "The program with accountability and frequent in-person and mobile check-ins",
    ],
  },
};

export const GOAL_CHIPS = [
  "Fat loss",
  "Energy",
  "Strength",
  "Hormonal health / menopause",
  "Body composition",
  "Something else",
] as const;

export type GoalChip = (typeof GOAL_CHIPS)[number];

export const CHAPTERS = [
  {
    index: "01",
    title: "Start with a conversation",
    image: "/images/consultation-desk.webp",
    imageAlt: "Consultation at a desk with Coach Marc",
    body: "Pick the service that fits and book a time. Meet Coach Marc in Cambridge, or start Metabolic Mastery online.",
  },
  {
    index: "02",
    title: "Measure where you are",
    image: "/images/caliper-test.webp",
    imageAlt: "Caliper skinfold measurement during an assessment",
    body: "Structural Balance Screening looks at movement imbalances. GOLD in-person Metabolic Mastery includes in-person assessments and precision body composition analysis.",
  },
  {
    index: "03",
    title: "Understand your plan",
    image: "/images/digestive-chart.webp",
    imageAlt: "Coach Marc explaining a digestive-system chart",
    body: "Metabolic Mastery is a 90-day metabolic and nutrition program. The online program includes a personalized nutrition and training roadmap and hormonal and metabolic questionnaire analysis.",
  },
  {
    index: "04",
    title: "Train and adjust",
    image: "/images/coach-barbell.webp",
    imageAlt: "Coach guiding strength training at the barbell",
    body: "Follow customized strength and conditioning, with progress tracking and adjustments through Metabolic Mastery.",
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: "Where are you?",
    a: "Cambridge, ON (Hespeler), serving Waterloo Region. Street address: 231 Shearson Cres, Cambridge, ON N1T 1J5.",
  },
  {
    q: "Is Metabolic Mastery available online?",
    a: "Yes. Metabolic Mastery includes an Online Program, plus GOLD and PLATINUM in person.",
  },
  {
    q: "How long are sessions?",
    a: "Structural Balance Screening, Custom Program Design, and Metabolic Mastery sessions are listed as 1 hr. 1-on-1 training is available as 40 min or 60 min. PEMF Therapy is 20 min.",
  },
  {
    q: "What are your hours?",
    a: "Mon–Thu 6 a.m.–5 p.m. Sunday closed.",
  },
  {
    q: "Is this booking real?",
    a: "No — this is a demo booking. No real appointment is sent, and nothing leaves this browser.",
  },
] as const;
