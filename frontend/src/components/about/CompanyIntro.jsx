import SectionTitle from "../common/SectionTitle";
import { Building2, Calendar, Globe2 } from "lucide-react";

const milestones = [
  {
    icon: Calendar,
    label: "2010 Design Roots",
    detail: "Started by Mr. Mehran Malik as a dedicated design house",
  },
  {
    icon: Building2,
    label: "2020 Agency Launch",
    detail: "Purpose-built head office established in Islamabad",
  },
  {
    icon: Globe2,
    label: "Cross-Cultural Reach",
    detail: "Multi-industry brand building across Pakistan and beyond",
  },
];

const CompanyIntro = () => {
  return (
    <section className="section about-intro-section">
      <div className="container about-intro-grid">
        <div className="about-intro-left">
          <SectionTitle
            badge="FOUNDED BY MR. MEHRAN MALIK"
            eyebrow="COMPANY INTRODUCTION"
            title="A Journey Built on Hard Work, Creativity & Dedication."
          />

          <div className="about-milestones">
            {milestones.map((item) => {
              const Icon = item.icon;
              return (
                <div className="about-milestone-card" key={item.label}>
                  <div className="milestone-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4>{item.label}</h4>
                    <p>{item.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="about-intro-text">
          <p>
            Founded in 2020 by Mr. Mehran Malik, Sensis Marketing is a
            full-fledged advertising agency with a purpose-built head office in
            Islamabad. His journey of hard work and dedication started in 2010
            when he set up his own design house, which over the years
            transformed into a complete, multi-disciplinary advertising agency.
          </p>
          <p>
            We bridge gaps, build exciting brands, and foster meaningful
            connections across cultures with a diverse marketing approach. Our
            work spans a wide range of industries and services, creating lasting
            relationships between people and brands.
          </p>
          <p>
            By combining strategic planning with creative execution, we help
            clients grow strategically and reach a greater proportion of their
            target audience across every communication channel.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CompanyIntro;