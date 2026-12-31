import { PageHeader } from '../components/PageHeader';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { ACTIVITY_OR_BY_ID, CATEGORY_OR, INNER_TEXT } from '../data/translationsInner';
import {
  Users,
  Trophy,
  HeartHandshake,
  GraduationCap,
  Scale,
  AlertCircle,
  MapPin,
} from 'lucide-react';

const PILLAR_ICONS = [Users, Trophy, HeartHandshake, GraduationCap];

export function ActivitiesPage() {
  const { activities } = useStore();
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].activities;
  const demoLabel = TRANSLATIONS[lang].home.demoSample;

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.pillars.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[idx] ?? Users;
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 rounded-xl bg-emerald-900 text-amber-300 flex items-center justify-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-stone-900">
                      {pillar.title}
                    </h2>
                  </div>
                  <ul className="space-y-2 text-sm text-stone-700 list-disc pl-5">
                    {pillar.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <div className="rounded-2xl bg-stone-900 text-white p-8 sm:p-10 space-y-5">
            <div className="flex items-center gap-3">
              <Scale className="h-7 w-7 text-amber-300" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold">{c.rightsTitle}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-stone-200">
              <ul className="space-y-2 list-disc pl-5">
                {c.rightsLeft.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <ul className="space-y-2 list-disc pl-5">
                {c.rightsRight.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-stone-800 border border-stone-700 p-4 flex items-start gap-3 text-xs text-amber-200">
              <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong>{c.rightsDisclaimerLabel}</strong> {c.rightsDisclaimer}
              </p>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-emerald-950 mb-6">
              {c.logTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((act) => {
                const orAct = lang === 'or' ? ACTIVITY_OR_BY_ID[act.id] : undefined;
                const catLabel =
                  lang === 'or' ? CATEGORY_OR[act.category] ?? act.category : act.category;
                return (
                  <div
                    key={act.id}
                    className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                          {catLabel}
                        </span>
                        {act.isDemoContent && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
                            {demoLabel}
                          </span>
                        )}
                      </div>
                      <h3 className="font-display text-lg font-bold text-stone-900 mb-2">
                        {orAct?.title ?? act.title}
                      </h3>
                      <p className="text-sm text-stone-600">{orAct?.summary ?? act.summary}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-stone-100 text-xs text-stone-500 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-orange-600" />
                        {orAct?.location ?? act.location}
                      </span>
                      <span>{orAct?.dateLabel ?? act.dateLabel}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
