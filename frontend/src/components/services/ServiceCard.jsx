import { useState, useEffect } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const ServiceCard = ({ service }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  if (!service) return null;

  const isValidComponent =
    typeof service.icon === "function" ||
    (typeof service.icon === "object" &&
      service.icon !== null &&
      "$$typeof" in service.icon);

  const Icon = isValidComponent ? service.icon : Sparkles;
  const gallery = Array.isArray(service.gallery)
    ? service.gallery.filter((item) => item && item.image)
    : [];

  useEffect(() => {
    setActiveIndex(0);
  }, [service.id]);

  const handlePrev = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (gallery.length === 0) return;
    setActiveIndex((prev) => (prev === 0 ? gallery.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (gallery.length === 0) return;
    setActiveIndex((prev) => (prev === gallery.length - 1 ? 0 : prev + 1));
  };

  const currentSlide = gallery[activeIndex] || null;

  return (
    <article
      className={`service-card is-flippable ${isFlipped ? "is-flipped" : ""}`}
      onMouseLeave={() => setIsFlipped(false)}
    >
      <div className="service-card-inner">
        {/* FRONT FACE */}
        <div className="service-card-face service-card-front">
          <div>
            <div className="service-card-top">
              <div
                className="service-icon service-icon-trigger"
                title="Hover to preview designs"
                tabIndex={0}
                role="button"
                aria-label={`Preview ${service.title} designs`}
                onMouseEnter={() => setIsFlipped(true)}
                onFocus={() => setIsFlipped(true)}
              >
                <Icon size={25} strokeWidth={1.8} />
              </div>
              <span className="service-number">{service.number || "01"}</span>
            </div>

            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>

          <Link
            to="/contact"
            state={{ selectedService: service.title }}
            className="service-bottom"
          >
            <span>INQUIRE SERVICE</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* BACK FACE */}
        <div className="service-card-face service-card-back">
          <div className="service-back-header">
            <h3 className="service-back-title">{service.title}</h3>
            <span className="service-back-subtitle">Sample Designs</span>
          </div>

          {currentSlide ? (
            <div className="service-carousel">
              <div className="service-carousel-stage">
                <img src={currentSlide.image} alt={currentSlide.title} />

                <span className="service-carousel-tag">{currentSlide.tag}</span>

                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="service-carousel-arrow prev"
                      onClick={handlePrev}
                      title="Previous design"
                      aria-label="Previous design"
                    >
                      <ChevronLeft size={18} />
                    </button>

                    <button
                      type="button"
                      className="service-carousel-arrow next"
                      onClick={handleNext}
                      title="Next design"
                      aria-label="Next design"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </>
                )}
              </div>

              <div className="service-carousel-meta">
                <strong>{currentSlide.title}</strong>
                {gallery.length > 1 && (
                  <div className="service-carousel-dots">
                    {gallery.map((slide, idx) => (
                      <button
                        key={`${slide.title}-${idx}`}
                        type="button"
                        className={`carousel-dot ${idx === activeIndex ? "active" : ""}`}
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`View design ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="service-carousel-empty">
              <p>Design samples coming soon for {service.title}.</p>
            </div>
          )}
        </div>
      </div>
    </article>
  );
};

export default ServiceCard;