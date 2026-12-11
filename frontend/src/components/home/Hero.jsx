import { Link } from "react-router-dom";
import { ArrowUpRight, Play, Star } from "lucide-react";

const servicePills = [
  "Branding & Creative",
  "Strategy & Research",
  "Print & Electronic Media",
  "Outdoor & Event Mgmt",
];

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-grid-bg" />
      <div className="hero-overlay" />

      <div className="container hero-layout">
        <div className="hero-main">
          <div className="hero-top-bar">
            <span>Smarter Campaigns.</span>
            <span>Cross-Cultural Reach.</span>
            <span>Islamabad • Nationwide.</span>
          </div>

          <span className="hero-tag">
            <span className="status-dot" />
            FULL-FLEDGED ADVERTISING AGENCY • EST. 2020
          </span>

          <h1>
            CREATIVE <span>AGENCY</span>
            <br />
            THAT BUILDS <span>BRANDS.</span>
          </h1>

          <p>
            We bridge gaps, build exciting brands, and foster meaningful
            connections across cultures through strategic marketing, bold
            creativity, and cross-platform execution.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="hero-pill-cta">
              <span>Book an Appointment</span>
              <span className="hero-pill-circle">
                <ArrowUpRight size={18} />
              </span>
            </Link>

            <Link to="/services" className="hero-secondary">
              <span className="play-icon">
                <Play size={15} />
              </span>
              <span>Explore Services</span>
            </Link>
          </div>
        </div>

        <aside className="hero-side-pills" aria-label="Core capabilities">
          {servicePills.map((item) => (
            <span className="hero-cap-pill" key={item}>
              • {item}
            </span>
          ))}
        </aside>
      </div>

      <div className="container hero-bottom-strip">
        <div className="hero-stat-glass">
          <strong>2010 → 2020</strong>
          <span>Design House to Full Agency</span>
        </div>

        <div className="hero-rating-box">
          <div className="hero-stars" aria-label="5 out of 5 stars">
            <Star size={15} fill="#FFB800" color="#FFB800" />
            <Star size={15} fill="#FFB800" color="#FFB800" />
            <Star size={15} fill="#FFB800" color="#FFB800" />
            <Star size={15} fill="#FFB800" color="#FFB800" />
            <Star size={15} fill="#FFB800" color="#FFB800" />
          </div>
          <div className="hero-rating-score">
            <strong>4.9/5</strong>
            <span>Multi-Industry Brands &amp; Events Across Pakistan</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;