import { Link } from "react-router-dom";
import { ArrowUpRight, Users } from "lucide-react";
import { teamData } from "../../data/teamData";

const TeamSection = () => {
  return (
    <section className="section team-section">
      <div className="container">
        <div className="section-title centered">
          <span className="section-gold-badge">
            <Users size={12} style={{ marginRight: 6, verticalAlign: "middle" }} />
            CREATIVE • MEDIA • MARKETING • EVENT MANAGEMENT
          </span>
          <span className="eyebrow">
            <span className="eyebrow-line" />
            OUR TEAM
          </span>
          <h2>Professionals Setting High Standards.</h2>
          <p>
            Sensis Marketing is a collaborative team of professionals working to
            raise the bar in advertising by introducing fresh ideas and elevating
            the quality of every deliverable.
          </p>
        </div>

        <div className="team-grid">
          {teamData.slice(0, 3).map((member) => (
            <div className="team-card" key={member.id}>
              <img src={member.image} alt={member.name} />
              <div className="team-info">
                <span className="team-gold-label">DEPARTMENT</span>
                <h3>{member.name}</h3>
                <p>{member.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="center-button">
          <Link to="/team" className="text-link">
            Explore All Departments &amp; Team <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;