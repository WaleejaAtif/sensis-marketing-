import { Target, Compass } from "lucide-react";

const CompanyMission = () => {
  return (
    <section className="section mission-section">
      <div className="container mission-grid">
        <div className="mission-content">
          <span className="eyebrow">
            <span className="eyebrow-line" />
            OUR MISSION
          </span>
          <h2>Helping Clients Grow and Nurture Lasting Brands.</h2>
          <p>
            Our mission is to help our clients grow their companies and nurture
            their brands with well-crafted marketing communication. We are
            passionate about merging the latest marketing techniques with
            strategic thinking and highly creative executions.
          </p>
          <p>
            Beyond individual campaigns, we focus on developing long-term
            client relationships through innovative solutions, reliable execution,
            and round-the-clock support and services.
          </p>
        </div>

        <div className="mission-visual">
          <div className="mission-badge">STRATEGIC GROWTH</div>
          <Target size={92} strokeWidth={1.3} />
          <span>THINK. CREATE. CONNECT.</span>
          <div className="mission-sub">
            <Compass size={15} />
            <span>Round-the-Clock Client Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompanyMission;