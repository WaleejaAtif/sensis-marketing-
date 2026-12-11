import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";
import SectionTitle from "../common/SectionTitle";

const IntroSection = () => {
  return (
    <section className="section intro-section">
      <div className="container intro-grid">
        <div className="intro-image">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=900"
            alt="Sensis Marketing creative and strategy team collaborating"
          />
          <div className="experience-card">
            <Sparkles size={16} className="exp-gold-icon" />
            <strong>2020</strong>
            <span>Founded in Islamabad</span>
          </div>
        </div>

        <div className="intro-content">
          <SectionTitle
            badge="MR. MEHRAN MALIK • DESIGN ROOTED SINCE 2010"
            eyebrow="WHO WE ARE"
            title="Bridging Gaps. Building Exciting Brands."
          />

          <p>
            Founded in 2020 by Mr. Mehran Malik, Sensis Marketing is a
            full-fledged advertising agency with a purpose-built head office in
            Islamabad. His journey of hard work and dedication began in 2010 with
            his own design house, evolving into a complete advertising agency.
          </p>

          <p>
            We find success in helping clients grow strategically by reaching a
            broader audience across cultures, industries, and communication
            channels—building lasting relationships between people and brands.
          </p>

          <div className="intro-highlights">
            <div>
              <strong>4 Core</strong>
              <span>Departments</span>
            </div>
            <div>
              <strong>All Pakistan</strong>
              <span>Outdoor &amp; BTL Reach</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Client Support</span>
            </div>
          </div>

          <Link to="/about" className="text-link">
            Discover Our Story <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default IntroSection;