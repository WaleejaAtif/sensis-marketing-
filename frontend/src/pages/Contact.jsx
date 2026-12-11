
import { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  CheckCircle2,
  Send,
  ChevronDown,
  Check,
} from "lucide-react";
import PageHeader from "../components/layout/PageHeader";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const serviceOptions = [
  "Creative / Designing & Printing",
  "Print Media",
  "Audio/Video Production",
  "Outdoor Media",
  "Promotional Material & Supplies",
  "Event Management",
  "Research & Strategy",
  "Electronic & Social Media",
];

// Pakistani mobile number validation
const validatePhone = (phone) => {
  if (!phone.trim()) return true;

  const cleanedPhone = phone.replace(/[\s-]/g, "");

  return /^(03\d{9}|\+923\d{9}|923\d{9})$/.test(cleanedPhone);
};

const Contact = () => {
  const location = useLocation();
  const preselected = location.state?.selectedService || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: preselected,
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (preselected) {
      setFormData((prev) => ({
        ...prev,
        service: preselected,
      }));
    }
  }, [preselected]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSubmitError("");
  };

  const handleSelectService = (srv) => {
    setFormData((prev) => ({
      ...prev,
      service: srv,
    }));

    setDropdownOpen(false);
    setSubmitError("");
  };

  // Submit contact form to Express backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate phone number before sending data
    if (!validatePhone(formData.phone)) {
      setSubmitError(
        "Please enter a valid Pakistani mobile number (e.g. 03001234567 or +923001234567)."
      );
      return;
    }

    setIsSubmitting(true);
    setSubmitted(false);
    setSubmitError("");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,

          // Backend expects subject, frontend stores service
          subject: formData.service,

          message: formData.message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Unable to submit your inquiry."
        );
      }

      // Show success only after backend confirms saving
      setSubmitted(true);

    } catch (error) {
      console.error("Contact Form Error:", error);

      setSubmitError(
        error.message ||
        "Unable to connect to the server. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="GET IN TOUCH"
        title="Contact Us"
        subtitle="Ready to launch a campaign, plan an event, or build your brand identity? Let's discuss your goals."
        breadcrumbLabel="Contact Us"
      />

      <section id="contact-section" className="section contact-page-section">
        <div className="container contact-grid">

          <div className="contact-info">
            <span className="section-gold-badge">
              ROUND-THE-CLOCK SUPPORT
            </span>

            <h2>Let&apos;s Create Something Memorable.</h2>

            <p>
              Reach out to our Islamabad team for tailored proposals across
              creative design, print, outdoor media, audio/video production, and
              event management.
            </p>

            <div className="contact-item">
              <MapPin size={22} />
              <div>
                <h4>Head Office</h4>
                <p>Islamabad, Pakistan (Nationwide Campaign Execution)</p>
              </div>
            </div>

            <div className="contact-item">
              <Mail size={22} />
              <div>
                <h4>Email Us</h4>
                <p>info@sensismarketing.com</p>
              </div>
            </div>

            <div className="contact-item">
              <Phone size={22} />
              <div>
                <h4>Call Us</h4>
                <p>+92 (051) Official Contact</p>
              </div>
            </div>

            <div className="contact-item">
              <Clock size={22} />
              <div>
                <h4>Working Hours</h4>
                <p>Monday – Saturday: 9:00 AM – 6:00 PM PKT</p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Start a Project</h3>

            {submitted && (
              <div className="form-status-banner">
                <CheckCircle2 size={18} />

                <span>
                  Thank you, <strong>{formData.name || "Partner"}</strong>!
                  Your inquiry
                  {formData.service
                    ? ` for ${formData.service}`
                    : ""}{" "}
                  has been received. Our team will respond shortly.
                </span>
              </div>
            )}

            {submitError && (
              <div className="form-status-banner" role="alert">
                <span>{submitError}</span>
              </div>
            )}

            <label htmlFor="contact-name">Full Name *</label>

            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
            />

            <label htmlFor="contact-email">Email Address *</label>

            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              value={formData.email}
              onChange={handleChange}
            />

            <label htmlFor="contact-phone">Phone / WhatsApp</label>

            <input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="03001234567 or +923001234567"
              maxLength={16}
              value={formData.phone}
              onChange={handleChange}
            />

            <label id="contact-service-label">
              Service Interested In
            </label>

            <div className="custom-select" ref={dropdownRef}>
              <button
                type="button"
                className={`custom-select-trigger ${
                  dropdownOpen ? "open" : ""
                }`}
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
                aria-labelledby="contact-service-label"
                onClick={() => setDropdownOpen((prev) => !prev)}
              >
                <span
                  className={
                    formData.service
                      ? "selected-value"
                      : "placeholder-value"
                  }
                >
                  {formData.service || "Select a service..."}
                </span>

                <ChevronDown
                  size={17}
                  className={`custom-select-arrow ${
                    dropdownOpen ? "rotated" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <ul className="custom-select-menu" role="listbox">
                  {serviceOptions.map((srv) => {
                    const isSelected = formData.service === srv;

                    return (
                      <li
                        key={srv}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <button
                          type="button"
                          className={`custom-select-option ${
                            isSelected ? "active" : ""
                          }`}
                          onClick={() => handleSelectService(srv)}
                        >
                          <span>{srv}</span>
                          {isSelected && <Check size={15} />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <label htmlFor="contact-message">Project Brief *</label>

            <textarea
              id="contact-message"
              name="message"
              rows="4"
              required
              placeholder="Tell us about your brand, target audience, timeline, and campaign requirements..."
              value={formData.message}
              onChange={handleChange}
            />

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send Inquiry"}
              <Send size={16} />
            </button>

          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
