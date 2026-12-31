import { PageHeader } from '../components/PageHeader';
import { Trophy, Calendar, Users, Landmark, Award, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const SPORTS_DISCIPLINES = [
  {
    name: 'Football Competitions',
    desc: 'Inter-village and block-level football tournaments fostering teamwork, stamina, and youth unity.',
  },
  {
    name: 'Cricket Tournaments',
    desc: 'Seasonal community cricket leagues engaging youth across Gobarghati, Danagadi, and Jajpur.',
  },
  {
    name: 'Volleyball & Athletics',
    desc: 'Volleyball matches, track events, and physical fitness initiatives for young athletes.',
  },
  {
    name: 'Annual Sports Events',
    desc: 'Organised annual sporting festivals celebrating local talent and fair play.',
  },
];

export function SportsCulturePage() {
  const { events } = useStore();
  const sportsEvents = events.filter((e) =>
    e.category.toLowerCase().includes('sport')
  );

  return (
    <div>
      <PageHeader
        eyebrow="Sports & Culture"
        title="Empowering Youth Through Sports & Preserving Odisha's Heritage"
        description="Strong sporting spirit meets proud cultural traditions in Gobarghati, Danagadi, and across Jajpur."
        breadcrumb="Sports & Culture"
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Sports Programmes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
                <Trophy className="h-3.5 w-3.5" />
                <span>Sports Development Programmes</span>
              </div>
              <h2 className="font-display text-3xl font-bold text-emerald-950">
                Building Character, Fitness &amp; Sporting Talent
              </h2>
              <p className="text-stone-700 leading-relaxed">
                As a Society cum Club, JOHARDISUM DEVELOPMENT OF ODISHA actively promotes rural
                sports and youth engagement—giving local players structured tournaments, team
                participation opportunities, and community encouragement.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {SPORTS_DISCIPLINES.map((d) => (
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
                alt="Young athletes running and playing football on a green rural ground"
                className="w-full h-80 object-cover rounded-2xl shadow-md"
              />
            </div>
          </div>

          {/* Tournament Announcements & Winners */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Calendar className="h-6 w-6 text-orange-600" />
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  Upcoming Sporting Events
                </h3>
              </div>
              {sportsEvents.length > 0 ? (
                <div className="space-y-3">
                  {sportsEvents.map((ev) => (
                    <div key={ev.id} className="rounded-xl bg-white border border-stone-200 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-stone-900 text-sm">{ev.title}</span>
                        <span className="text-[11px] font-semibold text-orange-700 bg-orange-100 px-2 py-0.5 rounded-full">
                          {ev.status}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-stone-600">{ev.description}</p>
                      <p className="mt-2 text-xs text-stone-500">
                        {ev.date} • {ev.location}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-stone-600">
                  Tournament schedules will be published here once finalised.
                </p>
              )}
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-7 space-y-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-6 w-6 text-amber-600" />
                <h3 className="font-display text-2xl font-bold text-stone-900">
                  Winners &amp; Achievements
                </h3>
              </div>
              <p className="text-sm text-stone-600 leading-relaxed">
                Verified tournament winners, team participation records, and youth sporting
                recognitions will be published here as events conclude. We never invent past
                trophies or unverified records.
              </p>
              <div className="rounded-xl bg-white border border-dashed border-stone-300 p-5 text-center text-xs text-stone-500">
                <Users className="h-6 w-6 mx-auto mb-2 text-emerald-700" />
                Team registration &amp; winner honours will be updated here after each tournament.
              </div>
            </div>
          </div>

          {/* Traditional Cultural Activities & Sports Gallery */}
          <div className="rounded-2xl bg-emerald-950 text-white p-8 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Landmark className="h-4 w-4" />
                  <span>Traditional Cultural Activities</span>
                </div>
                <h2 className="font-display text-3xl font-bold">
                  Celebrating Odisha’s Living Heritage
                </h2>
                <p className="text-emerald-100/90 leading-relaxed text-sm sm:text-base">
                  Alongside sports, we organise traditional cultural programmes, folk art showcases,
                  and community festivals that strengthen intergenerational bonds and honour local
                  customs in Jajpur and Odisha.
                </p>
              </div>
              <div className="lg:col-span-5">
                <img
                  src="./images/culture-odisha-heritage.jpg"
                  alt="Traditional Odisha evening cultural celebration and folk music"
                  className="w-full h-64 object-cover rounded-xl shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Sports Gallery Strip */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="h-5 w-5 text-orange-600" />
              <h2 className="font-display text-2xl font-bold text-emerald-950">
                Sports Visual Showcase (Placeholder Slots)
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                { sport: 'Football', img: './images/sports-running-football.jpg' },
                { sport: 'Cricket', img: './images/hero-nature-community.jpg' },
                { sport: 'Volleyball', img: './images/community-meeting.jpg' },
                { sport: 'Community Athletics', img: './images/sports-running-football.jpg' },
              ].map((item) => (
                <div
                  key={item.sport}
                  className="rounded-2xl border border-stone-200 bg-stone-50 overflow-hidden"
                >
                  <img
                    src={item.img}
                    alt={item.sport}
                    className="w-full h-40 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-display font-bold text-stone-900">{item.sport}</h3>
                    <p className="text-xs text-stone-500 mt-1">
                      Placeholder visual — official tournament photographs will be added here.
                    </p>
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
