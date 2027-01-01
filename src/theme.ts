export const BRAND = {
  navy: "#184d79",
  navyDark: "#0f2f4a",
  ice: "#E9F0F5",
  surface: "#F8FAFC",
  blue: "#2563EB",
  emerald: "#059669",
  amber: "#D97706",
  rose: "#E11D48",
  slate900: "#0F172A",
  slate700: "#334155",
  slate500: "#64748B",
  slate200: "#E2E8F0",
  white: "#FFFFFF",
} as const;

export const SCENE_SECONDS = {
  title: 4,
  intro: 26,
  quickProof: 35,
  enablement: 21,
  salesCollections: 28,
  adminControl: 36,
} as const;

export const TOTAL_SECONDS =
  SCENE_SECONDS.title +
  SCENE_SECONDS.intro +
  SCENE_SECONDS.quickProof +
  SCENE_SECONDS.enablement +
  SCENE_SECONDS.salesCollections +
  SCENE_SECONDS.adminControl;

export interface CaptionCue {
  startSec: number;
  endSec: number;
  text: string;
}

export const CAPTIONS: CaptionCue[] = [
  {
    startSec: 4.2,
    endSec: 10,
    text: "Previously, PSRs used the Marki tool just to send photos — with no link to itineraries, orders, offline queues, or detailing aids.",
  },
  {
    startSec: 10,
    endSec: 16,
    text: "DSMs had no live PSR location tracking, delayed call coverage visibility, and harder onboarding without a client masterlist.",
  },
  {
    startSec: 16,
    endSec: 22,
    text: "Admins faced manual spreadsheet re-encoding, no proof anomaly detection, and zero sync with Accounting.",
  },
  {
    startSec: 22,
    endSec: 30,
    text: "Now, ZyreMS Web App and Offline Mobile App turn every field action into a connected, real-time workflow.",
  },
  {
    startSec: 30.5,
    endSec: 45,
    text: "PSRs plan Monthly Itineraries, manage clients, and submit Quick Proofs for Attendance, Vehicle Mileage, Incidental Calls, and Call Coverage.",
  },
  {
    startSec: 45,
    endSec: 59.5,
    text: "Even in low-signal areas, the Offline App captures GPS and timestamped proofs and syncs automatically once connected.",
  },
  {
    startSec: 65,
    endSec: 86,
    text: "Reps also access Detailing Aids, Learning Materials, and a Masterlist of Doctors, Trade Outlets, and Hospitals — ideal for new PSRs and DSMs.",
  },
  {
    startSec: 86,
    endSec: 100,
    text: "Sales and Collections sync directly with Accounting, giving teams live visibility into Inventory, Orders, Deliveries, AR, and Collections.",
  },
  {
    startSec: 100,
    endSec: 114,
    text: "Inventory highlights expired and near-expiry batches, while approved Purchase Orders and Collections flow cleanly into Zyre Accounting.",
  },
  {
    startSec: 114,
    endSec: 129,
    text: "For DSMs and Admins only: Proof Authentication flags anomalies, Live Tracking monitors working-hour locations, and Video Meetings auto-send invites.",
  },
  {
    startSec: 129,
    endSec: 139,
    text: "Everything feeds into the Real-Time Dashboard and viewable, downloadable PDF and Excel reports — no manual consolidation required.",
  },
  {
    startSec: 139,
    endSec: 149.5,
    text: "From Marki photo uploads to complete operational clarity — ZyreMS Web and Offline App empower the entire Zyre Sales Team.",
  },
];
