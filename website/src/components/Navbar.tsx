import { useState, useMemo, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Search, Menu, X, ArrowRight, Scale } from "lucide-react";
import { searchIndex } from "../data/searchIndex";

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
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q)
      )
      .slice(0, 7);
  }, [query]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleSelect(route: string) {
    setQuery("");
    setSearchFocused(false);
    setMobileOpen(false);
    navigate(route);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#0F2537]/10 bg-[#FAF8F5]/95 backdrop-blur-sm">
      {/* Top Row: Brand + Search + Mobile Toggle */}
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

        {/* Global Search + Mobile Menu Button */}
        <div className="flex items-center gap-2">
          <div ref={searchRef} className="relative hidden sm:block">
            <label htmlFor="global-search" className="sr-only">
              Search rights, legal terms, cases, or sections
            </label>
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-[#0F2537]/50"
                aria-hidden="true"
              />
              <input
                id="global-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search rights, cases, penalties..."
                className="w-64 rounded-lg border border-[#0F2537]/15 bg-white py-1.5 pl-9 pr-3 text-sm text-[#0F2537] placeholder:text-[#0F2537]/45 focus:border-[#1D6F63] focus:outline-none focus:ring-2 focus:ring-[#1D6F63]/20 md:w-80"
              />
            </div>

            {searchFocused && query.trim().length > 0 && (
              <div
                role="listbox"
                aria-label="Search results"
                className="absolute right-0 mt-2 w-80 overflow-hidden rounded-xl border border-[#0F2537]/15 bg-white shadow-xl md:w-96"
              >
                {results.length === 0 ? (
                  <p className="p-4 text-sm text-[#0F2537]/65">
                    No matching topics found for "{query}".
                  </p>
                ) : (
                  <ul className="divide-y divide-[#0F2537]/10 max-h-80 overflow-y-auto">
                    {results.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(item.route)}
                          className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-[#FAF8F5]"
                        >
                          <div>
                            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#1D6F63]">
                              {item.category}
                            </span>
                            <span className="block text-sm font-semibold text-[#0F2537]">
                              {item.title}
                            </span>
                            <span className="mt-0.5 block line-clamp-2 text-xs text-[#0F2537]/70">
                              {item.summary}
                            </span>
                          </div>
                          <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[#0F2537]/40" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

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
          <div className="mb-3 sm:hidden">
            <label htmlFor="mobile-search" className="sr-only">
              Search
            </label>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#0F2537]/50" />
              <input
                id="mobile-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rights, cases, penalties..."
                className="w-full rounded-lg border border-[#0F2537]/15 bg-white py-2 pl-9 pr-3 text-sm"
              />
            </div>
            {query.trim().length > 0 && (
              <div className="mt-2 rounded-lg border border-[#0F2537]/10 bg-white">
                {results.length === 0 ? (
                  <p className="p-3 text-xs text-[#0F2537]/65">No matches found.</p>
                ) : (
                  <ul className="divide-y divide-[#0F2537]/10">
                    {results.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(item.route)}
                          className="w-full px-3 py-2.5 text-left"
                        >
                          <span className="block text-[11px] font-semibold text-[#1D6F63]">
                            {item.category}
                          </span>
                          <span className="block text-sm font-medium text-[#0F2537]">
                            {item.title}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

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
