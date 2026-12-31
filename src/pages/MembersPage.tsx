import { useMemo, useState } from 'react';
import { Search, Filter, Award, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { OrgName } from '../components/OrgName';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { DESIGNATION_OR, INNER_TEXT, MEMBER_NAME_OR } from '../data/translationsInner';
import { Member } from '../types';

const DESIGNATIONS = [
  'All',
  'President',
  'Vice-President',
  'Secretary',
  'Assistant Secretary',
  'Treasurer',
  'Assistant Treasurer',
  'Co-ordinator',
  'Joint Co-ordinator',
  'Advisor',
  'Member',
];

function AvatarInitials({ member, large = false }: { member: Member; large?: boolean }) {
  const initials = member.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div
      className={`mx-auto rounded-full bg-emerald-900 text-amber-300 flex items-center justify-center font-display font-bold overflow-hidden border-2 border-amber-400/70 ${
        large ? 'h-24 w-24 text-2xl' : 'h-16 w-16 text-lg'
      }`}
    >
      {member.photoUrl ? (
        <img src={member.photoUrl} alt={member.name} className="h-full w-full object-cover" />
      ) : (
        initials
      )}
    </div>
  );
}

export function MembersPage() {
  const { members } = useStore();
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].members;
  const [search, setSearch] = useState('');
  const [designationFilter, setDesignationFilter] = useState('All');

  const formatDesignation = (d: string) =>
    lang === 'or' ? DESIGNATION_OR[d] ?? d : d === 'All' ? 'All Designations' : d;

  const formatName = (name: string) =>
    lang === 'or' ? MEMBER_NAME_OR[name] ?? name : name;

  const sortedMembers = useMemo(
    () => [...members].sort((a, b) => a.order - b.order),
    [members]
  );

  const president = sortedMembers.find((m) => m.designation === 'President');
  const vicePresident = sortedMembers.find((m) => m.designation === 'Vice-President');
  const secretary = sortedMembers.find((m) => m.designation === 'Secretary');

  const filteredMembers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return sortedMembers.filter((m) => {
      const orName = MEMBER_NAME_OR[m.name] ?? '';
      const matchesSearch =
        m.name.toLowerCase().includes(q) || orName.toLowerCase().includes(q);
      const matchesDesignation =
        designationFilter === 'All' || m.designation === designationFilter;
      return matchesSearch && matchesDesignation;
    });
  }, [sortedMembers, search, designationFilter]);

  const showSpotlight = search.trim() === '' && designationFilter === 'All';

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
          {showSpotlight && (
            <div className="space-y-8">
              {president && (
                <div className="max-w-md mx-auto rounded-2xl bg-emerald-950 text-white p-8 text-center shadow-lg border border-amber-400/40">
                  <AvatarInitials member={president} large />
                  <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-300">
                    <Award className="h-3.5 w-3.5" />
                    <span>{formatDesignation(president.designation)}</span>
                  </div>
                  <h2 className="mt-3 font-display text-2xl font-bold">
                    {formatName(president.name)}
                  </h2>
                  <p className="mt-1 text-xs text-emerald-200">
                    <OrgName variant="dark" />
                  </p>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                {[vicePresident, secretary].map((leader) =>
                  leader ? (
                    <div
                      key={leader.id}
                      className="rounded-2xl border border-stone-200 bg-stone-50 p-6 text-center shadow-xs"
                    >
                      <AvatarInitials member={leader} />
                      <h3 className="mt-4 font-display text-xl font-bold text-stone-900">
                        {formatName(leader.name)}
                      </h3>
                      <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
                        {formatDesignation(leader.designation)}
                      </p>
                    </div>
                  ) : null
                )}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-stone-200 bg-stone-50 p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div className="relative flex-1">
              <Search className="h-4 w-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={c.searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-lg border border-stone-300 bg-white pl-10 pr-4 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-stone-500 shrink-0" />
              <select
                aria-label="Filter by designation"
                value={designationFilter}
                onChange={(e) => setDesignationFilter(e.target.value)}
                className="rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
              >
                {DESIGNATIONS.map((d) => (
                  <option key={d} value={d}>
                    {formatDesignation(d)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-emerald-800" />
                <h2 className="font-display text-2xl font-bold text-emerald-950">
                  {c.directoryTitle} ({filteredMembers.length})
                </h2>
              </div>
            </div>

            {filteredMembers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-stone-300 p-10 text-center text-sm text-stone-500">
                {c.noMatch}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredMembers.map((member) => (
                  <div
                    key={member.id}
                    className="rounded-2xl border border-stone-200 bg-white p-5 text-center shadow-xs hover:border-emerald-300 transition-colors"
                  >
                    <div className="text-[11px] font-semibold text-stone-400 mb-2">
                      #{member.order}
                    </div>
                    <AvatarInitials member={member} />
                    <h3 className="mt-3 font-display text-lg font-bold text-stone-900">
                      {formatName(member.name)}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-orange-600">
                      {formatDesignation(member.designation)}
                    </p>
                    {member.membershipId && (
                      <p className="mt-1 text-[11px] text-stone-500">ID: {member.membershipId}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
