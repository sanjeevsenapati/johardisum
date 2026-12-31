import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';
import { INNER_TEXT } from '../data/translationsInner';
import { HeartHandshake, Droplets, Leaf, HandHelping, FileCheck2, ArrowRight } from 'lucide-react';

const ICONS = [Droplets, HeartHandshake, HandHelping, FileCheck2, Leaf];

export function SocialWelfarePage() {
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].welfare;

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
              <Link
                to="/join"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
              >
                <span>{c.cta}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <img
                src="./images/social-welfare-nature.jpg"
                alt={c.heading}
                className="w-full h-80 object-cover rounded-2xl shadow-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {c.programs.map((prog, idx) => {
              const Icon = ICONS[idx] ?? HeartHandshake;
              return (
                <div
                  key={prog.title}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-6 space-y-3"
                >
                  <div className="h-11 w-11 rounded-xl bg-teal-800 text-white flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-stone-900">{prog.title}</h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{prog.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
