import { PageHeader } from '../components/PageHeader';
import { useStore } from '../context/StoreContext';
import {
  Users,
  Trophy,
  HeartHandshake,
  GraduationCap,
  Scale,
  AlertCircle,
  MapPin,
} from 'lucide-react';

const ACTIVITY_PILLARS = [
  {
    title: 'Community Development',
    icon: Users,
    points: [
      'Rural development initiatives',
      'Community meetings',
      'Public awareness',
      'Local development participation',
    ],
  },
  {
    title: 'Sports Development',
    icon: Trophy,
    points: [
      'Football competitions',
      'Cricket tournaments',
      'Volleyball and other sporting activities',
      'Annual sports events & youth sports engagement',
    ],
  },
  {
    title: 'Social Welfare',
    icon: HeartHandshake,
    points: [
      'Blood donation camps',
      'Health awareness',
      'Helping underprivileged families',
      'Emergency community assistance & environmental awareness',
    ],
  },
  {
    title: 'Education & Youth Empowerment',
    icon: GraduationCap,
    points: [
      'Educational awareness',
      'Student support initiatives',
      'Career guidance',
      'Skill development & youth leadership',
    ],
  },
];

export function ActivitiesPage() {
  const { activities } = useStore();

  return (
    <div>
      <PageHeader
        eyebrow="Our Activities"
        title="Grassroots Action Across Development, Sports, Welfare & Education"
        description="Explore our core activity categories and demonstration programme records."
        breadcrumb="Our Activities"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {ACTIVITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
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

          {/* Rights & Justice Prominent Section */}
          <div className="rounded-2xl bg-stone-900 text-white p-8 sm:p-10 space-y-5">
            <div className="flex items-center gap-3">
              <Scale className="h-7 w-7 text-amber-300" />
              <h2 className="font-display text-2xl sm:text-3xl font-bold">
                Rights &amp; Justice Commitment
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-stone-200">
              <ul className="space-y-2 list-disc pl-5">
                <li>Raising awareness about fundamental rights</li>
                <li>Promoting equality and dignity</li>
                <li>Standing against discrimination</li>
              </ul>
              <ul className="space-y-2 list-disc pl-5">
                <li>Supporting individuals facing social injustice</li>
                <li>Guiding people towards appropriate legal aid and government authorities</li>
                <li>Promoting peaceful, lawful and democratic approaches to resolving grievances</li>
              </ul>
            </div>
            <div className="rounded-xl bg-stone-800 border border-stone-700 p-4 flex items-start gap-3 text-xs text-amber-200">
              <AlertCircle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
              <p>
                <strong>Important Clarification:</strong> JOHARDISUM DEVELOPMENT OF ODISHA conducts
                community awareness, advocacy, and guidance activities only. We do not provide
                professional legal representation and do not claim legal authority or enforcement
                powers.
              </p>
            </div>
          </div>

          {/* Dynamic Activities List */}
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-emerald-950 mb-6">
              Published Activity Log
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activities.map((act) => (
                <div
                  key={act.id}
                  className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                        {act.category}
                      </span>
                      {act.isDemoContent && (
                        <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
                          Demo Sample
                        </span>
                      )}
                    </div>
                    <h3 className="font-display text-lg font-bold text-stone-900 mb-2">
                      {act.title}
                    </h3>
                    <p className="text-sm text-stone-600">{act.summary}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-100 text-xs text-stone-500 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-orange-600" />
                      {act.location}
                    </span>
                    <span>{act.dateLabel}</span>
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
