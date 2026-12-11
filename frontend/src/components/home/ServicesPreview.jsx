import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Palette,
  Newspaper,
  Video,
  Megaphone,
  Gift,
  Calendar,
} from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import ServiceCard from "../services/ServiceCard";
import { servicesData } from "../../data/servicesData";

const previewIcons = {
  1: Palette,
  2: Newspaper,
  3: Video,
  4: Megaphone,
  5: Gift,
  6: Calendar,
};

const ServicesPreview = () => {
  const featured = servicesData.slice(0, 6).map((service) => ({
    ...service,
    icon: previewIcons[service.id] || Palette,
  }));

  return (
    <section id="services-section" className="section services-section">
      <div className="container">
        <div className="section-heading-row">
          <SectionTitle
            badge="360° AGENCY SOLUTIONS"
            eyebrow="OUR SERVICES"
            title="Full-Service Advertising & Brand Execution."
            description="Hover over any service to preview sample designs across creative, print, broadcast, outdoor, and events."
          />

          <Link to="/services" className="text-link">
            <span>View All Services</span>
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="services-grid">
          {featured.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;