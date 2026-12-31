import { useState } from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AnnouncementSection } from '../components/AnnouncementSection';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS } from '../data/translations';
import { CATEGORY_OR, EVENT_OR_BY_ID, INNER_TEXT, STATUS_OR } from '../data/translationsInner';
import { EventStatus } from '../types';

const STATUS_FILTERS: ('All' | EventStatus)[] = [
  'All',
  'Upcoming',
  'Announcement',
  'Ongoing',
  'Completed',
];

export function NewsEventsPage() {
  const { events } = useStore();
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].news;
  const demoLabel = TRANSLATIONS[lang].home.demoSample;
  const [statusFilter, setStatusFilter] = useState<'All' | EventStatus>('All');

  const statusLabel = (st: string) => (lang === 'or' ? STATUS_OR[st] ?? st : st);
  const catLabel = (cat: string) => (lang === 'or' ? CATEGORY_OR[cat] ?? cat : cat);

  const filtered = events.filter(
    (e) => statusFilter === 'All' || e.status === statusFilter
  );

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.desc}
        breadcrumb={c.breadcrumb}
      />

      <AnnouncementSection />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap sm:overflow-visible">
            {STATUS_FILTERS.map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  statusFilter === st
                    ? 'bg-emerald-900 text-white'
                    : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                }`}
              >
                {statusLabel(st)}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500">
              {c.noEvents}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((evt) => {
                const orEvt = lang === 'or' ? EVENT_OR_BY_ID[evt.id] : undefined;
                return (
                  <article
                    key={evt.id}
                    className="rounded-2xl border border-stone-200 bg-stone-50 p-6 flex flex-col justify-between shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
                          {statusLabel(evt.status)}
                        </span>
                        {evt.isDemoContent && (
                          <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
                            {demoLabel}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-800 mb-1">
                        {catLabel(evt.category)}
                      </p>
                      <h2 className="font-display text-xl font-bold text-stone-900 mb-2">
                        {orEvt?.title ?? evt.title}
                      </h2>
                      <p className="text-sm text-stone-600 leading-relaxed">
                        {orEvt?.description ?? evt.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-stone-200 space-y-2 text-xs text-stone-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-emerald-700 shrink-0" />
                        <span>{orEvt?.date ?? evt.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-orange-600 shrink-0" />
                        <span>{orEvt?.location ?? evt.location}</span>
                      </div>
                      {evt.registrationLink && (
                        <a
                          href={evt.registrationLink}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-flex items-center gap-1.5 font-semibold text-emerald-900 hover:text-orange-600"
                        >
                          <span>{c.registerLink}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
