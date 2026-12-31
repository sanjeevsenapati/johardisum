import { PageHeader } from '../components/PageHeader';
import { OrgName } from '../components/OrgName';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Compass, Target, Users, Shield } from 'lucide-react';

export function AboutPage() {
  const { settings } = useStore();

  return (
    <div>
      <PageHeader
        eyebrow="About Us"
        title="Our Purpose Goes Beyond an Organisation – We Stand for Community."
        description="Learn about JOHARDISUM DEVELOPMENT OF ODISHA, our roots in Gobarghati, Jajpur, and our long-term commitment to community empowerment."
        breadcrumb="About Us"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5 text-stone-700 leading-relaxed">
              <h2 className="font-display text-3xl font-bold text-emerald-950">
                Who We Are
              </h2>
              <p>{settings.aboutIntro}</p>
              <p>
                Based at Surya Market Complex, Gobarghati (Via Danagadi, District Jajpur, Odisha –
                755026), our Society cum Club serves as a united platform for social development,
                youth sports, cultural preservation, educational awareness, public welfare, and
                constitutional rights awareness.
              </p>
              <p>
                We operate with transparency, democratic participation, and mutual respect—bringing
                together citizens, youth, advisors, and community leaders to address local needs
                collectively.
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-stone-200 bg-stone-50 p-6 space-y-4">
              <h3 className="font-display text-xl font-bold text-stone-900">
                Organisation Profile
              </h3>
              <dl className="space-y-3 text-sm">
                <div className="border-b border-stone-200 pb-2">
                  <dt className="text-xs font-semibold uppercase text-stone-500">Official Name</dt>
                  <dd className="font-semibold text-stone-900">
                    <OrgName variant="light" />
                  </dd>
                </div>
                <div className="border-b border-stone-200 pb-2">
                  <dt className="text-xs font-semibold uppercase text-stone-500">Type</dt>
                  <dd className="text-stone-800">Society cum Club / Community Development Organisation</dd>
                </div>
                <div className="border-b border-stone-200 pb-2">
                  <dt className="text-xs font-semibold uppercase text-stone-500">
                    Establishment Date (Editable)
                  </dt>
                  <dd className="text-amber-800 font-medium">{settings.establishmentDate}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase text-stone-500">
                    Registration Number (Editable)
                  </dt>
                  <dd className="text-amber-800 font-medium">{settings.registrationNumber}</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-emerald-950 text-white p-8 space-y-3">
              <Compass className="h-8 w-8 text-amber-300" />
              <h3 className="font-display text-2xl font-bold">Our Vision</h3>
              <p className="text-emerald-100 leading-relaxed">
                To build an empowered, educated, united and self-reliant society where every
                individual has equal opportunities, dignity, justice and access to development.
              </p>
            </div>

            <div className="rounded-2xl bg-orange-600 text-white p-8 space-y-3">
              <Target className="h-8 w-8 text-amber-200" />
              <h3 className="font-display text-2xl font-bold">Community Approach</h3>
              <p className="text-orange-50 leading-relaxed">
                We believe lasting development comes from grassroots participation—listening to
                villagers, engaging youth through sports and education, and guiding families toward
                lawful rights and public welfare programmes.
              </p>
            </div>
          </div>

          {/* Objectives & Long-term Goals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Users className="h-6 w-6 text-emerald-800" />
                <h3 className="font-display text-2xl font-bold text-stone-900">Key Objectives</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-stone-700">
                {[
                  'Strengthen grassroots unity and community participation across Jajpur.',
                  'Identify and nurture sporting talent among rural youth.',
                  'Support underprivileged families through welfare and health awareness drives.',
                  'Promote education, career guidance, and digital literacy.',
                  'Preserve Odisha’s local cultural heritage and traditions.',
                ].map((obj) => (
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
                <h3 className="font-display text-2xl font-bold text-stone-900">Long-Term Goals</h3>
              </div>
              <ul className="space-y-2.5 text-sm text-stone-700">
                {[
                  'Establish sustainable annual sports and cultural festivals in Danagadi block.',
                  'Build an informed community aware of constitutional rights and public welfare.',
                  'Create active volunteer networks for emergency community assistance.',
                  'Foster environmental stewardship and clean, sustainable local neighbourhoods.',
                  'Ensure women, children, and youth have safe, inclusive platforms to grow.',
                ].map((goal) => (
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
