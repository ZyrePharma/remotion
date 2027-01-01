export interface TutorialStep {
  title: string;
  detail: string;
  uiPreview: string[];
}

export interface TutorialConfig {
  id: string;
  number: string;
  title: string;
  roleBadge: string;
  summary: string;
  durationSec: number;
  steps: TutorialStep[];
}

export const TUTORIALS: TutorialConfig[] = [
  {
    id: "TutorialQuickProof",
    number: "01",
    title: "How to Submit Quick Proof",
    roleBadge: "PSR / DSM / FSM / NSM",
    summary: "Capture verified camera or signature proof with GPS & timestamp — online or offline.",
    durationSec: 24,
    steps: [
      {
        title: "Open Add Proof",
        detail: "Click Add Proof in the top header (desktop) or tap the camera button (mobile).",
        uiPreview: ["Header: + Add Proof", "Mobile FAB: Camera Icon", "Opens Quick Proof Capture"],
      },
      {
        title: "Select Proof Type",
        detail: "Choose Attendance, Visit, Incidental Call, Field Activity, Odometer, Purchase Order, or Collection.",
        uiPreview: ["Attendance • Visit", "Incidental • Field Activity", "Odometer • PO • Collection"],
      },
      {
        title: "Capture Photo or Signature",
        detail: "Take a live photo or draw a signature — GPS coordinates and timestamp are attached automatically.",
        uiPreview: ["GPS Locked & Timestamped", "Works Offline (Queued)", "Preview Before Proceeding"],
      },
      {
        title: "Complete Details & Submit",
        detail: "Fill in the form fields below the proof preview and tap Submit.",
        uiPreview: ["Select Client / Details", "Tap Submit", "Saved & Synced ✓"],
      },
    ],
  },
  {
    id: "TutorialAttendanceMileage",
    number: "02",
    title: "How to Log Attendance & Vehicle Mileage",
    roleBadge: "PSR / DSM",
    summary: "Record daily Time In / Time Out and odometer readings for accurate mileage reports.",
    durationSec: 24,
    steps: [
      {
        title: "Open Quick Proof → Attendance",
        detail: "Select Attendance; the system automatically detects Time In or Time Out for today.",
        uiPreview: ["Mode: Attendance", "Auto: Time In / Time Out", "Front Camera Ready"],
      },
      {
        title: "Capture Selfie & Location",
        detail: "Take a clear selfie — date, time, and GPS location are watermarked automatically.",
        uiPreview: ["Selfie Captured", "GPS & Timestamp Locked", "Tap Submit"],
      },
      {
        title: "Switch to Odometer for Mileage",
        detail: "Select Odometer in Quick Proof and capture a photo of your vehicle's odometer.",
        uiPreview: ["Mode: Odometer", "Capture Dashboard Reading", "Enter Current Odometer"],
      },
      {
        title: "Auto-Calculate Distance",
        detail: "ZyreMS calculates distance from your last checkpoint and feeds Vehicle Mileage Form 2021-04.",
        uiPreview: ["Previous: 42,110 km", "Current: 42,168 km (+58 km)", "Ready for Form 2021-04 ✓"],
      },
    ],
  },
  {
    id: "TutorialItineraryClients",
    number: "03",
    title: "How to Create Itineraries & Manage Clients",
    roleBadge: "PSR / DSM",
    summary: "Plan Monthly Itineraries, Daily Call Plans, and keep your territory client list updated.",
    durationSec: 24,
    steps: [
      {
        title: "Open Monthly Itinerary",
        detail: "Go to My Fieldworks → Monthly Itinerary to plan your clinic and outlet visits for the month.",
        uiPreview: ["Sidebar: My Fieldworks", "Monthly Itinerary", "Assign Dates & Accounts"],
      },
      {
        title: "Check Daily Call Plan",
        detail: "Use Daily Call Plan each morning to view scheduled Doctors and Trade Outlets.",
        uiPreview: ["Daily Call Plan", "Today's Scheduled Calls", "Quick Visit Launch"],
      },
      {
        title: "Browse Official Clients",
        detail: "Open Clients → Official to view all approved Doctors and Trade Outlets in your area.",
        uiPreview: ["Clients → Official", "Search by Name / Territory", "View Client Details"],
      },
      {
        title: "Submit New or Fix Rejected Clients",
        detail: "Add new clients under Submitted, or check Rejected remarks to update and resubmit.",
        uiPreview: ["Clients → Submitted", "Clients → Rejected", "Update & Resubmit ✓"],
      },
    ],
  },
  {
    id: "TutorialMaterialsMasterlist",
    number: "04",
    title: "How to Use Detailing Aids, Learning Materials & Masterlists",
    roleBadge: "New PSR & DSM Guide",
    summary: "Access product visual aids, training materials, and the territory masterlist database.",
    durationSec: 24,
    steps: [
      {
        title: "Open Detailing Aids in Quick Proof",
        detail: "Tap the Detailing Aids button at the top-left of Quick Proof to present product slides during calls.",
        uiPreview: ["Quick Proof → Detailing Aids", "Product Visual Slides", "Instant In-Call Viewer"],
      },
      {
        title: "Review Learning Materials",
        detail: "Open Learning Materials from the sidebar to study product guides and onboarding references.",
        uiPreview: ["Sidebar: Learning Materials", "Product Knowledge Guides", "Self-Paced Study"],
      },
      {
        title: "Search Territory Masterlists",
        detail: "New PSRs & DSMs can browse Doctors, Trade Outlets, and Hospitals in their assigned area.",
        uiPreview: ["Doctors Masterlist", "Trade Outlets Masterlist", "Hospitals Masterlist"],
      },
      {
        title: "Plan Calls Faster",
        detail: "Use masterlist details (specialties, clinics, addresses) to build accurate itineraries right away.",
        uiPreview: ["Filter by Territory", "Check Clinic Schedules", "Ready for Field Coverage ✓"],
      },
    ],
  },
  {
    id: "TutorialPurchaseOrders",
    number: "05",
    title: "How to Submit & Approve Purchase Orders",
    roleBadge: "PSR & NSM / FSM / Admin",
    summary: "Submit POs with proof via Quick Proof and approve orders to sync with Zyre Accounting.",
    durationSec: 24,
    steps: [
      {
        title: "Open Quick Proof → Purchase Order",
        detail: "Click Add Proof (or Purchase Orders → Add Order) and select Purchase Order.",
        uiPreview: ["Add Proof → Purchase Order", "Capture PO Document Photo", "Proceed to Form"],
      },
      {
        title: "Select Customer & PO Details",
        detail: "Choose the customer, enter the PO Number, Transaction Date, and Payment Terms.",
        uiPreview: ["Customer Combo Search", "PO Number & Date", "Payment Terms (30 Days)"],
      },
      {
        title: "Add Order Items & Submit",
        detail: "Pick products from the Order Items dropdown, set quantities/discounts, and click Submit.",
        uiPreview: ["Select Product & Price", "Set Qty & Discount", "Submit → Pending Approval"],
      },
      {
        title: "Manager Approval & Accounting Sync",
        detail: "NSM, FSM, or Admin reviews the order in Sales & Collections → Orders and approves to post to Zyre Accounting.",
        uiPreview: ["Orders Table → Approve", "Posted to Zyre Accounting", "Status: Approved ✓"],
      },
    ],
  },
  {
    id: "TutorialCollectionsAR",
    number: "06",
    title: "How to Record Collections & Track AR / Deliveries",
    roleBadge: "PSR / DSM / Finance",
    summary: "Submit payment proofs, check open invoices in AR, and monitor Inventory expiry alerts.",
    durationSec: 24,
    steps: [
      {
        title: "Open Quick Proof → Collection",
        detail: "Select Collection in Quick Proof and capture the receipt, check, or deposit slip photo.",
        uiPreview: ["Add Proof → Collection", "Capture Payment Proof", "Proceed to Form"],
      },
      {
        title: "Select Customer & Open Invoices",
        detail: "Pick the customer to load open AR invoices, then check the invoices being paid.",
        uiPreview: ["Select Customer", "Load Open AR Invoices", "Auto-Calculate Amount"],
      },
      {
        title: "Choose Payment Mode & Submit",
        detail: "Select Cash, Check, or Bank Transfer, enter reference/check details, and click Submit.",
        uiPreview: ["Cash / Check / Transfer", "Submit Collection", "Synced to Zyre Accounting ✓"],
      },
      {
        title: "Monitor Inventory, Deliveries & AR",
        detail: "Use Sales & Collections tabs with District & Territory filters to check deliveries, AR, and Expired/Near-Expiry batches.",
        uiPreview: ["Inventory: Expiry Badges", "Deliveries & AR Status", "District & Territory Filters"],
      },
    ],
  },
  {
    id: "TutorialSupervision",
    number: "07",
    title: "DSM & Admin: Live Tracking, Proof Auth & Video Meetings",
    roleBadge: "DSM & Admin Only",
    summary: "Monitor working-hour PSR locations, resolve proof anomalies, and host video meetings.",
    durationSec: 24,
    steps: [
      {
        title: "Track PSR Locations (DSM & Admin Only)",
        detail: "Open Live Tracking from the sidebar to view PSR GPS check-ins during working hours.",
        uiPreview: ["Sidebar: Live Tracking", "Working-Hours GPS Map", "Filter by District / PSR"],
      },
      {
        title: "Review Proof Authentication Flags",
        detail: "Check Action Requests & Proof Disputes where the system flags selfie or signature anomalies.",
        uiPreview: ["Action Requests Queue", "Selfie / Signature Anomalies", "Approve or Reject Disputes"],
      },
      {
        title: "Schedule a Video Meeting",
        detail: "Managers & Admins can create a Video Meeting directly inside the ZyreMS Web App.",
        uiPreview: ["Sidebar: Meetings", "Set Date, Time & Topic", "Select Invited Participants"],
      },
      {
        title: "Automatic Email Invitations",
        detail: "Saving the meeting automatically sends email invitations to all invited PSRs and DSMs.",
        uiPreview: ["Meeting Created", "Auto Email Invites Sent", "Participants Notified ✓"],
      },
    ],
  },
  {
    id: "TutorialReportsOnBehalf",
    number: "08",
    title: "How to Export Reports & Submit On Behalf",
    roleBadge: "Supervisor & Super Admin",
    summary: "Preview and download PDF/Excel reports, or submit records on behalf of a PSR.",
    durationSec: 24,
    steps: [
      {
        title: "Open Reports & Apply Filters",
        detail: "Go to Reports, choose the report type, and filter by District, PSR, or Date Range.",
        uiPreview: ["Sidebar: Reports", "Select Report & Date Range", "Filter by PSR / District"],
      },
      {
        title: "Preview & Download PDF / Excel",
        detail: "Preview the report live in the browser, then export to PDF (e.g. Form 2021-04) or Excel (.xlsx).",
        uiPreview: ["Live In-Browser Preview", "Download PDF", "Download Excel (.xlsx) ✓"],
      },
      {
        title: "Super Admin: Submit On Behalf",
        detail: "Click Add Order, Add Collection, Add Visit, or Add Attendance to open the On-Behalf side modal.",
        uiPreview: ["Super Admin → Add Order", "Opens Slide-Over Side Modal", "Select Target PSR & Reason"],
      },
      {
        title: "Upload Proof & Record Audit Log",
        detail: "Upload the proof photo, complete the form, and click Submit — every proxy entry is logged.",
        uiPreview: ["Upload Proof Photo", "Click Submit", "ActivityLog Recorded ✓"],
      },
    ],
  },
];
