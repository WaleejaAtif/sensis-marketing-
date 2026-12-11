import { Link } from "react-router-dom";
import { ArrowUpRight, Sparkles } from "lucide-react";

const ContactCTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-glow" />
      <div className="container cta-content">
        <span className="cta-gold-pill">
          <Sparkles size={13} /> READY WHEN YOU ARE
        </span>
        <h2>Let&apos;s Create Something Unforgettable Together.</h2>
        <p>
          Have a brand launch, outdoor campaign, media plan, or corporate event
          in mind? Let&apos;s turn your goals into results.
        </p>

        <div className="cta-actions">
          <Link to="/contact" className="hero-pill-cta">
            <span>Start a Conversation</span>
            <span className="hero-pill-circle">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;