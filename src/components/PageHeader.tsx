import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { INNER_TEXT } from '../data/translationsInner';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
}

export function PageHeader({ eyebrow, title, description, breadcrumb }: PageHeaderProps) {
  const { lang } = useLanguage();
  const homeLabel = INNER_TEXT[lang].breadcrumbHome;
  return (
    <section className="relative overflow-hidden bg-emerald-950 text-white py-10 sm:py-16 lg:py-20">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #ea580c 0%, transparent 45%), radial-gradient(circle at 85% 80%, #c89b3c 0%, transparent 40%)',
        }}
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs font-medium text-emerald-200">
          <Link to="/" className="hover:text-white transition-colors">
            {homeLabel}
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-amber-300">{breadcrumb}</span>
        </nav>
        <p className="text-xs font-semibold uppercase tracking-widest text-orange-400 mb-2">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-emerald-100/90 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
}
