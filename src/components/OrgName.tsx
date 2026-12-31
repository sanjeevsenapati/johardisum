import { useLanguage } from '../context/LanguageContext';

interface OrgNameProps {
  variant?: 'light' | 'dark';
  className?: string;
}

export function OrgName({ variant = 'light', className = '' }: OrgNameProps) {
  const { lang } = useLanguage();
  const highlightClass =
    variant === 'dark'
      ? 'text-amber-400 font-extrabold'
      : 'text-orange-600 font-extrabold';

  if (lang === 'or') {
    return (
      <span className={className}>
        <span className={highlightClass}>ଜୋହାର୍ଡିସୁମ୍</span> ଡେଭଲପମେଣ୍ଟ ଅଫ୍ ଓଡ଼ିଶା
      </span>
    );
  }

  return (
    <span className={className}>
      <span className={highlightClass}>JOHARDISUM</span> DEVELOPMENT OF ODISHA
    </span>
  );
}
