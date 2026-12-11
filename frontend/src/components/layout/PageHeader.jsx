import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import Container from "./Container";

const PageHeader = ({
  title,
  subtitle,
  eyebrow = "SENSIS MARKETING • ISLAMABAD",
  breadcrumbLabel,
}) => {
  const activeCrumb = breadcrumbLabel || title;

  return (
    <section className="page-header">
      <div className="page-header-grid" />
      <div className="page-header-glow" />

      <Container className="page-header-inner">
        <span className="cta-gold-pill">{eyebrow}</span>

        <h1>{title}</h1>

        {subtitle && <p>{subtitle}</p>}

        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={14} className="breadcrumb-sep" />
          <span className="breadcrumb-current">{activeCrumb}</span>
        </nav>
      </Container>
    </section>
  );
};

export default PageHeader;