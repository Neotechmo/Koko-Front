import { useEffect, useRef, useState } from 'react';
import { Languages } from 'lucide-react';
import type { Language } from '../utils/translations';

interface LanguageSelectorProps {
  currentLanguage: Language;
  onLanguageChange: (language: Language) => void;
}

const languageFlags: Record<Language, string> = {
  es: '🇪🇸',
  en: '🇬🇧',
  fr: '🇫🇷'
};

const languageNames: Record<Language, string> = {
  es: 'Español',
  en: 'English',
  fr: 'Français'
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
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-gray-50 rounded-lg shadow-md transition-colors border border-gray-200"
      >
        <Languages className="w-5 h-5 text-gray-700" />
        <span className="text-2xl">{languageFlags[currentLanguage]}</span>
        <span className="text-gray-700 hidden sm:inline">{languageNames[currentLanguage]}</span>
      </button>

      {/* Dropdown */}
      <div
        className={`absolute top-full right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden transition-all duration-200 min-w-[160px] z-50 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        {languages.map((lang) => (
          <button
            type="button"
            key={lang}
            onClick={() => {
              onLanguageChange(lang);
              setIsOpen(false);
            }}
            className={`w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 transition-colors ${
              currentLanguage === lang ? 'bg-amber-50 text-amber-700' : 'text-gray-700'
            }`}
          >
            <span className="text-2xl">{languageFlags[lang]}</span>
            <span>{languageNames[lang]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
