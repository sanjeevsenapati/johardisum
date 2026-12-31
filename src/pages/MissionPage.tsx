import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const MISSION_STATEMENTS = [
  'Promote social and community development.',
  'Protect individual, community and constitutional rights.',
  'Support underprivileged and economically weaker sections.',
  'Promote education, awareness and youth empowerment.',
  'Encourage sports, physical fitness and sporting talent.',
  'Preserve local culture, traditions and heritage.',
  'Organise social welfare and NGO activities.',
  'Promote equality, unity, peace and brotherhood.',
  'Raise awareness against discrimination, exploitation and social injustice.',
  'Support people in accessing government welfare schemes and public services.',
  'Encourage environmental protection and sustainable development.',
  'Create opportunities for women, children and youth.',
];

export function MissionPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Our Mission"
        title="Guided by Unity, Dignity & Collective Progress"
        description="Every initiative of JOHARDISUM DEVELOPMENT OF ODISHA is rooted in twelve core mission commitments."
        breadcrumb="Our Mission"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="rounded-2xl bg-emerald-950 text-white p-8 sm:p-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
              Core Vision
            </span>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold">
              To build an empowered, educated, united and self-reliant society where every
              individual has equal opportunities, dignity, justice and access to development.
            </h2>
          </div>

          <div>
            <h2 className="font-display text-3xl font-bold text-emerald-950 mb-6">
              Our Twelve Mission Commitments
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {MISSION_STATEMENTS.map((item, idx) => (
                <div
                  key={item}
                  className="rounded-2xl border border-stone-200 bg-stone-50 p-6 flex items-start gap-3.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-900 text-xs font-bold text-amber-300">
                    {idx + 1}
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm sm:text-base font-medium text-stone-800 leading-relaxed">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-orange-200 bg-orange-50 p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orange-700">
                <CheckCircle2 className="h-4 w-4" />
                <span>Action Together</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-stone-900">
                Want to support our mission in Jajpur &amp; Odisha?
              </h3>
            </div>
            <Link
              to="/join"
              className="inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 transition-colors shrink-0"
            >
              <span>Join Our Community</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
