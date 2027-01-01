import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame } from "../components/DeviceFrames";
import { PillMascot, PointDirection } from "../components/PillMascot";
import {
  BellIcon,
  CalendarIcon,
  CalendarPlusIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  MenuIcon,
  MicIcon,
  MoonIcon,
  PenLineIcon,
  PhoneOffIcon,
  PointerArrowIcon,
  PointerHandIcon,
  SearchIcon,
  UserIcon,
  UsersIcon,
  VideoIcon,
  VideoOffIcon,
  XIcon,
} from "../components/Icons";
import { BRAND } from "../theme";

interface TutorialStepItem {
  badge: string;
  title: string;
  detail: string;
  highlights: string[];
  pointDirection: PointDirection;
  mascotMood: "teaching" | "happy" | "celebrate";
  mascotTip: string;
}

const STEPS: TutorialStepItem[] = [
  {
    badge: "Overview",
    title: "1. Video Meetings Functionalities",
    detail:
      "Host instant or scheduled team calls right inside ZyreMS — invite by District or Role, assign Co-hosts, enable a Waiting Room Lobby, or share Guest Invite Links.",
    highlights: [
      "Instant Start Meeting & Scheduled Meetings",
      "Filter by Live & Upcoming, Scheduled, or Past",
      "District & Role participant filters + Co-host",
      "Waiting Room (Lobby) & Guest Invite Links",
    ],
    pointDirection: "up-right",
    mascotMood: "happy",
    mascotTip: "Here's everything Video Meetings can do — from instant calls to smart invites!",
  },
  {
    badge: "Navigation",
    title: "2. Open Video Meetings",
    detail:
      "Click Video Meetings in the left sidebar to open the dashboard. Use the status tabs and search bar to find live, upcoming, or past meetings.",
    highlights: [
      "Sidebar: Video Meetings",
      "Tabs: Live & Upcoming • Scheduled • Past",
      "Search meetings by title or host",
    ],
    pointDirection: "right",
    mascotMood: "teaching",
    mascotTip: "Click Video Meetings on the left sidebar to view all your team calls!",
  },
  {
    badge: "Instant Call",
    title: "3. Create & Start a Meeting",
    detail:
      "Click Start Meeting (green button) to launch a call right away. Set a Title, Agenda, invite participants or Co-hosts, toggle Lobby or Guest Link, and click Start Meeting.",
    highlights: [
      "Pre-filled Title & optional Agenda",
      "Invite by District, Role, or Select All",
      "Optional Lobby & Guest Invitation Link",
    ],
    pointDirection: "up-right",
    mascotMood: "teaching",
    mascotTip: "Need a quick huddle? Hit Start Meeting, pick your team, and go live!",
  },
  {
    badge: "Scheduling",
    title: "4. Schedule a Future Meeting",
    detail:
      "Click Schedule Meeting (navy button), enter the Title, Agenda, and Date & Time, select your participants, and click Create Meeting to send automatic email invites.",
    highlights: [
      "Set exact Date & Time for the call",
      "Assign + Co-host to trusted managers",
      "Create Meeting sends email invites ✓",
    ],
    pointDirection: "up-right",
    mascotMood: "teaching",
    mascotTip: "Pick a Date & Time and click Create Meeting — email invites go out automatically!",
  },
  {
    badge: "Pre-Join",
    title: "5. Allow Permissions & Join Meeting",
    detail:
      "Click Join Now on your meeting card, click Allow while visiting the site for camera & mic access, verify your preview, and click Join meeting.",
    highlights: [
      "Click Join Now on the meeting card",
      "Allow camera & microphone permissions",
      "Verify name & audio, then click Join meeting",
    ],
    pointDirection: "right",
    mascotMood: "teaching",
    mascotTip: "Allow camera & mic access, check your preview, and click Join meeting!",
  },
  {
    badge: "In Meeting",
    title: "6. Using Live Meeting Controls",
    detail:
      "You're inside the meeting! Use the bottom toolbar to mute/unmute, toggle camera, share screen, open chat, raise hand, switch tile view, or leave the call.",
    highlights: [
      "Mic & Camera toggles + Screen Share",
      "Chat, Raise Hand, Participants & Tile View",
      "Red Phone button to Leave the meeting ✓",
    ],
    pointDirection: "right",
    mascotMood: "celebrate",
    mascotTip: "You're live! Use the bottom toolbar for audio, video, chat, screen share, or Leave.",
  },
];

const PARTICIPANTS = [
  { name: "Alden O. Lumbao", email: "aldenlumbao@zyrepharma.com", role: "Super Admin" },
  { name: "Allyssa Marie Tibule Solis", email: "solisallyssamarie29@gmail.com", role: "Admin" },
  { name: "Archival Mejia Chavez", email: "chavezarchival04@gmail.com", role: "DSM" },
  { name: "Audubon Dawisan Obligado Jr.", email: "audubonobligado@zyrepharma.com", role: "DSM" },
  { name: "Azaleah Ann Bonito Edonga", email: "edongaazaleah21@gmail.com", role: "PSR" },
];

const SIDEBAR_ITEMS = [
  "Dashboard",
  "Live Tracking",
  "Manager Fieldworks",
  "PSR Fieldworks",
  "Clients",
  "Product Materials",
  "Proof Authentication",
  "Sales & Collections",
  "Action Requests",
  "Attendance",
  "Vehicle Mileage",
  "Video Meetings",
  "Reports",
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
  const arrowOffsetY = arrowFrom === "top" ? -46 + arrowBounce : 46 - arrowBounce;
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
          width: 56,
          height: 56,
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
        <PointerArrowIcon size={38} color="#EF4444" />
      </div>
      <div style={{ translate: `12px ${14 + handY}px`, filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.4))" }}>
        <PointerHandIcon size={34} />
      </div>
    </div>
  );
};

export const VideoMeetingsTutorial: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perStepSec = 10; // 5 steps * 10s = 50s
  const activeStepIdx = Math.min(STEPS.length - 1, Math.floor(frame / (perStepSec * fps)));
  const activeStep = STEPS[activeStepIdx];
  const stepLocalSec = (frame - activeStepIdx * perStepSec * fps) / fps;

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

  // Step-specific UI states
  const isSidebarTap = activeStepIdx === 1 && stepLocalSec >= 1.2 && stepLocalSec < 4.5;
  const sidebarTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 1.2) / 2.6));

  const isStartButtonTap = activeStepIdx === 2 && stepLocalSec >= 0.8 && stepLocalSec < 3.0;
  const startButtonTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 0.8) / 2.0));
  const showStartModal = activeStepIdx === 2 && stepLocalSec >= 2.6;
  const isModalStartSubmitTap = activeStepIdx === 2 && stepLocalSec >= 7.0;
  const modalStartSubmitProgress = Math.max(0, Math.min(1, (stepLocalSec - 7.0) / 2.2));

  const isScheduleButtonTap = activeStepIdx === 3 && stepLocalSec >= 0.8 && stepLocalSec < 3.0;
  const scheduleButtonTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 0.8) / 2.0));
  const showScheduleModal = activeStepIdx === 3 && stepLocalSec >= 2.6;
  const isModalCreateTap = activeStepIdx === 3 && stepLocalSec >= 7.0;
  const modalCreateProgress = Math.max(0, Math.min(1, (stepLocalSec - 7.0) / 2.2));

  const isJoinButtonTap = activeStepIdx === 4 && stepLocalSec >= 0.8 && stepLocalSec < 3.0;
  const joinButtonTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 0.8) / 2.0));
  const showPermissionModal = activeStepIdx === 4 && stepLocalSec >= 2.8 && stepLocalSec < 6.4;
  const isAllowButtonTap = activeStepIdx === 4 && stepLocalSec >= 4.2 && stepLocalSec < 6.2;
  const allowButtonTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 4.2) / 1.8));
  const showPreJoinScreen = activeStepIdx === 4 && stepLocalSec >= 6.4;
  const isPreJoinButtonTap = activeStepIdx === 4 && stepLocalSec >= 7.6;
  const preJoinButtonTapProgress = Math.max(0, Math.min(1, (stepLocalSec - 7.6) / 2.0));
  const isInMeetingRoom = activeStepIdx === 5;

  const modalSlideX = interpolate(
    showStartModal || showScheduleModal ? stepLocalSec - 2.6 : 0,
    [0, 0.45],
    [360, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );

  const activeTabIdx = activeStepIdx === 1 && stepLocalSec >= 5.5 ? (stepLocalSec >= 7.6 ? 2 : 1) : 0;

  // Smoothly move the PillMascot across the screen to point at each button to be clicked
  const timeSec = frame / fps;
  const mascotX = interpolate(
    timeSec,
    [0, 9.6, 10.6, 14.2, 15.2, 19.6, 20.5, 22.4, 23.4, 29.6, 30.5, 32.4, 33.4, 39.6, 40.5, 42.5, 43.2, 46.2, 46.8, 49.6, 50.5, 54.5, 55.5, 60],
    [130, 130, 595, 595, 750, 750, 1265, 1265, 1435, 1435, 1430, 1430, 1435, 1435, 835, 835, 1015, 1015, 760, 760, 1040, 1040, 130, 130],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );
  const mascotY = interpolate(
    timeSec,
    [0, 9.6, 10.6, 14.2, 15.2, 19.6, 20.5, 22.4, 23.4, 29.6, 30.5, 32.4, 33.4, 39.6, 40.5, 42.5, 43.2, 46.2, 46.8, 49.6, 50.5, 54.5, 55.5, 60],
    [710, 710, 565, 565, 360, 360, 235, 235, 745, 745, 235, 235, 745, 745, 520, 520, 675, 675, 470, 470, 735, 735, 710, 710],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const dynamicPointDirection: PointDirection =
    (timeSec >= 22.9 && timeSec < 30.0) || (timeSec >= 32.9 && timeSec < 40.0) || (timeSec >= 50.2 && timeSec < 55.0)
      ? "down-right"
      : timeSec < 10.0 || timeSec >= 55.0
        ? "up-right"
        : "right";

  const isMascotTalking = stepLocalSec >= 0.3 && stepLocalSec <= 9.2;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "46px 72px 54px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Step Voiceover Audio */}
      {STEPS.map((step, idx) => (
        <Sequence key={step.title} from={idx * perStepSec * fps} durationInFrames={perStepSec * fps}>
          <Audio src={staticFile(`audio/video-meetings/step-${idx + 1}.mp3`)} />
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
              How to Use Video Meetings
            </h1>
          </div>
        </div>

        <div style={{ fontSize: 20, fontWeight: 700, color: BRAND.slate500 }}>
          Step {activeStepIdx + 1} of {STEPS.length}
        </div>
      </div>

      {/* Main Split: Left Step Guide, Right ZyreMS Web App BrowserFrame */}
      <div style={{ display: "flex", flexDirection: "row", gap: 44, flex: 1, alignItems: "center", marginTop: 14 }}>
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
              padding: "26px 32px",
              borderRadius: 24,
              backgroundColor: BRAND.navy,
              color: BRAND.white,
              border: `2px solid ${BRAND.navy}`,
              boxShadow: "0 20px 44px rgba(24, 77, 121, 0.22)",
              display: "flex",
              flexDirection: "column",
              gap: 12,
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

            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 4 }}>
              {activeStep.highlights.map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 12px",
                    borderRadius: 12,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    fontSize: 15,
                    fontWeight: 700,
                    color: BRAND.white,
                  }}
                >
                  <CheckIcon size={15} color="#34D399" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel: ZyreMS Web App inside BrowserFrame */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <BrowserFrame title="ZyreMS — Video Meetings" url="app.zyrems.com/video-meetings" width={1080} height={740}>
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
                      const isVideoMeetings = item === "Video Meetings";
                      return (
                        <div
                          key={item}
                          style={{
                            position: "relative",
                            padding: "7px 10px",
                            borderRadius: 8,
                            backgroundColor: isVideoMeetings ? BRAND.navy : "transparent",
                            color: isVideoMeetings ? BRAND.white : BRAND.slate700,
                            fontSize: 12,
                            fontWeight: isVideoMeetings ? 700 : 500,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                          }}
                        >
                          {isVideoMeetings ? (
                            <VideoIcon size={14} color={BRAND.white} />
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
                          {isVideoMeetings && <TapIndicator active={isSidebarTap} progress={sidebarTapProgress} arrowFrom="top" />}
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
                    <div style={{ position: "relative" }}>
                      <BellIcon size={16} color={BRAND.slate700} />
                      <span
                        style={{
                          position: "absolute",
                          top: -5,
                          right: -7,
                          backgroundColor: "#EF4444",
                          color: BRAND.white,
                          fontSize: 8,
                          fontWeight: 800,
                          padding: "1px 4px",
                          borderRadius: 99,
                        }}
                      >
                        99+
                      </span>
                    </div>
                    <MoonIcon size={16} color={BRAND.slate700} />
                    <div
                      style={{
                        width: 26,
                        height: 26,
                        borderRadius: 99,
                        border: `2px solid ${BRAND.navy}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontWeight: 800,
                        color: BRAND.navy,
                      }}
                    >
                      Z
                    </div>
                  </div>
                </div>

                {/* Page Content: Pre-Join Lobby OR Live Meeting Room OR Video Meetings Dashboard */}
                {showPreJoinScreen ? (
                  /* Pre-Join Screen (Image 2) */
                  <div style={{ flex: 1, display: "flex", backgroundColor: "#0B0B0D", position: "relative" }}>
                    {/* Left Pre-Join Panel */}
                    <div
                      style={{
                        width: 240,
                        backgroundColor: "#141417",
                        borderRight: "1px solid #27272A",
                        padding: "36px 20px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        gap: 14,
                      }}
                    >
                      <div style={{ textAlign: "center", color: BRAND.white, fontSize: 18, fontWeight: 700 }}>
                        Join meeting
                      </div>
                      <div style={{ textAlign: "center", color: "#E4E4E7", fontSize: 14, fontWeight: 700 }}>
                        System&apos;s Meeting
                      </div>

                      <div
                        style={{
                          padding: "9px 12px",
                          borderRadius: 6,
                          backgroundColor: "#27272A",
                          border: "1.5px solid #3B82F6",
                          color: BRAND.white,
                          fontSize: 12,
                          textAlign: "center",
                          fontWeight: 600,
                        }}
                      >
                        System
                      </div>

                      <div
                        style={{
                          position: "relative",
                          padding: "10px 14px",
                          borderRadius: 6,
                          backgroundColor: "#2563EB",
                          color: BRAND.white,
                          fontSize: 13,
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ flex: 1, textAlign: "center" }}>Join meeting</span>
                        <ChevronDownIcon size={14} color={BRAND.white} />
                        <TapIndicator active={isPreJoinButtonTap} progress={preJoinButtonTapProgress} arrowFrom="top" />
                      </div>

                      {/* Device icons row */}
                      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "6px 4px", color: "#D4D4D8" }}>
                        <MicIcon size={16} color="#D4D4D8" />
                        <VideoIcon size={16} color="#D4D4D8" />
                        <UsersIcon size={16} color="#D4D4D8" />
                        <ClockIcon size={16} color="#D4D4D8" />
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, justifyContent: "center" }}>
                        <span style={{ width: 9, height: 9, borderRadius: 99, backgroundColor: "#10B981" }} />
                        <span style={{ fontSize: 11, color: "#E4E4E7", fontWeight: 500 }}>Everything is working properly</span>
                      </div>
                    </div>

                    {/* Right Camera Preview Area */}
                    <div
                      style={{
                        flex: 1,
                        background: "radial-gradient(circle at center, #1F2937 0%, #09090B 100%)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          width: 82,
                          height: 82,
                          borderRadius: 99,
                          backgroundColor: BRAND.navy,
                          border: "2px solid #3B82F6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: BRAND.white,
                          fontSize: 28,
                          fontWeight: 800,
                        }}
                      >
                        S
                      </div>
                      <div style={{ color: "#9CA3AF", fontSize: 12, fontWeight: 600 }}>Camera Preview Ready</div>
                    </div>
                  </div>
                ) : !isInMeetingRoom ? (
                  <div style={{ flex: 1, padding: "22px 26px", display: "flex", flexDirection: "column", gap: 18 }}>
                    {/* Page Header + Action Buttons */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 24, fontWeight: 800, color: BRAND.slate900 }}>Video Meetings</div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div
                          style={{
                            position: "relative",
                            padding: "9px 14px",
                            borderRadius: 8,
                            backgroundColor: BRAND.emerald,
                            color: BRAND.white,
                            fontSize: 13,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: 7,
                            boxShadow: activeStepIdx === 0 ? "0 0 0 3px rgba(5, 150, 105, 0.25)" : "none",
                          }}
                        >
                          <VideoIcon size={15} color={BRAND.white} />
                          <span>Start Meeting</span>
                          <TapIndicator active={isStartButtonTap} progress={startButtonTapProgress} arrowFrom="bottom" />
                        </div>

                        <div
                          style={{
                            position: "relative",
                            padding: "9px 14px",
                            borderRadius: 8,
                            backgroundColor: BRAND.navy,
                            color: BRAND.white,
                            fontSize: 13,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: 7,
                            boxShadow: activeStepIdx === 0 ? "0 0 0 3px rgba(24, 77, 121, 0.25)" : "none",
                          }}
                        >
                          <CalendarPlusIcon size={15} color={BRAND.white} />
                          <span>Schedule Meeting</span>
                          <TapIndicator active={isScheduleButtonTap} progress={scheduleButtonTapProgress} arrowFrom="bottom" />
                        </div>
                      </div>
                    </div>

                    {/* Overview Functionality Banner (Step 1) */}
                    {activeStepIdx === 0 && (
                      <div
                        style={{
                          padding: "12px 16px",
                          borderRadius: 12,
                          backgroundColor: BRAND.ice,
                          border: `1px solid ${BRAND.blue}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          fontSize: 12,
                          fontWeight: 700,
                          color: BRAND.navy,
                        }}
                      >
                        <span>✓ Instant & Scheduled Calls</span>
                        <span>✓ District / Role Invites & Co-hosts</span>
                        <span>✓ Lobby & Guest Links</span>
                        <span>✓ One-Click Join</span>
                      </div>
                    )}

                    {/* Filter Tabs + Search Bar */}
                    <div
                      style={{
                        backgroundColor: BRAND.white,
                        border: `1px solid ${BRAND.slate200}`,
                        borderRadius: 12,
                        padding: "10px 14px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          backgroundColor: BRAND.surface,
                          padding: 4,
                          borderRadius: 8,
                          gap: 4,
                        }}
                      >
                        {["Live & Upcoming", "Scheduled", "Past"].map((tab, idx) => {
                          const isTabActive = idx === activeTabIdx;
                          return (
                            <div
                              key={tab}
                              style={{
                                padding: "6px 12px",
                                borderRadius: 6,
                                backgroundColor: isTabActive ? BRAND.white : "transparent",
                                color: isTabActive ? BRAND.slate900 : BRAND.slate500,
                                fontSize: 12,
                                fontWeight: isTabActive ? 700 : 600,
                                boxShadow: isTabActive ? "0 1px 3px rgba(15,23,42,0.08)" : "none",
                              }}
                            >
                              {tab}
                            </div>
                          );
                        })}
                      </div>

                      <div
                        style={{
                          width: 210,
                          height: 32,
                          borderRadius: 8,
                          border: `1px solid ${BRAND.slate200}`,
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "0 10px",
                          fontSize: 12,
                          color: BRAND.slate500,
                        }}
                      >
                        <SearchIcon size={13} color={BRAND.slate500} />
                        <span>Search meetings...</span>
                      </div>
                    </div>

                    {/* Meeting Cards Grid */}
                    <div style={{ display: "flex", gap: 16 }}>
                      {/* Card 1: System's Meeting (Live) */}
                      <div
                        style={{
                          width: 290,
                          backgroundColor: BRAND.white,
                          border: `1px solid ${BRAND.slate200}`,
                          borderRadius: 14,
                          padding: 16,
                          display: "flex",
                          flexDirection: "column",
                          gap: 10,
                          boxShadow: "0 4px 12px rgba(15,23,42,0.04)",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <div style={{ fontSize: 15, fontWeight: 700, color: BRAND.slate900 }}>System&apos;s Meeting</div>
                          <span
                            style={{
                              padding: "3px 9px",
                              borderRadius: 99,
                              backgroundColor: "#DCFCE7",
                              color: BRAND.emerald,
                              fontSize: 11,
                              fontWeight: 700,
                            }}
                          >
                            • Live
                          </span>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12, color: BRAND.slate500 }}>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <UserIcon size={13} color={BRAND.slate500} />
                            <span>
                              Host: <strong style={{ color: BRAND.slate900 }}>System</strong>
                            </span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <ClockIcon size={13} color={BRAND.slate500} />
                            <span>Dec 21, 2026 · 5:22 PM</span>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <UsersIcon size={13} color={BRAND.slate500} />
                            <span>2 invited participants</span>
                          </div>
                        </div>

                        <div style={{ borderTop: `1px solid ${BRAND.slate200}`, paddingTop: 10, display: "flex", alignItems: "center", gap: 10 }}>
                          <div
                            style={{
                              position: "relative",
                              flex: 1,
                              padding: "8px 12px",
                              borderRadius: 8,
                              backgroundColor: BRAND.navy,
                              color: BRAND.white,
                              fontSize: 12,
                              fontWeight: 700,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: 6,
                            }}
                          >
                            <VideoIcon size={14} color={BRAND.white} />
                            <span>Join Now</span>
                            <TapIndicator active={isJoinButtonTap} progress={joinButtonTapProgress} arrowFrom="top" />
                          </div>
                          <PenLineIcon size={15} color={BRAND.slate500} />
                          <VideoOffIcon size={15} color={BRAND.rose} />
                        </div>
                      </div>

                      {/* Card 2: District Meeting (appears after scheduling in Step 4/5) */}
                      {activeStepIdx >= 4 && (
                        <div
                          style={{
                            width: 290,
                            backgroundColor: BRAND.white,
                            border: `1px solid ${BRAND.slate200}`,
                            borderRadius: 14,
                            padding: 16,
                            display: "flex",
                            flexDirection: "column",
                            gap: 10,
                            boxShadow: "0 4px 12px rgba(15,23,42,0.04)",
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND.slate900 }}>District Meeting</div>
                            <span
                              style={{
                                padding: "3px 9px",
                                borderRadius: 99,
                                backgroundColor: BRAND.ice,
                                color: BRAND.navy,
                                fontSize: 11,
                                fontWeight: 700,
                              }}
                            >
                              Scheduled
                            </span>
                          </div>

                          <div style={{ display: "flex", flexDirection: "column", gap: 5, fontSize: 12, color: BRAND.slate500 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <UserIcon size={13} color={BRAND.slate500} />
                              <span>
                                Host: <strong style={{ color: BRAND.slate900 }}>System</strong>
                              </span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <ClockIcon size={13} color={BRAND.slate500} />
                              <span>Dec 23, 2026 · 12:13 AM</span>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                              <UsersIcon size={13} color={BRAND.slate500} />
                              <span>74 invited participants</span>
                            </div>
                          </div>

                          <div style={{ borderTop: `1px solid ${BRAND.slate200}`, paddingTop: 10, display: "flex", alignItems: "center", gap: 10 }}>
                            <div
                              style={{
                                flex: 1,
                                padding: "8px 12px",
                                borderRadius: 8,
                                backgroundColor: BRAND.navy,
                                color: BRAND.white,
                                fontSize: 12,
                                fontWeight: 700,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 6,
                              }}
                            >
                              <VideoIcon size={14} color={BRAND.white} />
                              <span>Join Now</span>
                            </div>
                            <PenLineIcon size={15} color={BRAND.slate500} />
                            <VideoOffIcon size={15} color={BRAND.rose} />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ) : (
                  /* Live Meeting Room View (Image 3) */
                  <div
                    style={{
                      flex: 1,
                      background: "radial-gradient(circle at center, #18181B 0%, #09090B 100%)",
                      padding: 18,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      position: "relative",
                    }}
                  >
                    {/* Top Bar: Meeting Title + Timer + Mini Self Tile */}
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ width: 110 }} />
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
                        <span style={{ color: "#E4E4E7", fontSize: 14, fontWeight: 700 }}>System&apos;s Meeting</span>
                        <span style={{ color: "#A1A1AA", fontSize: 13, fontWeight: 600 }}>00:13</span>
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 99,
                            backgroundColor: "#E4E4E7",
                            color: "#09090B",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 11,
                            fontWeight: 800,
                          }}
                        >
                          ✓
                        </span>
                      </div>

                      {/* Top-right Participant Tile */}
                      <div
                        style={{
                          width: 110,
                          height: 62,
                          borderRadius: 8,
                          backgroundColor: "#141417",
                          border: "1px solid #27272A",
                          display: "flex",
                          alignItems: "flex-end",
                          padding: 6,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10, color: BRAND.white, fontWeight: 600 }}>
                          <span style={{ padding: "1px 4px", borderRadius: 3, backgroundColor: "#27272A", fontSize: 9 }}>M</span>
                          <span>System</span>
                        </div>
                      </div>
                    </div>

                    {/* Center Stage */}
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10 }}>
                      <div
                        style={{
                          width: 104,
                          height: 104,
                          borderRadius: 99,
                          backgroundColor: BRAND.navy,
                          border: "3px solid #3B82F6",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: BRAND.white,
                          fontSize: 38,
                          fontWeight: 800,
                          boxShadow: "0 0 36px rgba(37, 99, 235, 0.35)",
                        }}
                      >
                        S
                      </div>
                      <div style={{ color: BRAND.white, fontSize: 16, fontWeight: 700 }}>System (Host)</div>
                      <div style={{ color: "#34D399", fontSize: 12, fontWeight: 700 }}>Connected • Audio &amp; Video Active</div>
                    </div>

                    {/* Bottom Floating Toolbar (matches Image 3) */}
                    <div style={{ display: "flex", justifyContent: "center", paddingBottom: 6 }}>
                      <div
                        style={{
                          backgroundColor: "#141417",
                          border: "1px solid #27272A",
                          borderRadius: 10,
                          padding: "8px 12px",
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          boxShadow: "0 12px 28px rgba(0,0,0,0.45)",
                        }}
                      >
                        <div style={{ padding: "7px 9px", borderRadius: 7, backgroundColor: "#27272A", color: BRAND.white }}>
                          <MicIcon size={16} color={BRAND.white} />
                        </div>
                        <div style={{ padding: "7px 9px", borderRadius: 7, backgroundColor: "#27272A", color: BRAND.white }}>
                          <VideoIcon size={16} color={BRAND.white} />
                        </div>
                        <div style={{ padding: "7px 9px", borderRadius: 7, color: "#D4D4D8", fontSize: 11, fontWeight: 700 }}>
                          Share
                        </div>
                        <div style={{ padding: "7px 9px", borderRadius: 7, color: "#D4D4D8", fontSize: 11, fontWeight: 700 }}>
                          Chat
                        </div>
                        <div style={{ padding: "7px 9px", borderRadius: 7, color: "#D4D4D8", fontSize: 11, fontWeight: 700 }}>
                          Raise
                        </div>
                        <div style={{ padding: "7px 9px", borderRadius: 7, color: "#D4D4D8", display: "flex", alignItems: "center", gap: 4 }}>
                          <UsersIcon size={15} color="#D4D4D8" />
                          <span style={{ fontSize: 10, fontWeight: 800 }}>1</span>
                        </div>
                        <div
                          style={{
                            padding: "7px 9px",
                            borderRadius: 7,
                            backgroundColor: "#27272A",
                            color: BRAND.white,
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          Tile View
                        </div>
                        <div style={{ padding: "7px 14px", borderRadius: 7, backgroundColor: "#DC2626", color: BRAND.white }}>
                          <PhoneOffIcon size={16} color={BRAND.white} />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Browser Permission Modal (Image 1: zyre-ms.com wants to...) */}
                {showPermissionModal && (
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      backgroundColor: "rgba(15, 23, 42, 0.45)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      zIndex: 40,
                    }}
                  >
                    <div
                      style={{
                        width: 300,
                        backgroundColor: "#1F2024",
                        borderRadius: 14,
                        border: "1px solid #3F3F46",
                        padding: 16,
                        color: BRAND.white,
                        display: "flex",
                        flexDirection: "column",
                        gap: 10,
                        boxShadow: "0 20px 44px rgba(0,0,0,0.45)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ fontSize: 14, fontWeight: 700 }}>zyre-ms.com wants to</div>
                        <XIcon size={14} color="#A1A1AA" />
                      </div>
                      <div style={{ fontSize: 11, color: "#D4D4D8", display: "flex", flexDirection: "column", gap: 5 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <VideoIcon size={13} color="#D4D4D8" />
                          <span>Use available cameras (1)</span>
                        </div>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <MicIcon size={13} color="#D4D4D8" />
                          <span>Use available microphones (1)</span>
                        </div>
                      </div>

                      <div style={{ backgroundColor: "#27272A", borderRadius: 10, padding: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                        <div
                          style={{
                            height: 68,
                            borderRadius: 8,
                            backgroundColor: "#09090B",
                            position: "relative",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <span style={{ fontSize: 11, color: "#71717A" }}>Camera Preview</span>
                          <span
                            style={{
                              position: "absolute",
                              top: 6,
                              right: 6,
                              padding: "2px 7px",
                              borderRadius: 99,
                              backgroundColor: "#166534",
                              color: "#BBF7D0",
                              fontSize: 9,
                              fontWeight: 700,
                            }}
                          >
                            Preview
                          </span>
                        </div>
                        <div style={{ fontSize: 10, color: "#E4E4E7", padding: "4px 8px", borderRadius: 6, border: "1px solid #3F3F46" }}>
                          Integrated Webcam (0c45:6712)
                        </div>
                      </div>

                      <div style={{ backgroundColor: "#27272A", borderRadius: 10, padding: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                        <div style={{ height: 6, borderRadius: 99, backgroundColor: "#3F3F46", overflow: "hidden" }}>
                          <div style={{ width: "36%", height: "100%", backgroundColor: "#93C5FD", borderRadius: 99 }} />
                        </div>
                        <div style={{ fontSize: 10, color: "#E4E4E7", padding: "4px 8px", borderRadius: 6, border: "1px solid #3F3F46" }}>
                          Microphone (Realtek High Defini...)
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 2 }}>
                        <div
                          style={{
                            position: "relative",
                            padding: "8px 12px",
                            borderRadius: 99,
                            backgroundColor: "#0B4F7A",
                            color: BRAND.white,
                            fontSize: 11,
                            fontWeight: 700,
                            textAlign: "center",
                          }}
                        >
                          Allow while visiting the site
                          <TapIndicator active={isAllowButtonTap} progress={allowButtonTapProgress} arrowFrom="top" />
                        </div>
                        <div
                          style={{
                            padding: "8px 12px",
                            borderRadius: 99,
                            backgroundColor: "#0B4F7A",
                            color: BRAND.white,
                            fontSize: 11,
                            fontWeight: 700,
                            textAlign: "center",
                            opacity: 0.85,
                          }}
                        >
                          Allow this time
                        </div>
                        <div
                          style={{
                            padding: "8px 12px",
                            borderRadius: 99,
                            backgroundColor: "#0B4F7A",
                            color: BRAND.white,
                            fontSize: 11,
                            fontWeight: 700,
                            textAlign: "center",
                            opacity: 0.7,
                          }}
                        >
                          Never allow
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Slide-Over Modal for Start Meeting (Step 3) OR Schedule Meeting (Step 4) */}
                {(showStartModal || showScheduleModal) && (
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
                        width: 410,
                        height: "100%",
                        backgroundColor: BRAND.white,
                        boxShadow: "-12px 0 32px rgba(15, 23, 42, 0.18)",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        translate: `${modalSlideX}px 0px`,
                      }}
                    >
                      {/* Modal Header */}
                      <div
                        style={{
                          padding: "14px 18px",
                          borderBottom: `1px solid ${BRAND.slate200}`,
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <div style={{ fontSize: 16, fontWeight: 700, color: BRAND.slate900 }}>
                          {showStartModal ? "Start Meeting" : "Schedule Meeting"}
                        </div>
                        <XIcon size={16} color={BRAND.slate500} />
                      </div>

                      {/* Modal Form Body */}
                      <div style={{ flex: 1, padding: "12px 18px", display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate700, marginBottom: 4 }}>
                            Title <span style={{ color: BRAND.rose }}>*</span>
                          </div>
                          <div
                            style={{
                              padding: "7px 10px",
                              borderRadius: 7,
                              border: `1px solid ${BRAND.slate200}`,
                              fontSize: 12,
                              color: BRAND.slate900,
                              fontWeight: 600,
                            }}
                          >
                            {showStartModal ? "System's Meeting" : "District Meeting"}
                          </div>
                        </div>

                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate700, marginBottom: 4 }}>Agenda / Description</div>
                          <div
                            style={{
                              padding: "7px 10px",
                              borderRadius: 7,
                              border: `1px solid ${BRAND.slate200}`,
                              fontSize: 11,
                              color: BRAND.slate500,
                            }}
                          >
                            {showStartModal ? "Weekly field sync & updates" : "Monthly territory review & targets"}
                          </div>
                        </div>

                        {showScheduleModal && (
                          <div>
                            <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate700, marginBottom: 4 }}>Date &amp; Time</div>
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
                              <span>12/23/2026 12:13 AM</span>
                              <CalendarIcon size={13} color={BRAND.slate500} />
                            </div>
                          </div>
                        )}

                        {/* Invite Participants Box */}
                        <div
                          style={{
                            border: `1px solid ${BRAND.slate200}`,
                            borderRadius: 10,
                            padding: 10,
                            display: "flex",
                            flexDirection: "column",
                            gap: 8,
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: BRAND.slate900 }}>Invite Participants</span>
                            <span
                              style={{
                                padding: "2px 8px",
                                borderRadius: 99,
                                backgroundColor: BRAND.ice,
                                color: BRAND.navy,
                                fontSize: 10,
                                fontWeight: 700,
                              }}
                            >
                              74 selected
                            </span>
                          </div>

                          <div style={{ display: "flex", gap: 6 }}>
                            <div
                              style={{
                                flex: 1,
                                padding: "5px 8px",
                                borderRadius: 6,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 11,
                                color: BRAND.slate700,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span>All Districts</span>
                              <ChevronDownIcon size={12} color={BRAND.slate500} />
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "5px 8px",
                                borderRadius: 6,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 11,
                                color: BRAND.slate700,
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                              }}
                            >
                              <span>All Roles</span>
                              <ChevronDownIcon size={12} color={BRAND.slate500} />
                            </div>
                          </div>

                          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                            <div
                              style={{
                                flex: 1,
                                padding: "5px 8px",
                                borderRadius: 6,
                                border: `1px solid ${BRAND.slate200}`,
                                fontSize: 10,
                                color: BRAND.slate500,
                              }}
                            >
                              Filter users by name or email...
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, fontWeight: 700, color: BRAND.slate900 }}>
                              <div
                                style={{
                                  width: 14,
                                  height: 14,
                                  borderRadius: 4,
                                  backgroundColor: BRAND.navy,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <CheckIcon size={10} color={BRAND.white} />
                              </div>
                              <span>Select All</span>
                            </div>
                          </div>

                          {/* Participant Rows */}
                          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                            {PARTICIPANTS.slice(0, showScheduleModal ? 3 : 4).map((p) => (
                              <div
                                key={p.email}
                                style={{
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "space-between",
                                  padding: "4px 0",
                                  borderBottom: `1px solid ${BRAND.surface}`,
                                }}
                              >
                                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                                  <div
                                    style={{
                                      width: 13,
                                      height: 13,
                                      borderRadius: 3,
                                      backgroundColor: BRAND.navy,
                                      display: "flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                    }}
                                  >
                                    <CheckIcon size={9} color={BRAND.white} />
                                  </div>
                                  <div>
                                    <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate900 }}>{p.name}</div>
                                    <div style={{ fontSize: 9, color: BRAND.slate500 }}>{p.email}</div>
                                  </div>
                                </div>
                                <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
                                  <span
                                    style={{
                                      padding: "2px 6px",
                                      borderRadius: 5,
                                      border: `1px solid ${BRAND.slate200}`,
                                      fontSize: 9,
                                      fontWeight: 600,
                                      color: BRAND.slate700,
                                    }}
                                  >
                                    + Co-host
                                  </span>
                                  <span
                                    style={{
                                      padding: "2px 6px",
                                      borderRadius: 5,
                                      backgroundColor: BRAND.surface,
                                      fontSize: 9,
                                      fontWeight: 700,
                                      color: BRAND.slate700,
                                    }}
                                  >
                                    {p.role}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Lobby & Guest Options */}
                        <div
                          style={{
                            border: `1px solid ${BRAND.slate200}`,
                            borderRadius: 10,
                            padding: "8px 10px",
                            display: "flex",
                            flexDirection: "column",
                            gap: 6,
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                            <div style={{ width: 13, height: 13, borderRadius: 3, border: `1px solid ${BRAND.slate500}`, marginTop: 2 }} />
                            <div>
                              <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate900 }}>Enable waiting room (Lobby)</div>
                              <div style={{ fontSize: 9, color: BRAND.slate500 }}>
                                Participants and guests wait until the host admits them.
                              </div>
                            </div>
                          </div>
                          {showStartModal && (
                            <div style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                              <div style={{ width: 13, height: 13, borderRadius: 3, border: `1px solid ${BRAND.slate500}`, marginTop: 2 }} />
                              <div>
                                <div style={{ fontSize: 11, fontWeight: 700, color: BRAND.slate900 }}>Allow guests with invitation link</div>
                                <div style={{ fontSize: 9, color: BRAND.slate500 }}>
                                  Generates a shareable link for external users.
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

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
                            padding: "8px 14px",
                            borderRadius: 8,
                            backgroundColor: showStartModal ? BRAND.emerald : BRAND.navy,
                            color: BRAND.white,
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          {showStartModal ? "Start Meeting" : "Create Meeting"}
                          <TapIndicator
                            active={showStartModal ? isModalStartSubmitTap : isModalCreateTap}
                            progress={showStartModal ? modalStartSubmitProgress : modalCreateProgress}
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

      {/* Floating Animated Pill Mascot that moves & points to each button */}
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
