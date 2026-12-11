import PageHeader from "../components/layout/PageHeader";
import SectionTitle from "../components/common/SectionTitle";
import ContactCTA from "../components/home/ContactCTA";
import { BarChart3, Compass, Users, Route, CheckCircle2 } from "lucide-react";

const strategyAssets = import.meta.glob(
  "../assets/*.{png,jpg,jpeg,webp,PNG,JPG,JPEG,WEBP}",
  { eager: true, import: "default" }
);

const getAsset = (baseName) => {
  const extensions = ["png", "jpg", "jpeg", "webp", "PNG", "JPG", "JPEG", "WEBP"];
  for (const ext of extensions) {
    const match = strategyAssets[`../assets/${baseName}.${ext}`];
    if (match) return match;
  }
  return "";
};

const researchPillars = [
  {
    icon: BarChart3,
    number: "01",
    title: "Qualitative & Quantitative Research",
    description:
      "Actionable market data, brand audits, and consumer insights from our in-house research team to guide campaigns.",
    image: getAsset("research"),
  },
  {
    icon: Compass,
    number: "02",
    title: "Syndicated & Usability Research",
    description:
      "Category benchmarks and usability testing to sharpen brand positioning, messaging, and campaign effectiveness.",
    image: getAsset("strategy"),
  },
  {
    icon: Route,
    number: "03",
    title: "Customer Journey Modeling",
    description:
      "Mapping how target audiences discover, evaluate, and engage with brands across print, outdoor, broadcast, and digital touchpoints.",
    image: getAsset("vision-target"),
  },
  {
    icon: Users,
    number: "04",
    title: "Account Planning & Segmentation",
    description:
      "Precision audience segmentation and cross-platform media strategy aligned with client budgets and deadlines.",
    image: getAsset("teamwork"),
  },
];

const ResearchStrategy = () => {
  return (
    <>
      <PageHeader
        eyebrow="DATA-DRIVEN INSIGHTS"
        title="Research & Strategy"
        subtitle="Actionable research, customer segmentation, account planning, and cross-platform strategy at the core of every campaign."
        breadcrumbLabel="Research & Strategy"
      />

      <section className="section strategy-page-section">
        <div className="container">
          <SectionTitle
            badge="STRATEGY AT THE CORE"
            eyebrow="HOW WE PLAN"
            title="Insights That Shape Smarter Campaigns."
            description="We dig, probe, learn, and experiment with alternative solutions so every creative and media decision has a clear purpose."
          />

          <div className="strategy-grid-2col">
            {researchPillars.map((item) => {
              const Icon = item.icon;
              return (
                <article className="service-card strategy-card" key={item.number}>
                  <div>
                    <div className="service-card-top">
                      <div className="service-icon">
                        <Icon size={25} strokeWidth={1.8} />
                      </div>
                      <span className="service-number">{item.number}</span>
                    </div>

                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    {item.image && (
                      <div className="strategy-visual-frame">
                        <img src={item.image} alt={item.title} />
                      </div>
                    )}
                  </div>

                  <div className="strategy-card-footer">
                    <CheckCircle2 size={14} />
                    <span>Evidence-Backed Campaign Architecture</span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
};

export default ResearchStrategy;