import React, { useState } from 'react';
import { CheckCircle2, Search, UserPlus, Clock, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { INNER_TEXT, STATUS_OR } from '../data/translationsInner';
import { MembershipApplication } from '../types';

export function JoinPage() {
  const { applications, submitApplication } = useStore();
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].join;
  const [activeTab, setActiveTab] = useState<'apply' | 'status'>('apply');
  const [lookupId, setLookupId] = useState('');
  const [submittedApp, setSubmittedApp] = useState<MembershipApplication | null>(null);

  const [form, setForm] = useState({
    fullName: '',
    guardianName: '',
    dateOfBirth: '',
    gender: '',
    mobile: '',
    email: '',
    address: '',
    village: '',
    district: 'Jajpur',
    state: 'Odisha',
    occupation: '',
    interests: [] as string[],
    reason: '',
    consentGiven: false,
  });

  const toggleInterest = (interest: string) => {
    setForm((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consentGiven || form.interests.length === 0) return;
    const created = submitApplication(form);
    setSubmittedApp(created);
    setForm({
      fullName: '',
      guardianName: '',
      dateOfBirth: '',
      gender: '',
      mobile: '',
      email: '',
      address: '',
      village: '',
      district: 'Jajpur',
      state: 'Odisha',
      occupation: '',
      interests: [],
      reason: '',
      consentGiven: false,
    });
  };

  const foundApplication = applications.find(
    (a) => a.id.toLowerCase() === lookupId.trim().toLowerCase()
  );

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.desc}
        breadcrumb={c.breadcrumb}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 border-b border-stone-200 pb-4">
            <button
              type="button"
              onClick={() => setActiveTab('apply')}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 sm:py-2.5 text-sm font-semibold transition-colors ${
                activeTab === 'apply'
                  ? 'bg-emerald-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <UserPlus className="h-4 w-4" />
              <span>{c.tabApply}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('status')}
              className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 sm:py-2.5 text-sm font-semibold transition-colors ${
                activeTab === 'status'
                  ? 'bg-emerald-900 text-white'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              <Search className="h-4 w-4" />
              <span>{c.tabStatus}</span>
            </button>
          </div>

          {activeTab === 'apply' ? (
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
              {submittedApp ? (
                <div className="space-y-4 rounded-xl bg-emerald-50 border border-emerald-200 p-6 text-emerald-950">
                  <div className="flex items-center gap-2 text-emerald-800 font-bold text-lg">
                    <CheckCircle2 className="h-6 w-6" />
                    <span>{c.submittedTitle}</span>
                  </div>
                  <p className="text-sm leading-relaxed">
                    <strong>{submittedApp.fullName}</strong> — {c.submittedDesc}
                  </p>
                  <div className="rounded-lg bg-white border border-emerald-200 p-4 text-sm">
                    {c.refLabel}{' '}
                    <strong className="font-mono text-emerald-900">{submittedApp.id}</strong>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedApp(null)}
                    className="rounded-lg bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
                  >
                    {c.submitAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.fullName}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.guardian}
                      </label>
                      <input
                        type="text"
                        value={form.guardianName}
                        onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.dob}
                      </label>
                      <input
                        type="date"
                        required
                        value={form.dateOfBirth}
                        onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.gender}
                      </label>
                      <select
                        value={form.gender}
                        onChange={(e) => setForm({ ...form, gender: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      >
                        <option value="">{c.fields.genderNone}</option>
                        <option value="Male">{c.fields.male}</option>
                        <option value="Female">{c.fields.female}</option>
                        <option value="Other">{c.fields.other}</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.occupation}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.occupation}
                        onChange={(e) => setForm({ ...form, occupation: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.mobile}
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.email}
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      {c.fields.address}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.village}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.village}
                        onChange={(e) => setForm({ ...form, village: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.district}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.district}
                        onChange={(e) => setForm({ ...form, district: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        {c.fields.state}
                      </label>
                      <input
                        type="text"
                        required
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-2">
                      {c.fields.interestsLabel}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {c.interests.map((interest) => {
                        const selected = form.interests.includes(interest);
                        return (
                          <button
                            key={interest}
                            type="button"
                            onClick={() => toggleInterest(interest)}
                            className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
                              selected
                                ? 'bg-emerald-900 text-white border-emerald-900'
                                : 'bg-white text-stone-700 border-stone-300 hover:border-emerald-600'
                            }`}
                          >
                            {interest}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      {c.fields.reason}
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={form.reason}
                      onChange={(e) => setForm({ ...form, reason: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 bg-white px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs text-stone-600 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={form.consentGiven}
                      onChange={(e) => setForm({ ...form, consentGiven: e.target.checked })}
                      className="mt-0.5 rounded border-stone-300 text-emerald-800"
                    />
                    <span>{c.fields.consent}</span>
                  </label>

                  <button
                    type="submit"
                    disabled={form.interests.length === 0 || !form.consentGiven}
                    className="rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-50 transition-colors"
                  >
                    {c.fields.submitBtn}
                  </button>
                </form>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-2xl font-bold text-stone-900">{c.statusTitle}</h2>
              <p className="text-sm text-stone-600">{c.statusDesc}</p>
              <div className="flex gap-3">
                <input
                  type="text"
                  placeholder={c.statusPlaceholder}
                  value={lookupId}
                  onChange={(e) => setLookupId(e.target.value)}
                  className="flex-1 rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm"
                />
              </div>

              {lookupId.trim() !== '' &&
                (foundApplication ? (
                  <div className="rounded-xl bg-white border border-stone-200 p-5 space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-stone-900">{foundApplication.fullName}</span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                          foundApplication.status === 'Approved'
                            ? 'bg-emerald-100 text-emerald-900'
                            : foundApplication.status === 'Rejected'
                            ? 'bg-red-100 text-red-900'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {foundApplication.status === 'Approved' ? (
                          <ShieldCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Clock className="h-3.5 w-3.5" />
                        )}
                        {lang === 'or'
                          ? STATUS_OR[foundApplication.status] ?? foundApplication.status
                          : foundApplication.status}
                      </span>
                    </div>
                    {foundApplication.assignedMemberId && (
                      <p className="text-emerald-800 font-semibold">
                        {c.assignedId} {foundApplication.assignedMemberId}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-stone-500">{c.notFound}</p>
                ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
