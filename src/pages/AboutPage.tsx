import { PageHeader } from '../components/PageHeader';
import { OrgName } from '../components/OrgName';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { INNER_TEXT } from '../data/translationsInner';
import { CheckCircle2, Compass, Target, Users, Shield } from 'lucide-react';

export function AboutPage() {
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].about;
  const p1 = TRANSLATIONS[lang].home.whoWeAreP1;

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
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-stone-700 leading-relaxed">
              <h2 className="font-display text-3xl font-bold text-emerald-950">
                {c.whoWeAre}
              </h2>
              <p>{p1}</p>
              <p>{c.p2}</p>
              <p>{c.p3}</p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-stone-200 bg-stone-50 p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-stone-900">
                {c.profileTitle}
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="border-b border-stone-200 pb-2">
                  <dt className="text-xs font-semibold uppercase text-stone-500">
                    {c.officialName}
                  </dt>
                  <dd className="font-semibold text-stone-900">
                    <OrgName variant="light" />
                  </dd>
                </div>
                <div className="border-b border-stone-200 pb-2">
                  <dt className="text-xs font-semibold uppercase text-stone-500">
                    {c.typeLabel}
                  </dt>
                  <dd className="text-stone-800">{c.typeValue}</dd>
                </div>
                <div className="border-b border-stone-200 pb-2">
                  <dt className="text-xs font-semibold uppercase text-stone-500">
                    {c.estLabel}
                  </dt>
                  <dd className="text-amber-800 font-medium">{c.estValue}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-stone-500">
                    {c.regLabel}
                  </dt>
                  <dd className="text-amber-800 font-medium">{c.regValue}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-emerald-950 text-white p-8 space-y-3">
              <Compass className="h-8 w-8 text-amber-300" />
              <h3 className="font-display text-2xl font-bold">{c.visionTitle}</h3>
              <p className="text-emerald-100 leading-relaxed">{c.visionText}</p>
            </div>

            <div className="rounded-2xl bg-orange-600 text-white p-8 space-y-3">
              <Target className="h-8 w-8 text-amber-200" />
              <h3 className="font-display text-2xl font-bold">{c.approachTitle}</h3>
              <p className="text-orange-50 leading-relaxed">{c.approachText}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Users className="h-6 w-6 text-emerald-800" />
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {c.objectivesTitle}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-stone-700">
                {c.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 mt-0.5 shrink-0" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Shield className="h-6 w-6 text-orange-600" />
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {c.goalsTitle}
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-stone-700">
                {c.goals.map((goal) => (
                  <li key={goal} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-orange-600 mt-0.5 shrink-0" />
                    <span>{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
