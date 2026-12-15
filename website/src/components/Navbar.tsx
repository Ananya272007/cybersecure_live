import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, Scale } from "lucide-react";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Understanding the Act", to: "/understanding-the-act" },
  { label: "Your Rights", to: "/your-rights" },
  { label: "Companies", to: "/company-responsibilities" },
  { label: "Cases", to: "/real-world-cases" },
  { label: "Data Breaches", to: "/data-breaches" },
  { label: "Penalties", to: "/penalties" },
  { label: "Take Action", to: "/take-action" },
  { label: "About", to: "/about" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F2537]/10 bg-[#FAF8F5]/95 backdrop-blur-sm">
      {/* Top Row: Brand + Mobile Toggle */}
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 text-[#0F2537] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D6F63] rounded-md"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2537] text-[#FAF8F5]">
            <Scale className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-base font-bold tracking-tight">
              CyberSecure
            </span>
            <span className="hidden text-[11px] font-medium text-[#0F2537]/65 sm:block">
              Understanding Your Digital Privacy
            </span>
          </div>
        </NavLink>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex items-center justify-center rounded-lg border border-[#0F2537]/15 p-2 text-[#0F2537] hover:bg-[#EFECE6] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Second Row: All 9 Navigation Links */}
      <nav
        className="hidden border-t border-[#0F2537]/8 bg-[#FAF8F5] lg:block"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex max-w-6xl items-center gap-1 px-4 py-1.5 sm:px-6 overflow-x-auto">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-[#0F2537] text-[#FAF8F5] font-semibold"
                    : "text-[#0F2537]/80 hover:bg-[#EFECE6] hover:text-[#0F2537]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0F2537]/10 bg-[#FAF8F5] px-4 pb-5 pt-3 lg:hidden">
          <nav className="grid grid-cols-1 gap-1 sm:grid-cols-2" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2.5 text-sm font-medium ${
                    isActive
                      ? "bg-[#0F2537] text-[#FAF8F5] font-semibold"
                      : "text-[#0F2537]/80 hover:bg-[#EFECE6]"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
