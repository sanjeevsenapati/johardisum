import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';
import { INNER_TEXT } from '../data/translationsInner';
import { Scale, ShieldAlert, Landmark, Users, AlertTriangle, ArrowRight } from 'lucide-react';

const ICONS = [Scale, ShieldAlert, Landmark, Users];

export function RightsJusticePage() {
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].rights;

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.desc}
        breadcrumb={c.breadcrumb}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-3xl font-bold text-emerald-950">{c.heading}</h2>
              <p className="text-stone-700 leading-relaxed">{c.intro}</p>
              <div className="rounded-xl bg-amber-50 border border-amber-300 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
                <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <strong>{c.scopeLabel}</strong> {c.scopeText}
                </div>
              </div>
            </div>
            <div className="lg:col-span-6">
              <img
                src="./images/community-meeting.jpg"
                alt={c.heading}
                className="w-full h-80 object-cover rounded-2xl shadow-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.pillars.map((item, idx) => {
              const Icon = ICONS[idx] ?? Scale;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-3"
                >
                  <div className="h-11 w-11 rounded-xl bg-stone-900 text-amber-300 flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-stone-900">{item.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 transition-colors"
            >
              <span>{c.cta}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
