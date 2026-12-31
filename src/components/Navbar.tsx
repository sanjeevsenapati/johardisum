import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  UserPlus,
  ChevronDown,
  Info,
  Target,
  Users,
  Layers,
  Trophy,
  HeartHandshake,
  Scale,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { OrgName } from './OrgName';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

interface DropdownItem {
  label: string;
  to: string;
  desc: string;
  icon: typeof Info;
}

const ABOUT_ITEMS: DropdownItem[] = [
  {
    label: 'About Us',
    to: '/about',
    desc: 'Our story, purpose, and organisation profile',
    icon: Info,
  },
  {
    label: 'Our Mission',
    to: '/mission',
    desc: 'Core vision and twelve mission commitments',
    icon: Target,
  },
  {
    label: 'Our Members',
    to: '/members',
    desc: 'Executive committee & leadership directory',
    icon: Users,
  },
];

const PROGRAM_ITEMS: DropdownItem[] = [
  {
    label: 'Our Activities',
    to: '/activities',
    desc: 'Community development, education & outreach',
    icon: Layers,
  },
  {
    label: 'Sports & Culture',
    to: '/sports-culture',
    desc: 'Football, cricket, youth sports & Odisha heritage',
    icon: Trophy,
  },
  {
    label: 'Social Welfare',
    to: '/social-welfare',
    desc: 'Health camps, blood donation & family support',
    icon: HeartHandshake,
  },
  {
    label: 'Rights & Justice',
    to: '/rights-justice',
    desc: 'Constitutional rights awareness & guidance',
    icon: Scale,
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'about' | 'programs' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const { lang, setLang } = useLanguage();
  const t = TRANSLATIONS[lang];

  const aboutItems: DropdownItem[] = [
    {
      label: t.nav.aboutUs,
      to: '/about',
      desc: lang === 'or' ? 'ଆମର ପରିଚୟ ଓ ସଂଗଠନ ବିବରଣୀ' : 'Our story, purpose, and organisation profile',
      icon: Info,
    },
    {
      label: t.nav.mission,
      to: '/mission',
      desc: lang === 'or' ? 'ମୂଳ ଦୃଷ୍ଟିଭଙ୍ଗୀ ଓ ୧୨ଟି ଲକ୍ଷ୍ୟ' : 'Core vision and twelve mission commitments',
      icon: Target,
    },
    {
      label: t.nav.members,
      to: '/members',
      desc: lang === 'or' ? 'କାର୍ଯ୍ୟକାରୀ କମିଟି ଓ ନେତୃତ୍ୱ ତାଲିକା' : 'Executive committee & leadership directory',
      icon: Users,
    },
  ];

  const programItems: DropdownItem[] = [
    {
      label: t.nav.activities,
      to: '/activities',
      desc: lang === 'or' ? 'ସାମାଜିକ ବିକାଶ, ଶିକ୍ଷା ଓ ସଚେତନତା' : 'Community development, education & outreach',
      icon: Layers,
    },
    {
      label: t.nav.sportsCulture,
      to: '/sports-culture',
      desc: lang === 'or' ? 'ଫୁଟବଲ୍, କ୍ରିକେଟ୍ ଓ ଓଡ଼ିଆ ସଂସ୍କୃତି' : 'Football, cricket, youth sports & Odisha heritage',
      icon: Trophy,
    },
    {
      label: t.nav.socialWelfare,
      to: '/social-welfare',
      desc: lang === 'or' ? 'ସ୍ୱାସ୍ଥ୍ୟ ଶିବିର, ରକ୍ତଦାନ ଓ ପରିବାର ସହାୟତା' : 'Health camps, blood donation & family support',
      icon: HeartHandshake,
    },
    {
      label: t.nav.rightsJustice,
      to: '/rights-justice',
      desc: lang === 'or' ? 'ସାମ୍ବିଧାନିକ ଅଧିକାର ସଚେତନତା ଓ ମାର୍ଗଦର୍ଶନ' : 'Constitutional rights awareness & guidance',
      icon: Scale,
    },
  ];

  const mobileGroups = [
    {
      heading: t.nav.groups.main,
      items: [{ label: t.nav.home, to: '/' }],
    },
    {
      heading: t.nav.groups.organisation,
      items: aboutItems.map(({ label, to }) => ({ label, to })),
    },
    {
      heading: t.nav.groups.programmes,
      items: programItems.map(({ label, to }) => ({ label, to })),
    },
    {
      heading: t.nav.groups.connect,
      items: [
        { label: t.nav.gallery, to: '/gallery' },
        { label: t.nav.newsEvents, to: '/news-events' },
        { label: t.nav.contact, to: '/contact' },
      ],
    },
  ];

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const isAboutActive = ABOUT_ITEMS.some((i) => i.to === pathname);
  const isProgramsActive = PROGRAM_ITEMS.some((i) => i.to === pathname);

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-stone-200 shadow-xs"
    >
      {/* Single-row primary navigation */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-3">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0 flex-1 lg:flex-initial">
            <BrandLogo size={38} className="shrink-0 sm:w-[42px] sm:h-[42px] transition-transform group-hover:scale-105" />
            <div className="min-w-0">
              <div className="font-display text-xs sm:text-base font-bold tracking-tight text-emerald-950 truncate">
                <OrgName variant="light" />
              </div>
              <div className="text-[10px] sm:text-[11px] font-medium text-stone-500 truncate">
                {t.orgShortLocation}
              </div>
            </div>
          </Link>

          {/* Desktop grouped menu */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`
              }
            >
              {t.nav.home}
            </NavLink>

            {/* About Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('about')}
              onMouseLeave={() => setOpenMenu((cur) => (cur === 'about' ? null : cur))}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'about'}
                onClick={() => setOpenMenu((cur) => (cur === 'about' ? null : 'about'))}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-colors ${
                  isAboutActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`}
              >
                <span>{t.nav.about}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'about' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'about' && (
                <div className="absolute left-0 top-full pt-1.5 w-72">
                  <div className="rounded-xl bg-white border border-stone-200 shadow-xl p-2 space-y-1">
                    {aboutItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className={({ isActive }) =>
                            `flex items-start gap-3 rounded-lg p-2.5 transition-colors ${
                              isActive
                                ? 'bg-emerald-50 text-emerald-950'
                                : 'hover:bg-stone-50 text-stone-700'
                            }`
                          }
                        >
                          <div className="mt-0.5 rounded-lg bg-emerald-100 p-1.5 text-emerald-900 shrink-0">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-stone-900">{item.label}</div>
                            <div className="text-xs text-stone-500">{item.desc}</div>
                          </div>
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Programs Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('programs')}
              onMouseLeave={() => setOpenMenu((cur) => (cur === 'programs' ? null : cur))}
            >
              <button
                type="button"
                aria-expanded={openMenu === 'programs'}
                onClick={() => setOpenMenu((cur) => (cur === 'programs' ? null : 'programs'))}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-colors ${
                  isProgramsActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`}
              >
                <span>{t.nav.programmes}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'programs' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openMenu === 'programs' && (
                <div className="absolute left-0 top-full pt-1.5 w-80">
                  <div className="rounded-xl bg-white border border-stone-200 shadow-xl p-2 space-y-1">
                    {programItems.map((item) => {
                      const Icon = item.icon;
                      return (
                        <NavLink
                          key={item.to}
                          to={item.to}
                          className={({ isActive }) =>
                            `flex items-start gap-3 rounded-lg p-2.5 transition-colors ${
                              isActive
                                ? 'bg-emerald-50 text-emerald-950'
                                : 'hover:bg-stone-50 text-stone-700'
                            }`
                          }
                        >
                          <div className="mt-0.5 rounded-lg bg-orange-100 p-1.5 text-orange-700 shrink-0">
                            <Icon className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-stone-900">{item.label}</div>
                            <div className="text-xs text-stone-500">{item.desc}</div>
                          </div>
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-colors ${
                  isActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`
              }
            >
              {t.nav.gallery}
            </NavLink>

            <NavLink
              to="/news-events"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`
              }
            >
              {t.nav.newsEvents}
            </NavLink>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-emerald-900 text-white'
                    : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                }`
              }
            >
              {t.nav.contact}
            </NavLink>
          </nav>

          {/* Language Switch, CTA & Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-full border border-stone-300 bg-stone-100 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === 'en' ? 'bg-emerald-900 text-white' : 'text-stone-700 hover:text-stone-900'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('or')}
                className={`rounded-full px-2.5 py-1 font-odia transition-colors ${
                  lang === 'or' ? 'bg-emerald-900 text-white' : 'text-stone-700 hover:text-stone-900'
                }`}
              >
                ଓଡ଼ିଆ
              </button>
            </div>

            <Link
              to="/join"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-orange-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-orange-700 transition-colors whitespace-nowrap"
            >
              <UserPlus className="h-4 w-4" />
              <span>{t.nav.join}</span>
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
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="px-4 py-4 space-y-5">
            {mobileGroups.map((group) => (
              <div key={group.heading} className="space-y-1">
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-stone-400">
                  {group.heading}
                </p>
                {group.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-xl px-3.5 py-3 text-sm font-semibold transition-colors ${
                        isActive
                          ? 'bg-emerald-900 text-white'
                          : 'text-stone-700 hover:bg-emerald-50 hover:text-emerald-900'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
            ))}

            <div className="pt-3 border-t border-stone-100">
              <Link
                to="/join"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 transition-colors"
              >
                <UserPlus className="h-4 w-4" />
                <span>{t.nav.join}</span>
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
