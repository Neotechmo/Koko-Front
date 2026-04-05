import { ShoppingBag } from 'lucide-react';
import { LanguageSelector } from './LanguageSelector';
import { Button } from './ui/button';
import { type Language, translations } from '../utils/translations';

interface AppHeaderProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
  subtitle?: string;
  cartCount?: number;
  onCartClick?: () => void;
}

export function AppHeader({
  language,
  onLanguageChange,
  subtitle,
  cartCount = 0,
  onCartClick,
}: AppHeaderProps) {
  const t = translations[language];

  return (
    <header
      className="sticky top-0 z-40"
      style={{
        background: 'linear-gradient(135deg, #a673d4 0%, #c49ee8 50%, #E3BFFF 100%)',
        boxShadow: '0 4px 24px rgba(166,115,212,0.30)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3">
        <div className="flex justify-between items-center gap-4">
          <div className="flex items-center gap-3 min-w-0">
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

          <div className="flex items-center gap-2 sm:gap-3">
            {onCartClick ? (
              <Button
                type="button"
                onClick={onCartClick}
                className="relative rounded-xl border px-3 py-2"
                style={{
                  background: 'rgba(255,248,191,0.2)',
                  borderColor: 'rgba(255,248,191,0.35)',
                  color: '#FFF8BF',
                }}
              >
                <ShoppingBag className="size-4" />
                <span className="hidden sm:inline">{t.cart.openCart}</span>
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-[#FFF8BF] text-[#6b21a8] text-xs font-bold flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </Button>
            ) : null}
            <LanguageSelector currentLanguage={language} onLanguageChange={onLanguageChange} />
          </div>
        </div>
      </div>
    </header>
  );
}
