import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/common/SectionTitle";
import ClientsSection from "../components/home/ClientsSection";
import ContactCTA from "../components/home/ContactCTA";
import { Building2, MapPin, Award } from "lucide-react";

const sectors = [
  {
    icon: Building2,
    title: "Real Estate & Developments",
    description:
      "Gandhara City, Gandhara Enclave, Kohinoor City Chakwal, Property Time, and Khanpur Arcade.",
  },
  {
    icon: Award,
    title: "Corporate, Retail & Media",
    description:
      "Asset Management Group, ECHO by Mehar Group, Home Town Mart, Sahulat Mart, Mavi Beauty Zone, and Global Village.",
  },
  {
    icon: MapPin,
    title: "Cross-Cultural & Nationwide Reach",
    description:
      "Campaigns, outdoor/BTL installations, and brand communication tailored to local and national audiences.",
  },
];

const Clients = () => {
  return (
    <>
      <PageHeader
        eyebrow="TRUSTED PARTNERSHIPS"
        title="Our Clients"
        subtitle="Building meaningful relationships between people and brands across real estate, retail, corporate, and media sectors."
        breadcrumbLabel="Clients"
      />

      <ClientsSection />

      <section className="section sectors-section">
        <div className="container">
          <SectionTitle
            badge="INDUSTRY FOOTPRINT"
            eyebrow="SECTORS WE SERVE"
            title="Diverse Brands. Tailored Communication."
            description="Every client brief is approached with research, strategic planning, and creative execution suited to its market."
          />

          <div className="sectors-grid">
            {sectors.map((sector) => {
              const Icon = sector.icon;
              return (
                <article className="sector-card" key={sector.title}>
                  <div className="sector-icon-box">
                    <Icon size={24} />
                  </div>
                  <h3>{sector.title}</h3>
                  <p>{sector.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
};

export default Clients;