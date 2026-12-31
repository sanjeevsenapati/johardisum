import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Users,
  Trophy,
  HeartHandshake,
  Scale,
  GraduationCap,
  Landmark,
  ShieldCheck,
  Calendar,
  MapPin,
  CheckCircle2,
  Send,
  Sparkles,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { AnnouncementSection } from '../components/AnnouncementSection';

const FOCUS_AREAS = [
  {
    title: 'Community Development',
    icon: Users,
    color: 'bg-emerald-900 text-white',
    items: [
      'Rural development',
      'Community participation',
      'Infrastructure & local development awareness',
      'Community empowerment',
    ],
  },
  {
    title: 'Sports & Youth Development',
    icon: Trophy,
    color: 'bg-orange-600 text-white',
    items: [
      'Sports tournaments',
      'Football, cricket and other sports',
      'Youth engagement',
      'Talent identification and encouragement',
    ],
  },
  {
    title: 'Social Welfare & NGO Activities',
    icon: HeartHandshake,
    color: 'bg-teal-700 text-white',
    items: [
      'Support for needy families',
      'Health and blood donation awareness',
      'Social awareness campaigns',
      'Community assistance',
    ],
  },
  {
    title: 'Rights & Justice',
    icon: Scale,
    color: 'bg-stone-800 text-amber-300',
    items: [
      'Protection of individual rights',
      'Human dignity and equality',
      'Awareness of constitutional & legal rights',
      'Support and guidance for people facing injustice',
    ],
  },
  {
    title: 'Education & Awareness',
    icon: GraduationCap,
    color: 'bg-amber-600 text-white',
    items: [
      'Educational support',
      'Awareness programmes',
      'Youth skill development',
      'Digital literacy',
    ],
  },
  {
    title: 'Culture & Heritage',
    icon: Landmark,
    color: 'bg-rose-800 text-white',
    items: [
      "Promotion of Odisha's cultural heritage",
      'Traditional events',
      'Community celebrations',
      'Preservation of local traditions',
    ],
  },
];

const COMMITMENT_VALUES = [
  'Equality',
  'Unity',
  'Integrity',
  'Transparency',
  'Social Responsibility',
  'Justice',
  'Respect',
  'Empowerment',
];

export function HomePage() {
  const { settings, members, activities, events, submitEnquiry } = useStore();
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
  });
  const [enquirySent, setEnquirySent] = useState<string | null>(null);

  const president = members.find((m) => m.designation === 'President');
  const vicePresident = members.find((m) => m.designation === 'Vice-President');
  const secretary = members.find((m) => m.designation === 'Secretary');
  const topLeaders = [president, vicePresident, secretary].filter(Boolean);

  const handleQuickContact = (e: React.FormEvent) => {
    e.preventDefault();
    const created = submitEnquiry(contactForm);
    setEnquirySent(created.id);
    setContactForm({ fullName: '', email: '', mobile: '', subject: '', message: '' });
  };

  return (
    <div>
      {/* A. Hero Section */}
      <section className="relative overflow-hidden bg-emerald-950 text-white">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 25%, #ea580c 0%, transparent 40%), radial-gradient(circle at 85% 75%, #c89b3c 0%, transparent 42%)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900/90 border border-emerald-700/80 px-3.5 py-1.5 text-xs font-semibold text-amber-300">
                <Sparkles className="h-3.5 w-3.5 text-orange-400" />
                <span>Gobarghati • Danagadi • Jajpur • Odisha</span>
              </div>
              <h1 className="font-display text-2xl sm:text-5xl lg:text-[52px] font-bold leading-tight tracking-tight text-white">
                {settings.heroHeading}
              </h1>
              <p className="text-sm sm:text-lg text-emerald-100/90 max-w-2xl leading-relaxed">
                {settings.heroSubheading}
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
                <Link
                  to="/mission"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-orange-600 px-6 py-3.5 sm:py-3 text-sm font-semibold text-white shadow-lg hover:bg-orange-700 transition-colors"
                >
                  <span>Explore Our Mission</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/join"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 border border-white/25 px-6 py-3.5 sm:py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <span>Become a Member</span>
                </Link>
              </div>
              <p className="text-xs text-emerald-200/80 pt-2 tracking-wide">
                SOCIAL DEVELOPMENT • SPORTS • EDUCATION • CULTURE • HUMAN RIGHTS • SOCIAL JUSTICE
              </p>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-emerald-900/60 border border-emerald-700/60 p-3 shadow-2xl animate-float-slow">
                <img
                  src="./images/hero-nature-community.jpg"
                  alt="Rural Odisha community members walking along a sunlit green path"
                  className="w-full h-64 sm:h-72 object-cover rounded-xl"
                />
                <div className="mt-3 rounded-xl bg-emerald-950/90 border border-emerald-800 px-4 py-3 text-xs text-emerald-100">
                  <p className="font-semibold text-amber-300">
                    “Our Strength is Unity. Our Purpose is Development. Our Commitment is to Society.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Public Notice / Announcement (from notice.md) */}
      <AnnouncementSection />

      {/* B. Introduction — Who We Are */}
      <section className="py-16 sm:py-20 bg-white border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Who We Are
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-emerald-950">
                Building an Empowered, Educated &amp; Self-Reliant Community
              </h2>
              <div className="space-y-4 text-stone-700 leading-relaxed">
                <p>{settings.aboutIntro}</p>
                <p>
                  Our organisation works towards strengthening communities, supporting individuals in
                  need, encouraging sports and cultural activities, promoting education and standing
                  for the rights, dignity and justice of every individual.
                </p>
                <p>
                  Through collective participation and responsible social initiatives, we aim to
                  contribute towards a progressive, inclusive and empowered Odisha.
                </p>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                >
                  <span>Read More</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-stone-50 border border-stone-200 p-6 sm:p-8 space-y-5">
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-7 w-7 text-emerald-800 shrink-0" />
                  <div>
                    <h3 className="font-display text-lg font-bold text-stone-900">
                      Core Vision
                    </h3>
                    <p className="text-xs text-stone-500">JOHARDISUM DEVELOPMENT OF ODISHA</p>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  To build an empowered, educated, united and self-reliant society where every
                  individual has equal opportunities, dignity, justice and access to development.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-stone-200 text-xs">
                  <div className="rounded-lg bg-white p-3 border border-stone-200">
                    <div className="font-bold text-emerald-900 text-lg">20</div>
                    <div className="text-stone-600">Executive Committee Members</div>
                  </div>
                  <div className="rounded-lg bg-white p-3 border border-stone-200">
                    <div className="font-bold text-orange-600 text-lg">6</div>
                    <div className="text-stone-600">Core Development Pillars</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Our Core Focus Areas */}
      <section className="py-16 sm:py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
              Our Core Focus Areas
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-emerald-950">
              Pillars of Community Transformation
            </h2>
            <p className="mt-3 text-stone-600">
              Six interconnected areas guiding our grassroots initiatives across Gobarghati,
              Danagadi, Jajpur, and Odisha.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area) => {
              const Icon = area.icon;
              return (
                <div
                  key={area.title}
                  className="rounded-2xl bg-white border border-stone-200 p-6 shadow-xs hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${area.color} mb-4`}>
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-xl font-bold text-stone-900 mb-3">
                    {area.title}
                  </h3>
                  <ul className="space-y-2 text-sm text-stone-600 flex-1">
                    {area.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. Our Commitment */}
      <section className="py-16 sm:py-20 bg-emerald-950 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            Our Values
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white max-w-3xl mx-auto">
            Our Commitment is to People, Progress and Justice.
          </h2>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {COMMITMENT_VALUES.map((val) => (
              <div
                key={val}
                className="rounded-xl bg-emerald-900/70 border border-emerald-700/70 px-4 py-5 text-sm sm:text-base font-semibold text-amber-100 hover:border-orange-400 transition-colors"
              >
                {val}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Recent Activities */}
      <section className="py-16 sm:py-20 bg-white border-b border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Recent Activities
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-emerald-950">
                Community Initiatives &amp; Programmes
              </h2>
              <p className="mt-2 text-sm text-stone-600">
                Sample demonstration entries are clearly labeled below until actual activity records
                are published.
              </p>
            </div>
            <Link
              to="/activities"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-orange-600 transition-colors shrink-0"
            >
              <span>View All Activities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.slice(0, 6).map((act) => (
              <article
                key={act.id}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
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
                  <p className="text-sm text-stone-600 leading-relaxed">{act.summary}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-stone-200 text-xs text-stone-500 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-orange-600" />
                    {act.location}
                  </span>
                  <span>{act.dateLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* F. Community Participation */}
      <section className="py-16 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold">
            Be a Part of the Change
          </h2>
          <p className="text-base sm:text-lg text-orange-50 max-w-2xl mx-auto leading-relaxed">
            Positive social transformation requires collective participation. Join hands with
            JOHARDISUM DEVELOPMENT OF ODISHA and contribute your time, skills and ideas towards
            building a stronger society.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 pt-2">
            <Link
              to="/join"
              className="rounded-full bg-emerald-950 px-6 py-3.5 sm:py-3 text-sm font-semibold text-white hover:bg-emerald-900 transition-colors shadow-md text-center"
            >
              Become a Member
            </Link>
            <Link
              to="/join"
              className="rounded-full bg-white px-6 py-3.5 sm:py-3 text-sm font-semibold text-orange-700 hover:bg-orange-50 transition-colors shadow-md text-center"
            >
              Volunteer With Us
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-white/60 px-6 py-3.5 sm:py-3 text-sm font-semibold text-white hover:bg-white/15 transition-colors text-center"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* G. Leadership Preview */}
      <section className="py-16 sm:py-20 bg-stone-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
              Leadership Preview
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-emerald-950">
              Our Executive Leadership
            </h2>
            <p className="mt-2 text-stone-600 text-sm">
              Dedicated individuals working together for community development.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {topLeaders.map((leader) =>
              leader ? (
                <div
                  key={leader.id}
                  className="rounded-2xl bg-white border border-stone-200 p-6 text-center shadow-xs"
                >
                  <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-emerald-900 text-amber-300 flex items-center justify-center font-display text-2xl font-bold overflow-hidden border-2 border-amber-400/70">
                    {leader.photoUrl ? (
                      <img
                        src={leader.photoUrl}
                        alt={leader.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      leader.name
                        .split(' ')
                        .map((n) => n[0])
                        .slice(0, 2)
                        .join('')
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-stone-900">{leader.name}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
                    {leader.designation}
                  </p>
                </div>
              ) : null
            )}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/members"
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
            >
              <span>View All 20 Executive Members</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* H. Latest News & Events */}
      <section className="py-16 sm:py-20 bg-white border-t border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Latest News &amp; Events
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-emerald-950">
                Announcements &amp; Upcoming Programmes
              </h2>
            </div>
            <Link
              to="/news-events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 hover:text-orange-600 transition-colors"
            >
              <span>All News &amp; Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.slice(0, 3).map((evt) => (
              <div
                key={evt.id}
                className="rounded-2xl border border-stone-200 bg-stone-50 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-800">
                      {evt.status}
                    </span>
                    {evt.isDemoContent && (
                      <span className="text-[11px] font-medium text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                        Demo Sample
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-stone-900 mb-2">
                    {evt.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{evt.description}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-stone-200 space-y-1 text-xs text-stone-500">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-emerald-700" />
                    <span>{evt.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-orange-600" />
                    <span>{evt.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* I. Contact Section */}
      <section className="py-16 sm:py-20 bg-stone-100 border-t border-stone-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600">
                Contact Us
              </span>
              <h2 className="font-display text-3xl font-bold text-emerald-950">
                Reach Our Office in Gobarghati
              </h2>
              <div className="rounded-2xl bg-white border border-stone-200 p-6 space-y-3 text-sm text-stone-700">
                <p className="font-bold text-emerald-950">{settings.organisationName}</p>
                <p>
                  Surya Market Complex, Gobarghati
                  <br />
                  At/PO: Gobarghati, Via: Danagadi
                  <br />
                  District: Jajpur, Odisha – 755026, India
                </p>
              </div>
              <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-xs">
                <iframe
                  title="Gobarghati, Danagadi, Jajpur, Odisha Map"
                  src="https://www.google.com/maps?q=Gobarghati,Danagadi,Jajpur,Odisha,755026&output=embed"
                  className="w-full h-56 border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-white border border-stone-200 p-6 sm:p-8 shadow-xs">
                <h3 className="font-display text-2xl font-bold text-stone-900 mb-2">
                  Send an Enquiry
                </h3>
                <p className="text-sm text-stone-600 mb-6">
                  Have a question, community proposal, or welfare request? Write to us directly.
                </p>

                {enquirySent && (
                  <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-900">
                    Thank you! Your enquiry has been recorded (Reference: <strong>{enquirySent}</strong>).
                  </div>
                )}

                <form onSubmit={handleQuickContact} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Full Name *"
                      value={contactForm.fullName}
                      onChange={(e) => setContactForm({ ...contactForm, fullName: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Email Address *"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="tel"
                      required
                      placeholder="Mobile Number *"
                      value={contactForm.mobile}
                      onChange={(e) => setContactForm({ ...contactForm, mobile: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Subject *"
                      value={contactForm.subject}
                      onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={4}
                    required
                    placeholder="Your Message *"
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    <span>Submit Enquiry</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
