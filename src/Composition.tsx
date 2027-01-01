import React from "react";
import { Composition } from "remotion";
import { ZyreMSPresentationVideo } from "./scenes/ZyreMSLaunchScene";
import { NatConPresentation } from "./scenes/NatConPresentation";
import { StickFigureDemo } from "./scenes/StickFigureDemo";
import { ActionRequestsTutorial } from "./tutorials/ActionRequestsTutorial";
import { AttendanceTutorial } from "./tutorials/AttendanceTutorial";
import { DashboardTutorial } from "./tutorials/DashboardTutorial";
import { DistrictManagementTutorial } from "./tutorials/DistrictManagementTutorial";
import { LiveTrackingTutorial } from "./tutorials/LiveTrackingTutorial";
import { ManageClientsTutorial } from "./tutorials/ManageClientsTutorial";
import { NationwideMasterlistsTutorial } from "./tutorials/NationwideMasterlistsTutorial";
import { ProductMaterialsTutorial } from "./tutorials/ProductMaterialsTutorial";
import { ProofAuthenticationTutorial } from "./tutorials/ProofAuthenticationTutorial";
import { QuickProofTutorial } from "./tutorials/QuickProofTutorial";
import { ReportsTutorial } from "./tutorials/ReportsTutorial";
import { SalesCollectionsTutorial } from "./tutorials/SalesCollectionsTutorial";
import { VehicleMileageTutorial } from "./tutorials/VehicleMileageTutorial";
import { VideoMeetingsTutorial } from "./tutorials/VideoMeetingsTutorial";

const FPS = 30;

export const MyComposition: React.FC = () => {
  return (
    <>
      <Composition
        id="ZyreMSPresentation"
        component={ZyreMSPresentationVideo}
        durationInFrames={72 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TutorialQuickProof"
        component={QuickProofTutorial}
        durationInFrames={60 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TutorialVideoMeetings"
        component={VideoMeetingsTutorial}
        durationInFrames={60 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="TutorialManageClients"
        component={ManageClientsTutorial}
        durationInFrames={60 * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition id="TutorialDashboard" component={DashboardTutorial} durationInFrames={50 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialLiveTracking" component={LiveTrackingTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialProductMaterials" component={ProductMaterialsTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialProofAuthentication" component={ProofAuthenticationTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialSalesCollections" component={SalesCollectionsTutorial} durationInFrames={50 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialActionRequests" component={ActionRequestsTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialAttendance" component={AttendanceTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialVehicleMileage" component={VehicleMileageTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialNationwideMasterlists" component={NationwideMasterlistsTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialDistrictManagement" component={DistrictManagementTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="TutorialReports" component={ReportsTutorial} durationInFrames={40 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="StickFigureDemo" component={StickFigureDemo} durationInFrames={8 * FPS} fps={FPS} width={1920} height={1080} />
      <Composition id="NatConPresentation" component={NatConPresentation} durationInFrames={188 * FPS} fps={FPS} width={1920} height={1080} />
    </>
  );
};
