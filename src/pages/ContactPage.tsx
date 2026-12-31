import React, { useState } from 'react';
import { MapPin, Mail, Phone, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { OrgName } from '../components/OrgName';
import { useStore } from '../context/StoreContext';
import { useLanguage } from '../context/LanguageContext';
import { INNER_TEXT } from '../data/translationsInner';

export function ContactPage() {
  const { settings, submitEnquiry } = useStore();
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].contact;
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    subject: '',
    message: '',
  });
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = submitEnquiry(form);
    setSubmittedId(res.id);
    setForm({ fullName: '', email: '', mobile: '', subject: '', message: '' });
  };

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.title}
        description={c.desc}
        breadcrumb={c.breadcrumb}
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 space-y-5">
                <h2 className="font-display text-2xl font-bold text-emerald-950">
                  <OrgName variant="light" />
                </h2>

                <div className="flex items-start gap-3 text-sm text-stone-700">
                  <MapPin className="h-5 w-5 text-orange-600 shrink-0 mt-0.5" />
                  <address className="not-italic leading-relaxed">
                    Surya Market Complex, Gobarghati
                    <br />
                    At/PO: Gobarghati
                    <br />
                    Via: Danagadi
                    <br />
                    District: Jajpur
                    <br />
                    Odisha – 755026
                    <br />
                    India
                  </address>
                </div>

                <div className="flex items-center gap-3 text-sm text-stone-700">
                  <Mail className="h-5 w-5 text-emerald-800 shrink-0" />
                  <span>
                    {settings.email || <em className="text-stone-500">{c.emailPending}</em>}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm text-stone-700">
                  <Phone className="h-5 w-5 text-emerald-800 shrink-0" />
                  <span>
                    {settings.phone || <em className="text-stone-500">{c.phonePending}</em>}
                  </span>
                </div>

                {settings.whatsappNumber ? (
                  <a
                    href={`https://wa.me/${settings.whatsappNumber.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>{c.whatsappBtn}</span>
                  </a>
                ) : (
                  <div className="rounded-xl border border-dashed border-stone-300 p-3 text-xs text-stone-500 flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{c.whatsappPending}</span>
                  </div>
                )}
              </div>

              <div className="overflow-hidden rounded-2xl border border-stone-200 shadow-xs">
                <iframe
                  title="Google Maps — Gobarghati, Danagadi, Jajpur, Odisha"
                  src="https://www.google.com/maps?q=Gobarghati,Danagadi,Jajpur,Odisha,755026&output=embed"
                  className="w-full h-72 border-0"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-stone-200 bg-stone-50 p-6 sm:p-8">
                <h2 className="font-display text-2xl font-bold text-stone-900 mb-2">
                  {c.formTitle}
                </h2>
                <p className="text-sm text-stone-600 mb-6">{c.formSub}</p>

                {submittedId && (
                  <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-sm text-emerald-900">
                    <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      {c.thankYou} <strong>{submittedId}</strong>.
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                      {c.fullName}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.fullName}
                      onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                        {c.email}
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                        {c.mobile}
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.mobile}
                        onChange={(e) => setForm({ ...form, mobile: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                      {c.subject}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                      {c.message}
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm focus:border-emerald-700 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    <span>{c.submit}</span>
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
