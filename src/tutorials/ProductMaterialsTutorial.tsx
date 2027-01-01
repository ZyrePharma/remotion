import React from "react";
import { DownloadIcon, FileTextIcon, PillIcon } from "../components/Icons";
import { BRAND } from "../theme";
import { StandardStepItem, TapIndicator, TutorialShell } from "./TutorialShell";

const STEPS: StandardStepItem[] = [
  {
    badge: "Detailing Aids",
    title: "1. Browse Detailing Aids",
    detail:
      "Open Product Materials and select Detailing Aids to view all 22 products, switch between All Products and My Albums, or search by name or category.",
    highlights: [
      "All Products (22) & My Albums",
      "Search by brand or therapeutic class",
      "Instant visual presentation slides",
    ],
    mascotMood: "happy",
    mascotPos: { x: 860, y: 310, dir: "right" },
  },
  {
    badge: "Add Product",
    title: "2. Add & Organize Detailing Slides",
    detail:
      "Managers and Admins can click Add Product at the top-right to upload new detailing aids or organize custom product albums for field calls.",
    highlights: [
      "Click + Add Product to upload",
      "Tag therapeutic category badges",
      "Available online & in Quick Proof",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 1470, y: 235, dir: "right" },
  },
  {
    badge: "Knowledge",
    title: "3. Open Product Knowledge",
    detail:
      "Switch to Product Knowledge in the Product Materials accordion to access training PDFs, clinical references, and onboarding guides.",
    highlights: [
      "Centralized PDF training library",
      "Search documents by title",
      "Great for new PSR & DSM onboarding",
    ],
    mascotMood: "teaching",
    mascotPos: { x: 595, y: 465, dir: "right" },
  },
  {
    badge: "Download & Add",
    title: "4. Download or Upload Documents",
    detail:
      "Click Download on any Product Knowledge card for offline study, or click Add Document at the top-right to share new training files.",
    highlights: [
      "Click Download on any PDF card",
      "Admins: + Add Document button",
      "Ready for field reference ✓",
    ],
    mascotMood: "celebrate",
    mascotPos: { x: 930, y: 460, dir: "right" },
  },
];

export const ProductMaterialsTutorial: React.FC = () => {
  return (
    <TutorialShell
      title="How to Use Product Materials"
      browserTitle="ZyreMS — Product Materials"
      browserUrl="app.zyrems.com/product-materials"
      activeNav="Product Materials"
      subNavItems={["Detailing Aids", "Product Knowledge"]}
      activeSubNavIdx={0}
      audioFolder="product-materials"
      steps={STEPS}
      renderContent={({ activeStepIdx, stepLocalSec }) => {
        const isKnowledge = activeStepIdx >= 2;
        const tapAddProduct = activeStepIdx === 1 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;
        const tapDownload = activeStepIdx === 3 && stepLocalSec >= 2.5 && stepLocalSec < 6.0;

        return (
          <div style={{ flex: 1, padding: "18px 22px", display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 20, fontWeight: 800, color: BRAND.slate900 }}>
                {isKnowledge ? "Product Knowledge" : "Detailing Aid"}
              </div>
              <div
                style={{
                  position: "relative",
                  padding: "7px 14px",
                  borderRadius: 8,
                  backgroundColor: BRAND.blue,
                  color: BRAND.white,
                  fontSize: 11,
                  fontWeight: 700,
                }}
              >
                {isKnowledge ? "+ Add Document" : "+ Add Product"}
                <TapIndicator active={tapAddProduct} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="bottom" />
              </div>
            </div>

            {!isKnowledge ? (
              <>
                <div style={{ display: "flex", justifyContent: "center" }}>
                  <div style={{ display: "flex", gap: 6, backgroundColor: BRAND.white, padding: 4, borderRadius: 10, border: `1px solid ${BRAND.slate200}`, fontSize: 11, fontWeight: 700 }}>
                    <span style={{ padding: "5px 12px", borderRadius: 7, backgroundColor: BRAND.navy, color: BRAND.white }}>All Products 22</span>
                    <span style={{ padding: "5px 12px", color: BRAND.slate500 }}>My Albums 0</span>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                  {[
                    { name: "AMINOZYRE", sub: "5% AMINO ACIDS + 5% SORBITOL", tag: "PARENTERAL NUTRITION" },
                    { name: "CLAVUTEC", sub: "CO-AMOXICLAV", tag: "ANTIBACTERIALS" },
                    { name: "DIAPIPTAZ 4.5", sub: "PIPERACILLIN + TAZOBACTAM", tag: "ANTIBACTERIALS" },
                    { name: "DROXIEM", sub: "HYDROXYZINE HYDROCHLORIDE", tag: "ANTIHISTAMINE" },
                    { name: "GIN Z", sub: "MULTIVITAMIN + MINERALS", tag: "VITAMINS & MINERALS" },
                    { name: "IZO", sub: "ISOSORBIDE DINITRATE", tag: "VASODILATORS" },
                  ].map((p) => (
                    <div key={p.name} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: 12, display: "flex", flexDirection: "column", gap: 6 }}>
                      <div style={{ display: "flex", justifyContent: "flex-end" }}>
                        <span style={{ padding: "2px 6px", borderRadius: 99, backgroundColor: BRAND.ice, color: BRAND.blue, fontSize: 8, fontWeight: 800 }}>
                          {p.tag}
                        </span>
                      </div>
                      <div style={{ height: 54, borderRadius: 8, backgroundColor: BRAND.surface, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <PillIcon size={24} color={BRAND.navy} />
                      </div>
                      <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.slate900 }}>{p.name}</div>
                      <div style={{ fontSize: 9, color: BRAND.slate500 }}>{p.sub}</div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginTop: 6 }}>
                {[
                  { title: "Zyre Pcol, Bacteriology, Antibacterials 2024", file: "Zyre Pcol, Bacteriology 2024.pdf" },
                  { title: "Zyre Antibacterials 2024", file: "Zyre Antibacterials 2024.pdf" },
                  { title: "Zevas", file: "Zevas Dr. Lipid lowering.pdf" },
                  { title: "PPI 2024", file: "PPI 2024.pptx.pdf" },
                ].map((doc, idx) => (
                  <div key={doc.title} style={{ backgroundColor: BRAND.white, border: `1px solid ${BRAND.slate200}`, borderRadius: 12, padding: 14, display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ height: 76, borderRadius: 8, backgroundColor: BRAND.surface, display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                      <FileTextIcon size={28} color={BRAND.slate500} />
                      <span style={{ position: "absolute", top: 6, right: 6, padding: "2px 6px", borderRadius: 99, backgroundColor: BRAND.ice, color: BRAND.blue, fontSize: 9, fontWeight: 800 }}>
                        PDF
                      </span>
                    </div>
                    <div style={{ fontSize: 12, fontWeight: 800, color: BRAND.slate900 }}>{doc.title}</div>
                    <div style={{ fontSize: 10, color: BRAND.slate500 }}>{doc.file}</div>
                    <div
                      style={{
                        position: "relative",
                        alignSelf: "flex-start",
                        padding: "5px 10px",
                        borderRadius: 6,
                        border: `1px solid ${BRAND.slate200}`,
                        fontSize: 10,
                        fontWeight: 700,
                        color: BRAND.slate700,
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                      }}
                    >
                      <DownloadIcon size={11} color={BRAND.slate700} />
                      <span>Download</span>
                      {idx === 0 && <TapIndicator active={tapDownload} progress={(stepLocalSec - 2.5) / 2.5} arrowFrom="top" />}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      }}
    />
  );
};
