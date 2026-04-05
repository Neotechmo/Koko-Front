import { ShoppingBag } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { ThemeSelector } from './ThemeSelector';
import { Button } from './ui/button';
import { type Language, translations } from '../utils/translations';

interface AppHeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  subtitle?: string;
  cartCount?: number;
  onCartClick?: () => void;
  seamless?: boolean;
}

export function AppHeader({
  language,
  onLanguageChange,
  subtitle,
  cartCount = 0,
  onCartClick,
  seamless = false,
}: AppHeaderProps) {
  const t = translations[language];

  return (
    <header
      className="relative z-40"
      style={
        seamless
          ? undefined
          : {
              background: 'linear-gradient(135deg, #a673d4 0%, #c49ee8 50%, #E3BFFF 100%)',
              boxShadow: '0 4px 24px rgba(166,115,212,0.30)',
            }
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
          <div className="flex items-center gap-3 min-w-0 sm:flex-1">
            <div
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-xl sm:text-2xl select-none"
              style={{ background: 'rgba(255,248,191,0.25)' }}
            >
              🥞
            </div>
            <div className="min-w-0">
              <h1
                className="text-xl sm:text-2xl font-bold leading-tight tracking-wide"
                style={{ color: '#FFF8BF' }}
              >
                Kokomonch
              </h1>
              <p
                className="text-[11px] sm:text-xs leading-tight truncate"
                style={{ color: 'rgba(255,248,191,0.75)' }}
              >
                {subtitle ?? t.header.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 sm:gap-3 flex-wrap sm:flex-nowrap sm:pl-4">
            {onCartClick ? (
              <Button
                type="button"
                onClick={onCartClick}
                className="relative rounded-xl border px-3 py-2 shrink-0"
                style={{
                  background: 'var(--app-header-chip-bg)',
                  borderColor: 'var(--app-header-chip-border)',
                  color: 'var(--app-header-text)',
                }}
              >
                <ShoppingBag className="size-4" />
                <span className="hidden sm:inline">{t.cart.openCart}</span>
                {cartCount > 0 && (
                  <span
                    className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full text-xs font-bold flex items-center justify-center"
                    style={{ background: 'var(--app-chip-active-bg)', color: 'var(--app-chip-active-text)' }}
                  >
                    {cartCount}
                  </span>
                )}
              </Button>
            ) : null}
            <ThemeSelector language={language} />
            <LanguageSelector currentLanguage={language} onLanguageChange={onLanguageChange} />
          </div>
        </div>
      </div>
    </header>
  );
}
