import { Eye, Target, CheckCircle2, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const visionPoints = [
  "Constantly digging, probing, learning, and experimenting with alternative solutions",
  "Promoting clients, brands, products, events, and people with cross-platform tactics",
  "Delivering results within budget constraints while consistently meeting deadlines",
];

const missionPoints = [
  "Merging the latest marketing techniques with strategic thinking and creative execution",
  "Developing long-term client relationships through innovative solutions",
  "Providing round-the-clock support and reliable agency services",
];

const VisionMission = ({ showHeader = false }) => {
  return (
    <section id="vision-mission-section" className="section vision-section">
      <div className="container vision-grid">
        <div className="vision-image">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=900"
            alt="Strategy and creative planning session at Sensis Marketing"
          />
          <div className="vision-float-tag">
            <span>ON BUDGET • ON DEADLINE</span>
          </div>
          <div className="vision-stat-overlay">
            <strong>100%</strong>
            <span>Goal-Driven Cross-Platform Execution</span>
          </div>
        </div>

        <div className="vision-content">
          <span className="section-gold-badge">DISCOVER • STRATEGIZE • DELIVER</span>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            {showHeader ? "SENSIS PURPOSE" : "VISION & MISSION"}
          </span>
          <h2>Research-Backed Ideas. Purpose-Driven Execution.</h2>
          <p className="vision-intro-copy">
            Creativity is our passion and delivering results is our standard—guiding
            clients to identify clear goals and executing cross-platform tactics
            across cultures.
          </p>

          <div className="vision-item">
            <div className="vision-icon">
              <Eye size={24} />
            </div>
            <div>
              <h3>Our Vision</h3>
              <p>
                Discover more effective ways to communicate with our clients&apos;
                target markets by constantly digging, probing, learning, and
                experimenting with alternative solutions within budget and deadlines.
              </p>
              <ul className="vision-sublist">
                {visionPoints.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={14} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="vision-item">
            <div className="vision-icon">
              <Target size={24} />
            </div>
            <div>
              <h3>Our Mission</h3>
              <p>
                Help our clients grow their companies and nurture their brands with
                well-crafted marketing communication, strategic thinking, creative
                executions, and round-the-clock support.
              </p>
              <ul className="vision-sublist">
                {missionPoints.map((point) => (
                  <li key={point}>
                    <CheckCircle2 size={14} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="vision-footer-row">
            <div className="vision-pillars">
              <span>
                <CheckCircle2 size={15} /> Qualitative &amp; Quantitative Research
              </span>
              <span>
                <CheckCircle2 size={15} /> Long-Term Brand Partnerships
              </span>
            </div>

            <Link to="/contact" className="text-link">
              <span>Work With Us</span>
              <span className="text-link-icon" aria-hidden="true">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;