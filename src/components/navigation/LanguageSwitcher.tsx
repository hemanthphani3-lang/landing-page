import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/cn';
import type { LanguageCode } from '@/types/ecosystem';

interface LanguageSwitcherProps {
  compact?: boolean;
  className?: string;
}

/** Accessible English | తెలుగు language toggle persisting selection without resetting route. */
export function LanguageSwitcher({ compact = false, className }: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation();
  const current: LanguageCode = i18n.language === 'te' ? 'te' : 'en';

  const handleSelect = (nextLang: LanguageCode) => {
    if (nextLang !== current) {
      void i18n.changeLanguage(nextLang);
    }
  };

  return (
    <div
      role="group"
      aria-label={t('common.languageLabel')}
      className={cn(
        'inline-flex items-center rounded-lg border border-civic-line bg-civic-surface p-0.5',
        className,
      )}
    >
      {!compact && (
        <Globe
          className="ml-2 mr-1 hidden h-3.5 w-3.5 shrink-0 text-civic-muted sm:block"
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        onClick={() => handleSelect('en')}
        aria-pressed={current === 'en'}
        lang="en"
        className={cn(
          'min-h-[36px] whitespace-nowrap rounded-md px-2 py-1 text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-xs',
          current === 'en'
            ? 'bg-civic-navy text-white shadow-sm'
            : 'text-civic-ink hover:bg-white hover:text-civic-navy',
        )}
      >
        {t('common.english')}
      </button>
      <button
        type="button"
        onClick={() => handleSelect('te')}
        aria-pressed={current === 'te'}
        lang="te"
        className={cn(
          'min-h-[36px] whitespace-nowrap rounded-md px-2 py-1 font-telugu text-[11px] font-semibold transition-colors sm:px-2.5 sm:text-xs',
          current === 'te'
            ? 'bg-civic-navy text-white shadow-sm'
            : 'text-civic-ink hover:bg-white hover:text-civic-navy',
        )}
      >
        {t('common.telugu')}
      </button>
    </div>
  );
}
