import { useLanguage } from '../../hooks/useLanguage';
import type { Language } from '../../i18n/config';
import { cn } from '../../lib/utils';

const languages: { code: Language; label: string }[] = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'ar', label: 'AR' },
];

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-1 p-1 rounded-full border border-border bg-surface/50">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code)}
          className={cn(
            'px-3 py-1 text-xs font-medium uppercase tracking-wider rounded-full transition-all duration-300',
            language === lang.code
              ? 'bg-white text-black'
              : 'text-secondary hover:text-primary'
          )}
          aria-label={`Switch to ${lang.label}`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  );
}