import PageHeader from "../components/layout/PageHeader";
import VisionMission from "../components/home/VisionMission";
import ContactCTA from "../components/home/ContactCTA";

const VisionMissionPage = () => {
  return (
    <>
      <PageHeader
        eyebrow="SENSIS MARKETING • PURPOSE & DIRECTION"
        title="Vision & Mission"
        subtitle="Discovering effective ways to reach target markets and nurturing brands through strategic marketing communication."
        breadcrumbLabel="Vision & Mission"
      />
      <VisionMission showHeader={true} />
      <ContactCTA />
    </>
  );
};

export default VisionMissionPage;