import { useEffect, useRef, useState } from 'react';
import type { Language } from '../utils/translations';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const languageFlags: Record<Language, string> = {
  es: '🇪🇸',
  en: '🇬🇧',
  fr: '🇫🇷',
};

const languageCodes: Record<Language, string> = {
  es: 'ES',
  en: 'EN',
  fr: 'FR',
};

const languageNames: Record<Language, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français',
};

export function LanguageSelector({ currentLanguage, onLanguageChange }: LanguageSelectorProps) {
  const languages: Language[] = ['es', 'en', 'fr'];
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative flex-shrink-0">
      <button
        type="button"
        onClick={() => setIsOpen(prev => !prev)}
        className="flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all duration-150"
        style={{ background: 'var(--app-header-chip-bg)', borderColor: 'var(--app-header-chip-border)' }}
      >
        <span className="text-xl leading-none">{languageFlags[currentLanguage]}</span>
        <span className="text-sm font-semibold tracking-wide" style={{ color: 'var(--app-header-text)' }}>{languageCodes[currentLanguage]}</span>
        <svg
          className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          style={{ color: 'var(--app-header-text-muted)' }}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown */}
      <div
        className={`absolute top-full right-0 mt-2 rounded-2xl shadow-2xl overflow-hidden min-w-[150px] z-50 transition-all duration-200 origin-top-right ${
          isOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
        }`}
        style={{
          background: 'var(--app-surface)',
          border: '1px solid var(--app-surface-border)',
        }}
      >
        {languages.map(lang => (
          <button
            type="button"
            key={lang}
            onClick={() => {
              onLanguageChange(lang);
              setIsOpen(false);
            }}
            className="w-full px-4 py-3 flex items-center gap-3 transition-colors text-left"
            style={
              currentLanguage === lang
                ? { background: 'var(--app-brand-soft)', color: 'var(--app-brand)' }
                : { color: 'var(--app-title)' }
            }
          >
            <span className="text-xl leading-none">{languageFlags[lang]}</span>
            <span className="text-sm font-medium">{languageNames[lang]}</span>
            {currentLanguage === lang && (
              <svg className="w-4 h-4 ml-auto" style={{ color: 'var(--app-brand)' }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
