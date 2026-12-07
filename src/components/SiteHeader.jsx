import { useState } from "react";
import { ArrowRight, X } from "lucide-react";
import { Link } from "react-router-dom";

const links = [
  ["Home", "/"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Services", "/services"],
  ["Contact", "/contact"],
];

function Navigation({ active, className, linkClass }) {
  return (
    <nav aria-label="Main navigation" className={className}>
      {links.map(([label, href]) => (
        <Link
          key={href}
          to={href}
          aria-current={active === label ? "page" : undefined}
          className={`relative flex h-[32px] items-center border-b-[3px] pt-[2px] font-manrope font-semibold text-[var(--nav-text)] transition-colors hover:text-[var(--slate-button)] ${linkClass} ${
            active === label ? "border-[#293A40]" : "border-transparent"
          }`}
        >
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default function SiteHeader({ active }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="relative z-30 mx-auto flex h-[80px] max-w-[1394px] items-center px-[41px] pr-[67px] pt-[24px] max-[1176px]:h-[72px] max-[1176px]:px-[24px] max-[1176px]:pt-[20px] max-[833px]:px-[20px] max-md:h-[60px] max-md:px-[24px] max-md:pr-[24px] max-md:pt-[20px]"
    >
      <Link
        aria-label="C&M Monument Company home"
        to="/"
        className="block h-auto w-[330px] shrink-0 max-[1176px]:w-[220px] max-[833px]:w-[190px] max-md:h-[40px] max-md:w-[210px]"
      >
        <img
          src="/assets/company-header-logo.png"
          alt="C&M Monument Company"
          className="h-auto w-full object-contain"
        />
      </Link>

      <Navigation
        active={active}
        linkClass="text-[16px]"
        className="ml-auto mr-[120px] flex w-[417px] shrink-0 items-center justify-between max-[1176px]:hidden"
      />
      <Link
        to="/quote"
        className="inline-flex h-[52px] w-[201px] shrink-0 items-center justify-center gap-[9px] rounded-full bg-[var(--navy)] px-[16px] font-manrope text-[14px] font-bold text-white transition-colors hover:brightness-95 max-[1176px]:hidden"
      >
        Request a Quote
        <ArrowRight aria-hidden="true" className="h-[16px] w-[16px]" />
      </Link>

      <Navigation
        active={active}
        linkClass="text-[14px] max-[833px]:text-[12px]"
        className="hidden shrink-0 items-center justify-between max-[1176px]:ml-auto max-[1176px]:mr-[68px] max-[1176px]:flex max-[1176px]:w-[310px] max-[833px]:mr-[32px] max-[833px]:w-[270px] max-md:hidden"
      />
      <Link
        to="/quote"
        className="hidden h-[48px] w-[160px] shrink-0 items-center justify-center gap-[7px] rounded-full bg-[var(--navy)] px-[10px] font-manrope text-[12px] font-bold text-white transition-colors hover:brightness-95 max-[1176px]:inline-flex max-[833px]:h-[44px] max-[833px]:w-[150px] max-[833px]:text-[11px] max-md:hidden"
      >
        Request a Quote
        <ArrowRight aria-hidden="true" className="h-[14px] w-[14px]" />
      </Link>

     <button
  type="button"
  aria-controls="mobile-navigation"
  aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
  aria-expanded={menuOpen}
  onClick={() => setMenuOpen((open) => !open)}
  className="ml-auto hidden h-[30px] w-[30px] items-center justify-center text-[var(--navy)] max-md:flex"
>
  {menuOpen ? (
    <X className="h-[22px] w-[22px]" />
  ) : (
    <span aria-hidden="true" className="flex w-[30px] flex-col gap-[5px]">
      <span className="h-[2px] w-full rounded-full bg-current" />
      <span className="h-[2px] w-full rounded-full bg-current" />
      <span className="h-[2px] w-full rounded-full bg-current" />
    </span>
  )}
</button>
{/* Mobile Sidebar Overlay */}
<div
  onClick={() => setMenuOpen(false)}
  aria-hidden="true"
  className={`fixed inset-x-0 top-[60px] bottom-0 z-40
    bg-black/30 transition-opacity duration-300 md:hidden
    ${
      menuOpen
        ? "opacity-100"
        : "pointer-events-none opacity-0"
    }`}
/>

{/* Mobile Sidebar */}
<nav
  id="mobile-navigation"
  aria-label="Mobile navigation"
  inert={!menuOpen}
  className={`fixed right-0 top-[60px] z-50
    flex h-[calc(100dvh-60px)] w-[80%] max-w-[360px]
    flex-col overflow-y-auto
    bg-gradient-to-b
    from-[var(--surface-top)]
    to-[var(--surface-bottom)]
    px-[24px] py-[30px]
    shadow-[-10px_0_30px_rgba(21,35,43,0.12)]
    transition-transform duration-300 ease-in-out
    md:hidden
    ${
      menuOpen
        ? "translate-x-0"
        : "translate-x-full"
    }`}
>
  <div className="flex flex-col gap-[12px]">
    {links.map(([label, href]) => (
      <Link
        key={href}
        to={href}
        onClick={() => setMenuOpen(false)}
        aria-current={active === label ? "page" : undefined}
        className={`rounded-[8px] px-[16px] py-[14px]
          font-manrope text-[16px] font-semibold
          transition-colors duration-200
          ${
            active === label
              ? "bg-[#DDE5E6] text-[var(--ink)]"
              : "text-[var(--body)] hover:bg-[#E5EBED]"
          }`}
      >
        {label}
      </Link>
    ))}
  </div>

  <Link
    to="/quote"
    onClick={() => setMenuOpen(false)}
    className="mt-auto mb-[10px] inline-flex min-h-[48px]
      shrink-0 items-center justify-center gap-[10px]
      rounded-full bg-[var(--navy)] px-[16px]
      font-manrope text-[14px] font-bold text-white"
  >
    Request a Quote
    <ArrowRight
      aria-hidden="true"
      className="h-[16px] w-[16px]"
    />
  </Link>
</nav>
    </header>
  );
}
