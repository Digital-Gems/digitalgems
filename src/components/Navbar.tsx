import { useState } from "react";
import LOGO_SRC from "@/assets/logo";

const MAILTO = `mailto:info@digitalgems.co.za?subject=${encodeURIComponent("Enquiry from digitalgems.co.za")}`;

const links = [
  { label: "Solutions", href: "/#services" },
  { label: "Examples", href: "/#examples" },
  { label: "How It Works", href: "/#how" },
  { label: "Industries", href: "/#industries" },
  { label: "About", href: "/about" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-5 md:px-10 lg:px-[60px] py-4 md:py-5"
      style={{
        background: "hsl(var(--bg) / 0.85)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid hsl(var(--teal) / 0.12)",
      }}
    >
      <a href="/">
        <img
          src={LOGO_SRC}
          alt="Digital Gems"
          className="h-[60px] md:h-[75px] lg:h-[90px]"
          style={{ mixBlendMode: "screen", filter: "brightness(1.1)" }}
        />
      </a>

      {/* Desktop nav */}
      <ul className="hidden lg:flex items-center gap-6 xl:gap-9 list-none">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} className="text-dg-grey no-underline text-[0.8rem] xl:text-[0.9rem] font-medium tracking-[0.04em] uppercase transition-colors hover:text-dg-white">{l.label}</a>
          </li>
        ))}
        <li>
          <a
            href={MAILTO}
            className="inline-flex items-center rounded-lg no-underline text-[0.8rem] xl:text-[0.85rem] transition-all"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              background: "hsl(170 100% 45%)",
              color: "hsl(213 56% 6%)",
              padding: "9px 18px",
            }}
          >
            Email Me
          </a>
        </li>
      </ul>

      {/* Mobile hamburger */}
      <button
        className="lg:hidden flex flex-col gap-1.5 p-2"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span className={`block w-6 h-0.5 bg-dg-white transition-all ${open ? "rotate-45 translate-y-2" : ""}`} />
        <span className={`block w-6 h-0.5 bg-dg-white transition-all ${open ? "opacity-0" : ""}`} />
        <span className={`block w-6 h-0.5 bg-dg-white transition-all ${open ? "-rotate-45 -translate-y-2" : ""}`} />
      </button>

      {/* Mobile menu */}
      {open && (
        <div
          className="absolute top-full left-0 right-0 flex flex-col gap-4 px-5 py-6 lg:hidden"
          style={{
            background: "hsl(var(--bg) / 0.95)",
            backdropFilter: "blur(20px)",
            borderBottom: "1px solid hsl(var(--teal) / 0.12)",
          }}
        >
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-dg-grey no-underline text-[0.9rem] font-medium tracking-[0.04em] uppercase transition-colors hover:text-dg-white"
            >
              {l.label}
            </a>
          ))}
          <a
            href={MAILTO}
            onClick={() => setOpen(false)}
            className="inline-flex items-center justify-center rounded-lg no-underline text-[0.85rem]"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              background: "hsl(170 100% 45%)",
              color: "hsl(213 56% 6%)",
              padding: "11px 22px",
            }}
          >
            Email Me
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
