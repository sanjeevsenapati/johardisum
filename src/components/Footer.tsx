import { Link } from 'react-router-dom';
import { MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { OrgName } from './OrgName';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';

function FacebookIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7.7v3h2.6v8h3.2z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.2 3.2-5.2 3.2z" />
    </svg>
  );
}

export function Footer() {
  const { settings } = useStore();
  const { lang } = useLanguage();
  const t = TRANSLATIONS[lang];
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: t.nav.aboutUs, to: '/about' },
    { label: t.nav.activities, to: '/activities' },
    { label: t.nav.sportsCulture, to: '/sports-culture' },
    { label: t.nav.members, to: '/members' },
    { label: t.nav.gallery, to: '/gallery' },
    { label: t.nav.contact, to: '/contact' },
  ];

  return (
    <footer className="bg-stone-900 text-stone-300 border-t border-stone-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <BrandLogo size={44} />
              <div>
                <h2 className="font-display text-lg font-bold text-white">
                  <OrgName variant="dark" />
                </h2>
                <p className="text-xs text-amber-400 font-medium">
                  {t.orgShortLocation}
                </p>
              </div>
            </div>
            <p className="text-sm text-stone-300 max-w-md leading-relaxed italic">
              “{t.tagline}”
            </p>
            <p className="text-xs text-stone-400 max-w-md leading-relaxed">
              SOCIAL DEVELOPMENT | SPORTS | EDUCATION | CULTURE | HUMAN RIGHTS | SOCIAL JUSTICE |
              COMMUNITY EMPOWERMENT
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {settings.facebookUrl ? (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Facebook"
                  className="rounded-full bg-stone-800 p-2.5 text-stone-300 hover:bg-emerald-800 hover:text-white transition-colors"
                >
                  <FacebookIcon />
                </a>
              ) : (
                <span
                  title="Facebook URL not yet configured"
                  className="rounded-full bg-stone-800/60 p-2.5 text-stone-500 cursor-not-allowed"
                >
                  <FacebookIcon />
                </span>
              )}

              {settings.instagramUrl ? (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="rounded-full bg-stone-800 p-2.5 text-stone-300 hover:bg-orange-600 hover:text-white transition-colors"
                >
                  <InstagramIcon />
                </a>
              ) : (
                <span
                  title="Instagram URL not yet configured"
                  className="rounded-full bg-stone-800/60 p-2.5 text-stone-500 cursor-not-allowed"
                >
                  <InstagramIcon />
                </span>
              )}

              {settings.youtubeUrl ? (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="YouTube"
                  className="rounded-full bg-stone-800 p-2.5 text-stone-300 hover:bg-red-600 hover:text-white transition-colors"
                >
                  <YoutubeIcon />
                </a>
              ) : (
                <span
                  title="YouTube URL not yet configured"
                  className="rounded-full bg-stone-800/60 p-2.5 text-stone-500 cursor-not-allowed"
                >
                  <YoutubeIcon />
                </span>
              )}

              {settings.whatsappNumber ? (
                <a
                  href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="WhatsApp"
                  className="rounded-full bg-stone-800 p-2.5 text-stone-300 hover:bg-emerald-600 hover:text-white transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              ) : (
                <span
                  title="WhatsApp number not yet configured"
                  className="rounded-full bg-stone-800/60 p-2.5 text-stone-500 cursor-not-allowed"
                >
                  <MessageCircle className="h-4 w-4" />
                </span>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t.footer.quickLinks}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-stone-300 hover:text-amber-300 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/join"
                  className="text-orange-400 font-medium hover:text-orange-300 transition-colors"
                >
                  {t.hero.becomeMember}
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Address */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              {t.footer.officialAddress}
            </h3>
            <div className="space-y-3 text-sm text-stone-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-orange-400 mt-1 shrink-0" />
                <address className="not-italic leading-relaxed">
                  Surya Market Complex, Gobarghati,
                  <br />
                  Danagadi, Jajpur,
                  <br />
                  Odisha – 755026, India
                </address>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-stone-400">
                <Mail className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{settings.email || t.footer.emailPending}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs text-stone-400">
                <Phone className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{settings.phone || t.footer.phonePending}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>
            © {currentYear} <OrgName variant="dark" />. {t.footer.rightsReserved}
          </p>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              {t.footer.privacyPolicy}
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
