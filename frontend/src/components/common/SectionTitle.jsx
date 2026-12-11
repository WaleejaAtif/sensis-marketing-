const SectionTitle = ({
  eyebrow,
  title,
  description,
  badge,
  centered = false,
  className = "",
}) => {
  return (
    <div
      className={`section-title ${centered ? "centered" : ""} ${className}`.trim()}
    >
      {badge && <span className="section-gold-badge">{badge}</span>}

      {eyebrow && (
        <span className="eyebrow">
          <span className="eyebrow-line" />
          {eyebrow}
        </span>
      )}

      <h2>{title}</h2>

      {description && <p>{description}</p>}
    </div>
  );
};

export default SectionTitle;