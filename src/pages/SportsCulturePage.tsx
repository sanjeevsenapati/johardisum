import { PageHeader } from '../components/PageHeader';
import { Trophy, Calendar, Users, Landmark, Award, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { EVENT_OR_BY_ID, INNER_TEXT, STATUS_OR } from '../data/translationsInner';

const SPORTS_IMAGES = [
  './images/sports-running-football.jpg',
  './images/hero-nature-community.jpg',
  './images/community-meeting.jpg',
  './images/sports-running-football.jpg',
];

export function SportsCulturePage() {
  const { events } = useStore();
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].sports;

  const sportsEvents = events.filter((e) => e.category.toLowerCase().includes('sport'));

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.desc}
        breadcrumb={c.breadcrumb}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
                <Trophy className="h-3.5 w-3.5" />
                <span>{c.badge}</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-emerald-950">{c.heading}</h2>
              <p className="text-stone-700 leading-relaxed">{c.intro}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {c.disciplines.map((d) => (
                  <div
                    key={d.name}
                    className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-1.5"
                  >
                    <h3 className="font-display font-bold text-stone-900 text-base">{d.name}</h3>
                    <p className="text-xs text-stone-600 leading-relaxed">{d.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <img
                src="./images/sports-running-football.jpg"
                alt={c.heading}
                className="w-full h-80 object-cover rounded-2xl shadow-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-6 w-6 text-orange-600" />
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {c.upcomingTitle}
                </h3>
              </div>
              {sportsEvents.length > 0 ? (
                <div className="space-y-3">
                  {sportsEvents.map((ev) => {
                    const orEv = lang === 'or' ? EVENT_OR_BY_ID[ev.id] : undefined;
                    const statusLabel =
                      lang === 'or' ? STATUS_OR[ev.status] ?? ev.status : ev.status;
                    return (
                      <div key={ev.id} className="rounded-xl bg-white border border-stone-200 p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-stone-900 text-sm">
                            {orEv?.title ?? ev.title}
                          </span>
                          <span className="text-[11px] font-semibold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">
                            {statusLabel}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-stone-600">
                          {orEv?.description ?? ev.description}
                        </p>
                        <p className="mt-2 text-xs text-stone-500">
                          {orEv?.date ?? ev.date} • {orEv?.location ?? ev.location}
                        </p>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-sm text-stone-600">{c.noEvents}</p>
              )}
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-6 w-6 text-amber-600" />
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  {c.winnersTitle}
                </h3>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">{c.winnersDesc}</p>
              <div className="rounded-xl bg-white border border-dashed border-stone-300 p-5 text-center text-xs text-stone-500">
                <Users className="h-6 w-6 mx-auto mb-2 text-emerald-700" />
                {c.winnersNote}
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-950 text-white p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Landmark className="h-4 w-4" />
                  <span>{c.cultureBadge}</span>
                </div>
                <h2 className="font-display text-3xl font-bold">{c.cultureHeading}</h2>
                <p className="text-emerald-100/90 leading-relaxed text-sm sm:text-base">
                  {c.cultureDesc}
                </p>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="./images/culture-odisha-heritage.jpg"
                  alt={c.cultureHeading}
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-5 w-5 text-orange-600" />
              <h2 className="font-display text-2xl font-bold text-emerald-950">
                {c.galleryTitle}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {c.sportsCards.map((sport, idx) => (
                <div
                  key={sport}
                  className="rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden"
                >
                  <img
                    src={SPORTS_IMAGES[idx] ?? './images/sports-running-football.jpg'}
                    alt={sport}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-display font-bold text-stone-900">{sport}</h3>
                    <p className="text-xs text-stone-500 mt-1">{c.cardNote}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
