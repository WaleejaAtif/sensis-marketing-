import { Compass, Layers, MapPin, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Compass,
    tag: "INSIGHT-LED",
    title: "Strategy & Research Core",
    description:
      "Qualitative, quantitative, syndicated, and usability research paired with customer journey modeling and segmentation.",
  },
  {
    icon: Layers,
    tag: "CREATIVE & MEDIA",
    title: "End-to-End Production",
    description:
      "Logos, packaging, transcreation, print, TV/radio/cable commercials, animations, and digital campaigns.",
  },
  {
    icon: MapPin,
    tag: "NATIONWIDE REACH",
    title: "Outdoor, BTL & Events",
    description:
      "Billboards, transit, flex fabrication, product launches, concerts, roadshows, and conferences across Pakistan.",
  },
  {
    icon: ShieldCheck,
    tag: "RELIABLE PARTNER",
    title: "Budgets, Deadlines & Care",
    description:
      "Disciplined execution within budget constraints and timelines, backed by round-the-clock client support.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="section why-section">
      <div className="container">
        <div className="section-title centered">
          <span className="section-gold-badge">WHY SENSIS MARKETING</span>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            THE SENSIS EDGE
          </span>
          <h2>Strategy Meets Bold Creative Execution.</h2>
          <p>
            Every campaign is engineered to connect audiences, strengthen brand
            equity, and deliver measurable impact.
          </p>
        </div>

        <div className="features-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div className="feature-card" key={feature.title}>
                <div className="feature-top">
                  <div className="feature-icon-box">
                    <Icon size={24} />
                  </div>
                  <span className="feature-gold-tag">{feature.tag}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;