import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, MapPin, ShieldCheck, UserPlus } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useStore } from '../context/StoreContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Mission', to: '/mission' },
  { label: 'Our Activities', to: '/activities' },
  { label: 'Sports & Culture', to: '/sports-culture' },
  { label: 'Social Welfare', to: '/social-welfare' },
  { label: 'Rights & Justice', to: '/rights-justice' },
  { label: 'Our Members', to: '/members' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'News & Events', to: '/news-events' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { settings } = useStore();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200 shadow-xs">
      {/* Top utility bar */}
      <div className="bg-emerald-950 text-emerald-100 text-xs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-orange-400 shrink-0" />
            <span>Surya Market Complex, Gobarghati, Danagadi, Jajpur, Odisha – 755026</span>
          </div>
          <div className="flex items-center gap-4">
            <Link
              to="/admin"
              className="inline-flex items-center gap-1 text-amber-300 hover:text-white transition-colors font-medium"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Admin CMS</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main brand + CTA row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between py-3 gap-4">
          <Link
            to="/"
            className="flex items-center gap-3 group min-w-0"
            onClick={() => setMobileOpen(false)}
          >
            <BrandLogo size={46} className="shrink-0 transition-transform group-hover:scale-105" />
            <div className="min-w-0">
              <div className="font-display text-sm sm:text-base lg:text-lg font-bold tracking-tight text-emerald-950 truncate">
                {settings.organisationName}
              </div>
              <div className="text-[11px] sm:text-xs font-medium text-stone-600 truncate">
                Society cum Club • Gobarghati, Jajpur, Odisha
              </div>
            </div>
          </Link>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/join"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-orange-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-orange-700 transition-colors"
            >
              <UserPlus className="h-4 w-4" />
              <span>Join Our Community</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-stone-700 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-emerald-700"
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Desktop 11-link navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center justify-between border-t border-stone-100 py-2 gap-1 flex-wrap"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-2.5 py-1.5 rounded-md text-xs xl:text-[13px] font-medium transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white">
          <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-900 text-white'
                      : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="pt-3 border-t border-stone-100">
              <Link
                to="/join"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 transition-colors"
              >
                <UserPlus className="h-4 w-4" />
                <span>Join Our Community</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
