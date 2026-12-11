import { useState } from "react";
import {
  Palette,
  Newspaper,
  Video,
  Megaphone,
  Gift,
  Calendar,
  Search,
  Radio,
} from "lucide-react";
import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/common/SectionTitle";
import ServiceCard from "../components/services/ServiceCard";
import ContactCTA from "../components/home/ContactCTA";
import { servicesData } from "../data/servicesData";

const iconMap = {
  1: Palette,
  2: Newspaper,
  3: Video,
  4: Megaphone,
  5: Gift,
  6: Calendar,
  7: Search,
  8: Radio,
};

const categories = [
  "All Services",
  "Creative & Production",
  "Print, Electronic & Outdoor",
  "Strategy, Events & Promo",
];

const Services = () => {
  const [activeCategory, setActiveCategory] = useState("All Services");

  const enrichedServices = servicesData.map((srv) => ({
    ...srv,
    icon: iconMap[srv.id] || Palette,
  }));

  const filtered =
    activeCategory === "All Services"
      ? enrichedServices
      : enrichedServices.filter((s) => s.category === activeCategory);

  return (
    <>
      <PageHeader
        eyebrow="FULL-SERVICE CAPABILITIES"
        title="Our Services"
        subtitle="From Creative & Designing, Print Media, and Audio/Video Production to Outdoor Media, Promotional Supplies, Event Management, and Strategy."
        breadcrumbLabel="Services"
      />

      <section className="section services-page-section">
        <div className="container">
          <SectionTitle
            badge="360° AGENCY EXECUTION"
            eyebrow="WHAT WE OFFER"
            title="Integrated Solutions Across Every Channel."
            description="Hover over any service card to preview sample designs and deliverables, or filter by department."
          />

          <div className="services-filter-bar">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="services-grid">
            {filtered.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
};

export default Services;