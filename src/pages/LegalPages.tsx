import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { useLanguage } from '../context/LanguageContext';
import { INNER_TEXT } from '../data/translationsInner';
import { ArrowLeft } from 'lucide-react';

export function PrivacyPolicyPage() {
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].legal;

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.privacyTitle}
        description={c.privacyDesc}
        breadcrumb={c.privacyBreadcrumb}
      />
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-emerald-950">{c.privacyH1}</h2>
          <p>{c.privacyP1}</p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">{c.privacyH2}</h2>
          <p>{c.privacyP2}</p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">{c.privacyH3}</h2>
          <p>{c.privacyP3}</p>
        </div>
      </section>
    </div>
  );
}

export function TermsPage() {
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].legal;

  return (
    <div>
      <PageHeader
        eyebrow={c.eyebrow}
        title={c.termsTitle}
        description={c.termsDesc}
        breadcrumb={c.termsBreadcrumb}
      />
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-sm text-stone-700 leading-relaxed">
          <h2 className="font-display text-2xl font-bold text-emerald-950">{c.termsH1}</h2>
          <p>{c.termsP1}</p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">{c.termsH2}</h2>
          <p>{c.termsP2}</p>
          <h2 className="font-display text-2xl font-bold text-emerald-950">{c.termsH3}</h2>
          <p>{c.termsP3}</p>
        </div>
      </section>
    </div>
  );
}

export function NotFoundPage() {
  const { lang } = useLanguage();
  const c = INNER_TEXT[lang].legal;

  return (
    <section className="py-24 bg-white text-center px-4">
      <div className="mx-auto max-w-lg space-y-5">
        <p className="text-sm font-bold uppercase tracking-widest text-orange-600">
          {c.notFoundCode}
        </p>
        <h1 className="font-display text-4xl font-bold text-emerald-950">{c.notFoundTitle}</h1>
        <p className="text-stone-600 text-sm leading-relaxed">{c.notFoundDesc}</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{c.returnHome}</span>
        </Link>
      </div>
    </section>
  );
}
