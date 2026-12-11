import PageHeader from "../components/layout/PageHeader";
import CompanyIntro from "../components/about/CompanyIntro";
import CompanyVision from "../components/about/CompanyVision";
import CompanyMission from "../components/about/CompanyMission";
import TeamSection from "../components/about/TeamSection";
import ContactCTA from "../components/home/ContactCTA";

const About = () => {
  return (
    <>
      <PageHeader
        eyebrow="SENSIS MARKETING • EST. 2020"
        title="About Sensis"
        subtitle="Founded by Mr. Mehran Malik in Islamabad—building brands and fostering connections across cultures since 2010."
        breadcrumbLabel="About Us"
      />
      <CompanyIntro />
      <CompanyVision />
      <CompanyMission />
      <TeamSection />
      <ContactCTA />
    </>
  );
};

export default About;