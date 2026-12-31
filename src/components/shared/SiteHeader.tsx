import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/demo', label: 'Demo' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E5DFD3]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 font-serif text-2xl font-semibold tracking-tight text-[#231F1A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A783F] rounded-sm"
        >
          <img
            src="/weddingly-logo.png"
            alt=""
            className="w-8 h-8 rounded-sm object-cover shrink-0"
          />
          <span>Weddingly</span>
        </Link>

        <nav className="hidden md:flex items-center gap-7 text-sm text-[#574F45]" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const active =
              item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`whitespace-nowrap shrink-0 py-1 border-b transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A783F] rounded-sm ${
                  active
                    ? 'text-[#231F1A] border-[#9A783F]'
                    : 'border-transparent hover:text-[#231F1A] hover:border-[#C9B28B]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/demo"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-medium tracking-wide bg-[#231F1A] text-[#FAF8F4] hover:bg-[#3A332A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A783F] focus-visible:ring-offset-2"
          >
            View Live Demo
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#231F1A] hover:bg-[#EFEAE0] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A783F]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#E5DFD3] bg-[#FAF8F4] px-5 py-4 flex flex-col gap-1 animate-gentle-fade"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.to === '/' ? location.pathname === '/' : location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={`py-3 px-2 text-base border-b border-[#EFEAE0] last:border-b-0 ${
                  active ? 'text-[#231F1A] font-medium' : 'text-[#574F45]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/demo"
            onClick={() => setMobileOpen(false)}
            className="mt-3 py-3 px-4 text-center text-sm font-medium bg-[#231F1A] text-[#FAF8F4]"
          >
            View Live Demo
          </Link>
        </nav>
      )}
    </header>
  );
}
