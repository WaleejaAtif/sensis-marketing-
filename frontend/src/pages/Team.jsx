import PageHeader from "../components/layout/PageHeader";
import ContactCTA from "../components/home/ContactCTA";
import { teamData } from "../data/teamData";
import { Users, Lightbulb, Radio, CalendarDays } from "lucide-react";

const departments = [
  {
    name: "Creative",
    focus: "Concepting, logos, collateral, transcreation & production",
    icon: Lightbulb,
  },
  {
    name: "Media",
    focus: "Print, TV/radio/cable, outdoor/BTL & digital placements",
    icon: Radio,
  },
  {
    name: "Marketing",
    focus: "Research, customer segmentation, planning & brand growth",
    icon: Users,
  },
  {
    name: "Event Management",
    focus: "Set fabrication, launches, roadshows, concerts & conferences",
    icon: CalendarDays,
  },
];

const Team = () => {
  return (
    <>
      <PageHeader
        eyebrow="COLLABORATIVE EXCELLENCE"
        title="Our Team"
        subtitle="Dedicated professionals across Creative, Media, Marketing, and Event Management setting high advertising standards."
        breadcrumbLabel="Our Team"
      />

      <section className="section team-page-section">
        <div className="container">
          <div className="section-title centered">
            <span className="section-gold-badge">TEAM WORK</span>
            <span className="eyebrow">
              <span className="eyebrow-line" />
              OUR PEOPLE
            </span>
            <h2>Different Talents. One Shared Vision.</h2>
            <p>
              Our specialists collaborate across strategy, design, media buying,
              and live production to deliver impactful campaigns on schedule.
            </p>
          </div>

          <div className="team-grid">
            {teamData.map((member) => (
              <div className="team-card" key={member.id}>
                <img src={member.image} alt={member.name} />
                <div className="team-info">
                  <span className="team-gold-label">SENSIS UNIT</span>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="department-section-header">
            <span className="eyebrow">
              <span className="eyebrow-line" />
              CORE DEPARTMENTS
            </span>
            <h3>Four Specialized Pillars Under One Roof</h3>
          </div>

          <div className="department-grid">
            {departments.map((department) => {
              const Icon = department.icon;
              return (
                <div className="department-card" key={department.name}>
                  <div className="dept-icon-wrap">
                    <Icon size={26} />
                  </div>
                  <h3>{department.name}</h3>
                  <p>{department.focus}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
};

export default Team;