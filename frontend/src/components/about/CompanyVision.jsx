import { Eye, Search, Clock } from "lucide-react";

const visionPoints = [
  "Constantly digging, probing, learning, and experimenting with alternative solutions",
  "Promoting clients, brands, products, events, and people with cross-platform tactics",
  "Delivering results within budget constraints while consistently meeting deadlines",
];

const CompanyVision = () => {
  return (
    <section className="about-highlight">
      <div className="about-highlight-glow" />
      <div className="container highlight-content">
        <div className="highlight-icon">
          <Eye size={34} />
        </div>

        <span className="cta-gold-pill">
          <Search size={13} /> DISCOVERING BETTER WAYS
        </span>

        <h2>Our Vision: Communicating With Purpose &amp; Precision.</h2>

        <p>
          Our first vision is discovering more effective ways to communicate with
          our clients&apos; target markets. We help clients identify clear goals
          and take full responsibility for providing cross-platform tactics that
          advise, guide, and deliver measurable results.
        </p>

        <ul className="vision-checklist">
          {visionPoints.map((point) => (
            <li key={point}>
              <Clock size={15} className="vision-check-icon" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default CompanyVision;