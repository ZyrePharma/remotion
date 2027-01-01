import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/DeviceFrames";
import {
  AlertTriangleIcon,
  ArrowLeftRightIcon,
  BellIcon,
  CameraIcon,
  CheckIcon,
  ChevronDownIcon,
  EyeIcon,
  MenuIcon,
  MoonIcon,
  PenLineIcon,
  PointerArrowIcon,
  PointerHandIcon,
  SearchIcon,
  SettingsIcon,
  TrashIcon,
  UploadCloudIcon,
  UserIcon,
  UsersIcon,
  XIcon,
} from "../components/Icons";
import { PillMascot, PointDirection } from "../components/PillMascot";
import { BRAND } from "../theme";

interface TutorialStepItem {
  badge: string;
  title: string;
  detail: string;
  highlights: string[];
  mascotMood: "teaching" | "happy" | "celebrate";
}

const STEPS: TutorialStepItem[] = [
  {
    badge: "Overview",
    title: "1. Clients & Summary Cards",
    detail:
      "Open Clients in the left sidebar to view your 3 Summary Cards: Total Clients, Doctors, and Trade Outlets at a glance.",
    highlights: [
      "Total Clients overall count",
      "Doctors & Trade Outlets breakdown",
      "Search, Filters, Columns & Page Size",
    ],
    mascotMood: "happy",
  },
  {
    badge: "Tabs",
    title: "2. Official, Submitted & Rejected Tabs",
    detail:
      "Official holds approved clients. Clients added by a PSR go to Submitted and need DSM approval. Rejected shows returned entries with remarks to fix.",
    highlights: [
      "Official: Approved & active client list",
      "Submitted: PSR additions need DSM approval",
      "Rejected: View remarks & resubmit",
    ],
    mascotMood: "teaching",
  },
  {
    badge: "Single Add",
    title: "3. Add a Single New Client",
    detail:
      "Click Add Client, pick Doctor or Trade Outlet, fill Client, Specialization, Hospital, Type, Practice Setting, and Class, then Submit for DSM approval.",
    highlights: [
      "Doctor or Trade Outlet + Profile Picture",
      "Addresses auto-fill from Hospitals",
      "PSR submissions require DSM approval ✓",
    ],
    mascotMood: "teaching",
  },
  {
    badge: "Edit & Delete",
    title: "4. Edit or Delete Clients",
    detail:
      "Click the yellow Edit icon to update details or fix rejected remarks, or the red Delete icon to remove a client. For PSR users, editing and deleting require DSM approval.",
    highlights: [
      "Edit (yellow): Update details or fix remarks",
      "Delete (red): Remove outdated clients",
      "PSR edits & deletions need DSM approval ✓",
    ],
    mascotMood: "teaching",
  },
  {
    badge: "Bulk Manage",
    title: "5. Bulk Add & Remove (Manage Clients)",
    detail:
      "Click Manage Clients for bulk actions. Select Client Type, pick doctors to remove, download the Excel template, upload your .xlsx file, and click Submit.",
    highlights: [
      "Select existing clients to remove",
      "Download template & upload .xlsx / .xls",
      "Optional: Remove clients not in Excel",
    ],
    mascotMood: "teaching",
  },
  {
    badge: "Transfer (Non-PSR)",
    title: "6. Transfer Clients Between PSRs",
    detail:
      "In Manage Clients, switch to Transfer (not available for PSR users). Select Source and Destination PSR, choose All or Specific Clients, and Confirm Transfer.",
    highlights: [
      "Note: Not available for PSR users",
      "Select From (Source) & To (Destination) PSR",
      "Transfer All or Select Specific Clients ✓",
    ],
    mascotMood: "celebrate",
  },
];

const SIDEBAR_ITEMS = [
  "Dashboard",
  "My Fieldworks",
  "Clients",
  "Product Materials",
  "Territory Masterlist",
  "Sales & Collections",
  "Action Requests",
  "Attendance",
  "Video Meetings",
  "Reports",
];

const CLIENT_ROWS = [
  { no: "185310", category: "Doctor", name: "Dr. Isagani Rodriguez", type: "Consultant", setting: "Private", specialty: "-", hospital: "Uerm" },
  { no: "185314", category: "Doctor", name: "Dr. Arturo Tan", type: "Consultant", setting: "Private", specialty: "-", hospital: "Tricity Medical Center Mandaluyong" },
  { no: "185323", category: "Doctor", name: "Dr. Kim Garcia", type: "Resident", setting: "Government", specialty: "-", hospital: "Rizal Medical Center" },
  { no: "185325", category: "Doctor", name: "John Marcus Pagsisihan", type: "Resident", setting: "Government", specialty: "-", hospital: "Rizal Medical Center" },
  { no: "185329", category: "Doctor", name: "Abundio A. Balgos", type: "Consultant", setting: "Private / Gov", specialty: "Pulmonary Medicine", hospital: "Medical Center Manila, Inc." },
];

const TapIndicator: React.FC<{ active: boolean; progress: number; arrowFrom?: "top" | "bottom" }> = ({
  active,
  progress,
  arrowFrom = "top",
}) => {
  if (!active) {
    return null;
  }

  const overallOpacity = interpolate(progress, [0, 0.15, 0.85, 1], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const ringScale = interpolate(progress, [0.3, 0.9], [0.6, 1.55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ringOpacity = interpolate(progress, [0.3, 0.9], [0.9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const handY = interpolate(progress, [0, 0.45, 0.7, 1], [18, 0, 4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const arrowBounce = interpolate(progress, [0, 0.35, 0.65, 1], [-12, 4, -4, 2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.ease),
  });
  const arrowOffsetY = arrowFrom === "top" ? -44 + arrowBounce : 44 - arrowBounce;
  const arrowRotation = arrowFrom === "top" ? "0deg" : "180deg";

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        opacity: overallOpacity,
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 52,
          height: 52,
          borderRadius: 99,
          border: "4px solid #EF4444",
          scale: ringScale,
          opacity: ringOpacity,
        }}
      />
      <div
        style={{
          position: "absolute",
          translate: `0px ${arrowOffsetY}px`,
          rotate: arrowRotation,
          filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.55))",
        }}
      >
        <PointerArrowIcon size={36} color="#EF4444" />
      </div>
      <div style={{ translate: `12px ${14 + handY}px`, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.4))" }}>
        <PointerHandIcon size={32} />
      </div>
    </div>
  );
};

export const ManageClientsTutorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perStepSec = 10; // 6 steps * 10s = 60s
  const activeStepIdx = Math.min(STEPS.length - 1, Math.floor(frame / (perStepSec * fps)));
  const activeStep = STEPS[activeStepIdx];
  const stepLocalSec = (frame - activeStepIdx * perStepSec * fps) / fps;
  const timeSec = frame / fps;

  const stepCardOpacity = interpolate(stepLocalSec, [0, 0.5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const stepCardY = interpolate(stepLocalSec, [0, 0.5], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const logoScale = interpolate(frame, [0, 0.6 * fps], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.spring({ damping: 200 }),
    output: "perceptual-scale",
  });

  // Step-driven UI states
  const isSidebarTap = activeStepIdx === 0 && stepLocalSec >= 1.0 && stepLocalSec < 3.6;
  const sidebarTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 1.0) / 2.2));

  const activeClientTabIdx =
    activeStepIdx === 1
      ? stepLocalSec >= 6.6
        ? 2
        : stepLocalSec >= 3.3
          ? 1
          : 0
      : 0;

  const isAddClientButtonTap = activeStepIdx === 2 && stepLocalSec >= 0.8 && stepLocalSec < 2.8;
  const addClientTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 0.8) / 1.8));
  const showAddClientPage = activeStepIdx === 2 && stepLocalSec >= 2.6;
  const isSingleSubmitTap = activeStepIdx === 2 && stepLocalSec >= 7.2;
  const singleSubmitProgress = Math.max(0, Math.min(1, (stepLocalSec - 7.2) / 2.0));

  const isEditTap = activeStepIdx === 3 && stepLocalSec >= 1.5 && stepLocalSec < 4.8;
  const editTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 1.5) / 2.4));
  const isDeleteTap = activeStepIdx === 3 && stepLocalSec >= 5.2 && stepLocalSec < 8.5;
  const deleteTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 5.2) / 2.4));

  const isManageButtonTap = activeStepIdx === 4 && stepLocalSec >= 0.8 && stepLocalSec < 2.8;
  const manageButtonTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 0.8) / 1.8));
  const showBulkModal = activeStepIdx === 4 && stepLocalSec >= 2.6;
  const isBulkSubmitTap = activeStepIdx === 4 && stepLocalSec >= 7.2;
  const bulkSubmitProgress = Math.max(0, Math.min(1, (stepLocalSec - 7.2) / 2.0));

  const showTransferModal = activeStepIdx === 5;
  const isTransferTabTap = activeStepIdx === 5 && stepLocalSec >= 0.8 && stepLocalSec < 3.0;
  const transferTabTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 0.8) / 1.8));
  const isConfirmTransferTap = activeStepIdx === 5 && stepLocalSec >= 6.8;
  const confirmTransferProgress = Math.max(0, Math.min(1, (stepLocalSec - 6.8) / 2.2));

  const modalSlideX = interpolate(
    showBulkModal ? stepLocalSec - 2.6 : 0,
    [0, 0.45],
    [360, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  // Floating PillMascot movement pointing at each button across all 6 steps
  const mascotX = interpolate(
    timeSec,
    [0, 3.8, 4.6, 9.6, 10.6, 19.6, 20.4, 22.4, 23.4, 29.6, 30.5, 34.8, 35.4, 39.6, 40.4, 42.4, 43.4, 49.6, 50.4, 53.5, 54.4, 57.5, 58.2, 60],
    [595, 595, 860, 860, 620, 620, 1465, 1465, 1445, 1445, 845, 845, 875, 875, 1300, 1300, 1445, 1445, 1380, 1380, 1445, 1445, 130, 130],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const mascotY = interpolate(
    timeSec,
    [0, 3.8, 4.6, 9.6, 10.6, 19.6, 20.4, 22.4, 23.4, 29.6, 30.5, 34.8, 35.4, 39.6, 40.4, 42.4, 43.4, 49.6, 50.4, 53.5, 54.4, 57.5, 58.2, 60],
    [325, 325, 340, 340, 375, 375, 235, 235, 740, 740, 515, 515, 515, 515, 235, 235, 740, 740, 250, 250, 740, 740, 680, 680],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const dynamicPointDirection: PointDirection =
    (timeSec >= 22.9 && timeSec < 30.0) ||
    (timeSec >= 43.0 && timeSec < 50.0) ||
    (timeSec >= 54.0 && timeSec < 58.0)
      ? "down-right"
      : timeSec >= 58.0
        ? "up-right"
        : "right";

  const isMascotTalking = stepLocalSec >= 0.3 && stepLocalSec <= 9.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "46px 72px 84px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Step Voiceover Audio (PH Male Neutral) */}
      {STEPS.map((step, idx) => (
        <Sequence key={step.title} from={idx * perStepSec * fps} durationInFrames={perStepSec * fps}>
          <Audio src={staticFile(`audio/manage-clients/step-${idx + 1}.mp3`)} />
        </Sequence>
      ))}

      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              scale: logoScale,
              padding: 10,
              borderRadius: 16,
              backgroundColor: BRAND.surface,
              border: `1px solid ${BRAND.slate200}`,
            }}
          >
            <Img src={staticFile("zyre-logo.png")} style={{ width: 42, height: 42, objectFit: "contain" }} />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.2 }}>
              ZYREMS WEB APP TUTORIAL
            </div>
            <h1 style={{ fontSize: 40, fontWeight: 800, color: BRAND.navy, margin: "2px 0 0", lineHeight: 1.1 }}>
              How to Manage Clients
            </h1>
          </div>
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.slate500 }}>
          Step {activeStepIdx + 1} of {STEPS.length}
        </div>
      </div>

      {/* Main Split: Left Step Guide, Right BrowserFrame */}
      <div style={{ display: "flex", flexDirection: "row", gap: 44, flex: 1, alignItems: "center", marginTop: 10 }}>
        {/* Left Panel */}
        <div style={{ width: 640, display: "flex", flexDirection: "column", gap: 18 }}>
          {/* Step Progress Bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {STEPS.map((step, idx) => {
              const isActive = idx === activeStepIdx;
              const isDone = idx < activeStepIdx;
              return (
                <React.Fragment key={step.title}>
                  <div
                    style={{
                      width: isActive ? 44 : 36,
                      height: isActive ? 44 : 36,
                      borderRadius: 99,
                      backgroundColor: isActive ? BRAND.navy : isDone ? BRAND.emerald : BRAND.surface,
                      color: isActive || isDone ? BRAND.white : BRAND.slate500,
                      border: `2px solid ${isActive ? BRAND.blue : isDone ? BRAND.emerald : BRAND.slate200}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      fontWeight: 800,
                      boxShadow: isActive ? "0 8px 18px rgba(24, 77, 121, 0.22)" : "none",
                    }}
                  >
                    {isDone ? <CheckIcon size={16} color={BRAND.white} /> : idx + 1}
                  </div>
                  {idx < STEPS.length - 1 && (
                    <div
                      style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 99,
                        backgroundColor: isDone ? BRAND.emerald : BRAND.slate200,
                      }}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Active Step Card */}
          <div
            style={{
              padding: "30px 34px",
              borderRadius: 24,
              backgroundColor: BRAND.navy,
              color: BRAND.white,
              border: `2px solid ${BRAND.navy}`,
              boxShadow: "0 20px 44px rgba(24, 77, 121, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: stepCardOpacity,
              translate: `0px ${stepCardY}px`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  padding: "4px 12px",
                  borderRadius: 99,
                  backgroundColor: "rgba(255,255,255,0.16)",
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: 0.6,
                  textTransform: "uppercase",
                }}
              >
                {activeStep.badge}
              </span>
            </div>

            <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.15 }}>{activeStep.title}</div>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
              {activeStep.highlights.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 14px",
                    borderRadius: 12,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    fontSize: 16,
                    fontWeight: 700,
                    color: BRAND.white,
                  }}
                >
                  <CheckIcon size={16} color="#34D399" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: ZyreMS Web App inside BrowserFrame */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <BrowserFrame title="ZyreMS — Clients" url="app.zyrems.com/clients" width={1080} height={720}>
            <div style={{ display: "flex", width: "100%", height: "100%", backgroundColor: BRAND.surface, position: "relative" }}>
              {/* App Sidebar */}
              <div
                style={{
                  width: 210,
                  backgroundColor: BRAND.white,
                  borderRight: `1px solid ${BRAND.slate200}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "12px 10px",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "4px 8px 12px" }}>
                    <Img src={staticFile("zyre-logo.png")} style={{ width: 24, height: 24, objectFit: "contain" }} />
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.navy, lineHeight: 1 }}>ZYRE</div>
                      <div style={{ fontSize: 9, color: BRAND.slate500, fontWeight: 600 }}>Pharmaceuticals</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {SIDEBAR_ITEMS.map((item) => {
                      const isClients = item === "Clients";
                      return (
                        <div key={item}>
                          <div
                            style={{
                              position: "relative",
                              padding: "7px 10px",
                              borderRadius: 8,
                              backgroundColor: isClients ? BRAND.navy : "transparent",
                              color: isClients ? BRAND.white : BRAND.slate700,
                              fontSize: 12,
                              fontWeight: isClients ? 700 : 500,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              {isClients ? (
                                <UsersIcon size={14} color={BRAND.white} />
                              ) : (
                                <span
                                  style={{
                                    width: 6,
                                    height: 6,
                                    borderRadius: 99,
                                    backgroundColor: BRAND.slate200,
                                    marginLeft: 4,
                                    marginRight: 4,
                                  }}
                                />
                              )}
                              <span>{item}</span>
                            </div>
                            {isClients && <ChevronDownIcon size={12} color={BRAND.white} />}
                            {isClients && <TapIndicator active={isSidebarTap} progress={sidebarTapProgress} arrowFrom="top" />}
                          </div>

                          {/* Clients Sub-tabs in Sidebar */}
                          {isClients && (
                            <div style={{ paddingLeft: 24, display: "flex", flexDirection: "column", gap: 2, marginTop: 3 }}>
                              {["Official", "Submitted", "Rejected"].map((sub, sIdx) => {
                                const isSubActive = sIdx === activeClientTabIdx;
                                return (
                                  <div
                                    key={sub}
                                    style={{
                                      padding: "5px 8px",
                                      borderRadius: 6,
                                      fontSize: 11,
                                      fontWeight: isSubActive ? 700 : 500,
                                      backgroundColor: isSubActive ? BRAND.ice : "transparent",
                                      color: isSubActive ? BRAND.navy : BRAND.slate500,
                                    }}
                                  >
                                    {sub}
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    padding: "8px 10px",
                    borderRadius: 8,
                    border: `1px solid ${BRAND.slate200}`,
                    fontSize: 11,
                    fontWeight: 700,
                    color: BRAND.navy,
                    textAlign: "center",
                  }}
                >
                  Download App
                </div>
              </div>

              {/* Main Right Area */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", position: "relative" }}>
                {/* Top App Bar */}
                <div
                  style={{
                    height: 48,
                    backgroundColor: BRAND.white,
                    borderBottom: `1px solid ${BRAND.slate200}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 18px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <MenuIcon size={16} color={BRAND.slate500} />
                    <div
                      style={{
                        width: 260,
                        height: 30,
                        borderRadius: 8,
                        border: `1px solid ${BRAND.slate200}`,
                        backgroundColor: BRAND.surface,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "0 10px",
                        fontSize: 11,
                        color: BRAND.slate500,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <SearchIcon size={12} color={BRAND.slate500} />
                        <span>Search doctors, outlets, visits...</span>
                      </div>
                      <span style={{ fontSize: 10, padding: "1px 5px", borderRadius: 4, border: `1px solid ${BRAND.slate200}` }}>
                        ⌘K
                      </span>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <BellIcon size={16} color={BRAND.slate700} />
                    <MoonIcon size={16} color={BRAND.slate700} />
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 99,
                        backgroundColor: BRAND.surface,
                        border: `1px solid ${BRAND.slate200}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 800,
                        color: BRAND.navy,
                      }}
                    >
                      TA
                    </div>
                  </div>
                </div>

                {/* Page Content: Add New Client Form OR Clients Dashboard */}
                {showAddClientPage ? (
                  /* Single Add Client Full Page (matches Images 3 & 4) */
                  <div style={{ flex: 1, padding: "14px 24px", display: "flex", flexDirection: "column", gap: 8, backgroundColor: BRAND.white }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.slate900 }}>Add New Client</div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate700 }}>↩ Go Back</div>
                    </div>

                    {/* Profile Picture Placeholder */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                      <div
                        style={{
                          width: 58,
                          height: 58,
                          borderRadius: 10,
                          backgroundColor: BRAND.surface,
                          border: `1px solid ${BRAND.slate200}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                        }}
                      >
                        <UserIcon size={22} color={BRAND.slate500} />
                        <div
                          style={{
                            position: "absolute",
                            bottom: -4,
                            right: -4,
                            width: 20,
                            height: 20,
                            borderRadius: 99,
                            backgroundColor: BRAND.blue,
                            color: BRAND.white,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <CameraIcon size={11} color={BRAND.white} />
                        </div>
                      </div>
                      <div style={{ fontSize: 9, color: BRAND.slate500 }}>Click icon to add profile picture</div>
                    </div>

                    {/* Single-Column Stacked Form Fields (matches Images 3 & 4) */}
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <div>
                        <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>
                          Category <span style={{ color: BRAND.rose }}>*</span>
                        </div>
                        <div style={{ display: "flex", gap: 14, fontSize: 11, color: BRAND.slate900 }}>
                          <span style={{ fontWeight: 700, color: BRAND.blue }}>◉ Doctor</span>
                          <span>○ Trade Outlet</span>
                        </div>
                      </div>

                      {[
                        { label: "Client", value: "Search doctor...", required: true },
                        { label: "Specialization", value: "Search specialties...", required: true },
                        { label: "Hospital", value: "Search hospitals...", required: true },
                        { label: "Address", value: "Addresses will be added automatically from hospitals", required: true },
                      ].map((field) => (
                        <div key={field.label}>
                          <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>
                            {field.label} {field.required && <span style={{ color: BRAND.rose }}>*</span>}
                          </div>
                          <div
                            style={{
                              padding: "5px 10px",
                              borderRadius: 6,
                              border: `1px solid ${BRAND.slate200}`,
                              fontSize: 10,
                              color: BRAND.slate500,
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                            }}
                          >
                            <span>{field.value}</span>
                            {field.label !== "Address" && <ChevronDownIcon size={11} color={BRAND.slate500} />}
                          </div>
                        </div>
                      ))}

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.2fr", gap: 10, marginTop: 2 }}>
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>
                            Type <span style={{ color: BRAND.rose }}>*</span>
                          </div>
                          <div style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid ${BRAND.slate200}`, fontSize: 10, color: BRAND.slate700, display: "flex", justifyContent: "space-between" }}>
                            <span>Select Type</span>
                            <ChevronDownIcon size={10} color={BRAND.slate500} />
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>
                            Practice Setting <span style={{ color: BRAND.rose }}>*</span>
                          </div>
                          <div style={{ fontSize: 10, color: BRAND.slate900, paddingTop: 4 }}>☐ Private &nbsp; ☐ Government</div>
                        </div>
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>
                            Class <span style={{ color: BRAND.rose }}>*</span>
                          </div>
                          <div style={{ fontSize: 10, color: BRAND.slate900, paddingTop: 4 }}>○ Class A &nbsp; ○ Class B &nbsp; ○ Class C</div>
                        </div>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>Email</div>
                          <div style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid ${BRAND.slate200}`, fontSize: 10, color: BRAND.slate500 }}>
                            juan@site.com
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>Contact Number</div>
                          <div style={{ padding: "5px 8px", borderRadius: 6, border: `1px solid ${BRAND.slate200}`, fontSize: 10, color: BRAND.slate500 }}>
                            09123456789
                          </div>
                        </div>
                      </div>

                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 700, color: BRAND.slate700, marginBottom: 2 }}>
                          <span>Signature Samples</span>
                          <span style={{ color: BRAND.slate500 }}>0 / 3</span>
                        </div>
                        <div style={{ padding: "6px 10px", borderRadius: 6, border: `1px dashed ${BRAND.slate200}`, fontSize: 10, color: BRAND.slate500, textAlign: "center" }}>
                          Click to add signature sample
                        </div>
                      </div>
                    </div>

                    {/* Footer Buttons */}
                    <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", gap: 10, paddingTop: 8, borderTop: `1px solid ${BRAND.slate200}` }}>
                      <div style={{ padding: "7px 14px", borderRadius: 8, border: `1px solid ${BRAND.slate200}`, fontSize: 11, fontWeight: 700, color: BRAND.slate700 }}>
                        Cancel
                      </div>
                      <div style={{ padding: "7px 14px", borderRadius: 8, backgroundColor: BRAND.emerald, color: BRAND.white, fontSize: 11, fontWeight: 700 }}>
                        Save &amp; Add Another
                      </div>
                      <div
                        style={{
                          position: "relative",
                          padding: "7px 16px",
                          borderRadius: 8,
                          backgroundColor: BRAND.blue,
                          color: BRAND.white,
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        Submit
                        <TapIndicator active={isSingleSubmitTap} progress={singleSubmitProgress} arrowFrom="top" />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Clients List Dashboard (matches attached screenshot) */
                  <div style={{ flex: 1, padding: "18px 24px", display: "flex", flexDirection: "column", gap: 14 }}>
                    {/* Page Header + Action Buttons */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>
                        {["Official Clients", "Submitted Clients", "Rejected Clients"][activeClientTabIdx]}
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div
                          style={{
                            position: "relative",
                            padding: "8px 14px",
                            borderRadius: 8,
                            backgroundColor: BRAND.emerald,
                            color: BRAND.white,
                            fontSize: 12,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <SettingsIcon size={13} color={BRAND.white} />
                          <span>Manage Clients</span>
                          <TapIndicator active={isManageButtonTap} progress={manageButtonTapProgress} arrowFrom="bottom" />
                        </div>

                        <div
                          style={{
                            position: "relative",
                            padding: "8px 14px",
                            borderRadius: 8,
                            backgroundColor: BRAND.blue,
                            color: BRAND.white,
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          + Add New Client
                          <TapIndicator active={isAddClientButtonTap} progress={addClientTapProgress} arrowFrom="bottom" />
                        </div>
                      </div>
                    </div>

                    {/* 3 Summary Cards (TOTAL CLIENTS, DOCTORS, TRADE OUTLETS) */}
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
                      {[
                        { label: "TOTAL CLIENTS", value: "23", color: BRAND.navy },
                        { label: "DOCTORS", value: "23", color: BRAND.emerald },
                        { label: "TRADE OUTLETS", value: "0", color: BRAND.amber },
                      ].map((card) => (
                        <div
                          key={card.label}
                          style={{
                            backgroundColor: BRAND.white,
                            border: activeStepIdx === 0 ? `2px solid ${card.color}` : `1px solid ${BRAND.slate200}`,
                            borderRadius: 12,
                            padding: "14px 16px",
                            display: "flex",
                            flexDirection: "column",
                            gap: 6,
                            position: "relative",
                            overflow: "hidden",
                          }}
                        >
                          <div style={{ fontSize: 10, fontWeight: 800, color: BRAND.navy, letterSpacing: 0.5 }}>{card.label}</div>
                          <div style={{ fontSize: 24, fontWeight: 800, color: card.color }}>{card.value}</div>
                          <div
                            style={{
                              position: "absolute",
                              right: 12,
                              bottom: 8,
                              opacity: 0.14,
                            }}
                          >
                            <UsersIcon size={30} color={card.color} />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Search, Filters, Columns & Page Size Toolbar */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div
                          style={{
                            width: 150,
                            height: 30,
                            borderRadius: 7,
                            backgroundColor: BRAND.white,
                            border: `1px solid ${BRAND.slate200}`,
                            display: "flex",
                            alignItems: "center",
                            padding: "0 10px",
                            fontSize: 11,
                            color: BRAND.slate500,
                          }}
                        >
                          Search
                        </div>
                        <div
                          style={{
                            height: 30,
                            padding: "0 10px",
                            borderRadius: 7,
                            backgroundColor: BRAND.white,
                            border: `1px solid ${BRAND.slate200}`,
                            display: "flex",
                            alignItems: "center",
                            gap: 5,
                            fontSize: 11,
                            fontWeight: 600,
                            color: BRAND.slate700,
                          }}
                        >
                          <span>Filters</span>
                          <span style={{ fontSize: 10 }}>⛛</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div
                          style={{
                            height: 30,
                            padding: "0 10px",
                            borderRadius: 7,
                            backgroundColor: BRAND.white,
                            border: `1px solid ${BRAND.slate200}`,
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: 11,
                            fontWeight: 600,
                            color: BRAND.slate700,
                          }}
                        >
                          <span>Columns</span>
                          <ChevronDownIcon size={11} color={BRAND.slate500} />
                        </div>
                        <div
                          style={{
                            height: 30,
                            padding: "0 10px",
                            borderRadius: 7,
                            backgroundColor: BRAND.white,
                            border: `1px solid ${BRAND.slate200}`,
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            fontSize: 11,
                            fontWeight: 600,
                            color: BRAND.slate700,
                          }}
                        >
                          <span>10</span>
                          <ChevronDownIcon size={11} color={BRAND.slate500} />
                        </div>
                      </div>
                    </div>

                    {/* Clients Table (exact columns & left action buttons) */}
                    <div
                      style={{
                        backgroundColor: BRAND.white,
                        border: `1px solid ${BRAND.slate200}`,
                        borderRadius: 12,
                        overflow: "hidden",
                        flex: 1,
                      }}
                    >
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns: "28px 92px 64px 72px 1.25fr 84px 1.05fr 0.9fr 1.2fr",
                          padding: "10px 12px",
                          backgroundColor: BRAND.surface,
                          borderBottom: `1px solid ${BRAND.slate200}`,
                          fontSize: 9,
                          fontWeight: 800,
                          color: BRAND.slate500,
                          textTransform: "uppercase",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <span>☐</span>
                        <span>ACTIONS</span>
                        <span>NO. ⇅</span>
                        <span>CATEGORY ⇅</span>
                        <span>CLIENT ⇅</span>
                        <span>TYPE ⇅</span>
                        <span>PRACTICE SETTING ⇅</span>
                        <span>SPECIALTY ⇅</span>
                        <span>HOSPITAL ⇅</span>
                      </div>

                      {CLIENT_ROWS.map((row, idx) => (
                        <div
                          key={row.no}
                          style={{
                            display: "grid",
                            gridTemplateColumns: "28px 92px 64px 72px 1.25fr 84px 1.05fr 0.9fr 1.2fr",
                            padding: "10px 12px",
                            borderBottom: `1px solid ${BRAND.surface}`,
                            fontSize: 11,
                            color: BRAND.slate900,
                            alignItems: "center",
                            gap: 6,
                          }}
                        >
                          <span style={{ color: BRAND.slate500 }}>☐</span>
                          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                            <div
                              style={{
                                width: 22,
                                height: 22,
                                borderRadius: 5,
                                backgroundColor: BRAND.blue,
                                color: BRAND.white,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <EyeIcon size={12} color={BRAND.white} />
                            </div>
                            <div
                              style={{
                                position: "relative",
                                width: 22,
                                height: 22,
                                borderRadius: 5,
                                backgroundColor: "#FACC15",
                                color: BRAND.white,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <PenLineIcon size={11} color={BRAND.white} />
                              {idx === 0 && <TapIndicator active={isEditTap} progress={editTapProgress} arrowFrom="top" />}
                            </div>
                            <div
                              style={{
                                position: "relative",
                                width: 22,
                                height: 22,
                                borderRadius: 5,
                                backgroundColor: "#EF4444",
                                color: BRAND.white,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <TrashIcon size={11} color={BRAND.white} />
                              {idx === 0 && <TapIndicator active={isDeleteTap} progress={deleteTapProgress} arrowFrom="top" />}
                            </div>
                          </div>
                          <span style={{ fontWeight: 700 }}>{row.no}</span>
                          <span style={{ fontWeight: 600 }}>{row.category}</span>
                          <span style={{ fontWeight: 700 }}>{row.name}</span>
                          <span style={{ fontWeight: 600 }}>{row.type}</span>
                          <span style={{ fontWeight: 600 }}>{row.setting}</span>
                          <span style={{ color: BRAND.slate700 }}>{row.specialty}</span>
                          <span style={{ fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {row.hospital}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Slide-Over Modal: Manage Clients (Bulk Update OR Transfer) */}
                {(showBulkModal || showTransferModal) && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(15, 23, 42, 0.35)",
                      display: "flex",
                      justifyContent: "flex-end",
                      zIndex: 30,
                    }}
                  >
                    <div
                      style={{
                        width: 400,
                        height: "100%",
                        backgroundColor: BRAND.white,
                        boxShadow: "-12px 0 32px rgba(15, 23, 42, 0.18)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        translate: `${showBulkModal ? modalSlideX : 0}px 0px`,
                      }}
                    >
                      {/* Modal Header + Tabs */}
                      <div style={{ borderBottom: `1px solid ${BRAND.slate200}` }}>
                        <div style={{ padding: "14px 18px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ fontSize: 16, fontWeight: 700, color: BRAND.slate900, display: "flex", alignItems: "center", gap: 7 }}>
                            <SettingsIcon size={16} color={BRAND.blue} />
                            <span>Manage Clients</span>
                          </div>
                          <XIcon size={16} color={BRAND.slate500} />
                        </div>

                        <div style={{ display: "flex", gap: 18, padding: "0 18px" }}>
                          <div
                            style={{
                              padding: "8px 4px",
                              fontSize: 12,
                              fontWeight: 700,
                              color: showBulkModal ? BRAND.blue : BRAND.slate500,
                              borderBottom: showBulkModal ? `2px solid ${BRAND.blue}` : "2px solid transparent",
                              display: "flex",
                              alignItems: "center",
                              gap: 5,
                            }}
                          >
                            <UploadCloudIcon size={13} color={showBulkModal ? BRAND.blue : BRAND.slate500} />
                            <span>Bulk Update</span>
                          </div>
                          <div
                            style={{
                              position: "relative",
                              padding: "8px 4px",
                              fontSize: 12,
                              fontWeight: 700,
                              color: showTransferModal ? BRAND.blue : BRAND.slate500,
                              borderBottom: showTransferModal ? `2px solid ${BRAND.blue}` : "2px solid transparent",
                              display: "flex",
                              alignItems: "center",
                              gap: 5,
                            }}
                          >
                            <ArrowLeftRightIcon size={13} color={showTransferModal ? BRAND.blue : BRAND.slate500} />
                            <span>Transfer</span>
                            <TapIndicator active={isTransferTabTap} progress={transferTabTapProgress} arrowFrom="top" />
                          </div>
                        </div>
                      </div>

                      {/* Modal Body */}
                      {showBulkModal ? (
                        <div style={{ flex: 1, padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
                          <div>
                            <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate700, marginBottom: 4 }}>
                              Target PSR <span style={{ color: BRAND.rose }}>*</span>
                            </div>
                            <div
                              style={{
                                padding: "7px 10px",
                                borderRadius: 7,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 12,
                                color: BRAND.slate900,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span>Azaleah Ann Edonga (PSR)</span>
                              <ChevronDownIcon size={12} color={BRAND.slate500} />
                            </div>
                          </div>

                          <div>
                            <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate700, marginBottom: 4 }}>
                              Select Client Type <span style={{ color: BRAND.rose }}>*</span>
                            </div>
                            <div style={{ display: "flex", gap: 16, fontSize: 12, color: BRAND.slate900 }}>
                              <span style={{ fontWeight: 700, color: BRAND.blue }}>◉ Doctor</span>
                              <span>○ Trade Outlet</span>
                            </div>
                          </div>

                          <div>
                            <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate900, marginBottom: 6 }}>Remove Existing Doctors</div>
                            <div
                              style={{
                                padding: "7px 10px",
                                borderRadius: 7,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 11,
                                color: BRAND.slate700,
                                marginBottom: 6,
                              }}
                            >
                              ☐ Remove clients that are not in the Excel file
                            </div>
                            <div
                              style={{
                                padding: "7px 10px",
                                borderRadius: 7,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 11,
                                color: BRAND.slate500,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span>Click to select doctors...</span>
                              <ChevronDownIcon size={12} color={BRAND.slate500} />
                            </div>
                          </div>

                          <div>
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                              <span style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate900 }}>Upload New Doctors</span>
                              <span style={{ fontSize: 11, fontWeight: 700, color: BRAND.blue }}>Download template</span>
                            </div>
                            <div
                              style={{
                                border: `1.5px dashed ${BRAND.blue}`,
                                borderRadius: 10,
                                padding: "18px 12px",
                                textAlign: "center",
                                backgroundColor: BRAND.surface,
                              }}
                            >
                              <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.blue }}>Click to upload or drag and drop</div>
                              <div style={{ fontSize: 10, color: BRAND.slate500, marginTop: 3 }}>Excel files only (.xlsx, .xls)</div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* Transfer Tab Body (Image 6) */
                        <div style={{ flex: 1, padding: "14px 18px", display: "flex", flexDirection: "column", gap: 12 }}>
                          <div
                            style={{
                              padding: "8px 12px",
                              borderRadius: 8,
                              backgroundColor: "#FFFBEB",
                              border: `1px solid ${BRAND.amber}`,
                              fontSize: 11,
                              fontWeight: 700,
                              color: "#92400E",
                              display: "flex",
                              alignItems: "center",
                              gap: 6,
                            }}
                          >
                            <AlertTriangleIcon size={13} color={BRAND.amber} />
                            <span>Managers / Admins Only — Not available for PSR users</span>
                          </div>
                          <div style={{ border: `1px solid ${BRAND.slate200}`, borderRadius: 10, padding: 12 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate900 }}>
                              From <span style={{ color: BRAND.rose }}>*</span>
                            </div>
                            <div style={{ fontSize: 10, color: BRAND.slate500, margin: "2px 0 8px" }}>
                              Select the PSR to transfer clients FROM.
                            </div>
                            <div
                              style={{
                                padding: "7px 10px",
                                borderRadius: 7,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 11,
                                color: BRAND.slate900,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span>Source PSR — District 1</span>
                              <ChevronDownIcon size={12} color={BRAND.slate500} />
                            </div>
                          </div>

                          <div style={{ border: `1px solid ${BRAND.slate200}`, borderRadius: 10, padding: 12 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate900 }}>
                              To <span style={{ color: BRAND.rose }}>*</span>
                            </div>
                            <div style={{ fontSize: 10, color: BRAND.slate500, margin: "2px 0 8px" }}>
                              Select the PSR to transfer clients TO.
                            </div>
                            <div
                              style={{
                                padding: "7px 10px",
                                borderRadius: 7,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 11,
                                color: BRAND.slate900,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span>Destination PSR — District 1</span>
                              <ChevronDownIcon size={12} color={BRAND.slate500} />
                            </div>
                          </div>

                          <div style={{ border: `1px solid ${BRAND.slate200}`, borderRadius: 10, padding: 12 }}>
                            <div style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate900, marginBottom: 8 }}>
                              Clients to Transfer <span style={{ color: BRAND.rose }}>*</span>
                            </div>
                            <div style={{ display: "flex", gap: 12, fontSize: 11, color: BRAND.slate900 }}>
                              <span style={{ fontWeight: 700, color: BRAND.blue }}>◉ Transfer All Clients</span>
                              <span>○ Select Specific Clients</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Modal Footer */}
                      <div
                        style={{
                          padding: "12px 18px",
                          borderTop: `1px solid ${BRAND.slate200}`,
                          display: "flex",
                          justifyContent: "flex-end",
                          gap: 10,
                        }}
                      >
                        <div
                          style={{
                            padding: "8px 14px",
                            borderRadius: 8,
                            border: `1px solid ${BRAND.slate200}`,
                            fontSize: 12,
                            fontWeight: 700,
                            color: BRAND.slate700,
                          }}
                        >
                          Cancel
                        </div>
                        <div
                          style={{
                            position: "relative",
                            padding: "8px 16px",
                            borderRadius: 8,
                            backgroundColor: BRAND.blue,
                            color: BRAND.white,
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {showBulkModal ? "Submit" : "Confirm Transfer"}
                          <TapIndicator
                            active={showBulkModal ? isBulkSubmitTap : isConfirmTransferTap}
                            progress={showBulkModal ? bulkSubmitProgress : confirmTransferProgress}
                            arrowFrom="top"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </BrowserFrame>
        </div>
      </div>

      {/* Bottom Subtitle Bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 24,
          display: "flex",
          justifyContent: "center",
          pointerEvents: "none",
          zIndex: 55,
          opacity: stepCardOpacity,
        }}
      >
        <div
          style={{
            maxWidth: 1380,
            backgroundColor: "rgba(15, 23, 42, 0.9)",
            color: BRAND.white,
            padding: "12px 28px",
            borderRadius: 14,
            fontSize: 22,
            fontWeight: 600,
            lineHeight: 1.35,
            textAlign: "center",
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.25)",
          }}
        >
          {activeStep.detail}
        </div>
      </div>

      {/* Floating Animated Pill Mascot */}
      <div
        style={{
          position: "absolute",
          left: mascotX,
          top: mascotY,
          zIndex: 60,
          pointerEvents: "none",
          filter: "drop-shadow(0 14px 24px rgba(15, 23, 42, 0.25))",
        }}
      >
        <PillMascot
          pointDirection={dynamicPointDirection}
          mood={activeStep.mascotMood}
          isTalking={isMascotTalking}
          size={140}
        />
      </div>
    </AbsoluteFill>
  );
};
