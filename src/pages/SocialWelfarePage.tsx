import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { HeartHandshake, Droplets, Leaf, HandHelping, FileCheck2, ArrowRight } from 'lucide-react';

const WELFARE_PROGRAMS = [
  {
    title: 'Blood Donation Camps',
    icon: Droplets,
    desc: 'Organising voluntary blood donation drives and raising awareness to support patients and local hospitals in times of need.',
  },
  {
    title: 'Health & Hygiene Awareness',
    icon: HeartHandshake,
    desc: 'Community health camps, preventive care sessions, and maternal/child wellness awareness in Gobarghati and surrounding villages.',
  },
  {
    title: 'Support for Underprivileged Families',
    icon: HandHelping,
    desc: 'Extending community solidarity, essential relief, and emergency assistance to economically weaker and vulnerable households.',
  },
  {
    title: 'Government Welfare Scheme Guidance',
    icon: FileCheck2,
    desc: 'Helping citizens understand eligibility, documentation, and official channels for public welfare schemes and civic services.',
  },
  {
    title: 'Environmental Protection',
    icon: Leaf,
    desc: 'Tree plantation, clean neighbourhood drives, and sustainable rural development awareness.',
  },
];

export function SocialWelfarePage() {
  return (
    <div>
      <PageHeader
        eyebrow="Social Welfare"
        title="Compassionate Action & Public Welfare Support"
        description="Standing beside families in need through health awareness, community relief, environmental care, and welfare guidance."
        breadcrumb="Social Welfare"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-3xl font-bold text-emerald-950">
                NGO &amp; Community Welfare Initiatives
              </h2>
              <p className="text-stone-700 leading-relaxed">
                JOHARDISUM DEVELOPMENT OF ODISHA believes social welfare is a shared community
                responsibility. Our volunteers and executive members coordinate grassroots
                initiatives that bridge awareness gaps and support families with dignity.
              </p>
              <Link
                to="/join"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
              >
                <span>Volunteer for Social Welfare</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="lg:col-span-6">
              <img
                src="./images/social-welfare-nature.jpg"
                alt="Volunteers planting green saplings and supporting rural families"
                className="w-full h-80 object-cover rounded-2xl shadow-md"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WELFARE_PROGRAMS.map((prog) => {
              const Icon = prog.icon;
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
