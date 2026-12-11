import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const Button = ({
  children,
  to,
  href,
  onClick,
  type = "button",
  variant = "primary",
  showIcon = true,
  className = "",
}) => {
  const classes = `btn btn-${variant} ${className}`.trim();

  const content = (
    <>
      <span>{children}</span>
      {showIcon && <ArrowUpRight size={18} className="btn-icon" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick}>
      {content}
    </button>
  );
};

export default Button;