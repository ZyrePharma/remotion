import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { BrowserFrame, FadeSlide } from "../components/DeviceFrames";
import { BRAND } from "../theme";

interface EnablementTopic {
  id: string;
  tabLabel: string;
  tag: string;
  title: string;
  subtitle: string;
  badge: string;
  badgeBg: string;
  badgeText: string;
  cards: { title: string; desc: string }[];
}

const ENABLEMENT_TOPICS: EnablementTopic[] = [
  {
    id: "detailing-aids",
    tabLabel: "Detailing Aids",
    tag: "08 / DETAILING AIDS",
    title: "Detailing Aids Quick Viewer",
    subtitle: "Present approved product visual aids right inside Quick Proof during doctor and clinic calls.",
    badge: "IN-CALL PRESENTATION",
    badgeBg: "#DBEAFE",
    badgeText: BRAND.blue,
    cards: [
      { title: "One-Tap Quick Viewer", desc: "Open visual aids directly from the Quick Proof screen" },
      { title: "Always Up-to-Date", desc: "Centralized product decks managed by marketing & admins" },
      { title: "Faster Clinic Calls", desc: "No searching through phone galleries or external PDFs" },
    ],
  },
  {
    id: "learning-materials",
    tabLabel: "Learning Materials",
    tag: "09 / LEARNING MATERIALS",
    title: "Learning & Training Materials",
    subtitle: "On-demand product knowledge, training modules, and onboarding references for the entire sales force.",
    badge: "TRAINING & ONBOARDING",
    badgeBg: "#FEF3C7",
    badgeText: BRAND.amber,
    cards: [
      { title: "Product Knowledge Guides", desc: "Structured study materials for every product line" },
      { title: "New PSR & DSM Onboarding", desc: "Self-paced reference library to get new reps field-ready" },
      { title: "Anytime Access", desc: "Available across ZyreMS Web and Mobile App" },
    ],
  },
  {
    id: "masterlist",
    tabLabel: "Masterlists",
    tag: "10 / MASTERLIST DATABASE",
    title: "Doctors, Trade Outlets & Hospitals Directory",
    subtitle: "A centralized masterlist database that helps new PSRs and DSMs learn their assigned area fast.",
    badge: "NEW PSR & DSM READY",
    badgeBg: "#D1FAE5",
    badgeText: BRAND.emerald,
    cards: [
      { title: "Doctors Masterlist", desc: "Specialties, clinic schedules & assigned territories" },
      { title: "Trade Outlets Masterlist", desc: "Pharmacies, drugstores & retail partner accounts" },
      { title: "Hospitals Masterlist", desc: "Institutional accounts mapped by district & area code" },
    ],
  },
];

export const EnablementReportsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const perTopicSec = 7;
  const activeIndex = Math.min(ENABLEMENT_TOPICS.length - 1, Math.floor(frame / (perTopicSec * fps)));
  const topic = ENABLEMENT_TOPICS[activeIndex];
  const topicStartSec = activeIndex * perTopicSec;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.white,
        fontFamily: "system-ui, -apple-system, sans-serif",
        padding: "56px 90px 120px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ fontSize: 18, fontWeight: 800, color: BRAND.blue, letterSpacing: 1.4 }}>{topic.tag}</div>
        <h2 style={{ fontSize: 48, fontWeight: 800, color: BRAND.navy, margin: "6px 0 0" }}>{topic.title}</h2>
      </div>

      <div style={{ display: "flex", justifyContent: "center", flex: 1, alignItems: "center" }}>
        <BrowserFrame title={`ZyreMS — ${topic.title}`} url={`https://zyrems.app/${topic.id}`} width={1680} height={660}>
          <div style={{ padding: 42, backgroundColor: BRAND.surface, height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <p style={{ fontSize: 24, color: BRAND.slate700, margin: 0, maxWidth: 1100 }}>{topic.subtitle}</p>
              <span style={{ padding: "8px 18px", borderRadius: 99, backgroundColor: topic.badgeBg, color: topic.badgeText, fontSize: 15, fontWeight: 800 }}>
                {topic.badge}
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 26, flex: 1, marginTop: 28 }}>
              {topic.cards.map((card, idx) => (
                <FadeSlide key={card.title} delaySec={topicStartSec + 0.3 + idx * 0.9} durationSec={0.55} style={{ display: "flex" }}>
                  <div
                    style={{
                      flex: 1,
                      backgroundColor: BRAND.white,
                      borderRadius: 22,
                      padding: 32,
                      border: `1px solid ${BRAND.slate200}`,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: "0 14px 32px rgba(15, 23, 42, 0.05)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          width: 44,
                          height: 44,
                          borderRadius: 12,
                          backgroundColor: BRAND.ice,
                          color: BRAND.navy,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 20,
                          fontWeight: 800,
                          marginBottom: 18,
                        }}
                      >
                        {idx + 1}
                      </div>
                      <div style={{ fontSize: 28, fontWeight: 800, color: BRAND.navy, lineHeight: 1.2 }}>{card.title}</div>
                      <div style={{ fontSize: 20, color: BRAND.slate500, marginTop: 14, lineHeight: 1.45 }}>{card.desc}</div>
                    </div>
                  </div>
                </FadeSlide>
              ))}
            </div>
          </div>
        </BrowserFrame>
      </div>
    </AbsoluteFill>
  );
};
