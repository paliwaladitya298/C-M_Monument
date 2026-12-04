import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const variants = {
  primary: "bg-[var(--navy)] text-white",
  slate: "bg-[var(--slate-button)] text-white",
  light: "border border-[var(--light-button-border)] bg-[var(--light-button)] text-[#24333A]",
};

export default function ArrowButton({
  children,
  to,
  onClick,
  type = "button",
  variant = "primary",
  arrow = true,
  radius = "full",
  className = "",
  disabled = false,
}) {
  const radiusClass = radius === "soft" ? "rounded-[22px]" : "rounded-full";
  const classes = `inline-flex items-center justify-center gap-[10px] ${radiusClass} font-manrope text-[14px] font-bold transition-colors duration-200 hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden="true" className="h-[17px] w-[17px] shrink-0" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
