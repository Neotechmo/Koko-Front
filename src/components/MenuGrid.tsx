import type { MenuItem } from '../types/menu';
import { MenuCard } from './MenuCard';
import { type Language, translations } from '../utils/translations';

interface MenuGridProps {
  items: MenuItem[];
  language: Language;
}

export function MenuGrid({ items, language }: MenuGridProps) {
  const t = translations[language];

  if (items.length === 0) {
    return (
      <div className="py-20 text-center">
        <div className="inline-flex flex-col items-center gap-3">
          <span className="text-5xl select-none">🍽️</span>
          <p className="font-medium" style={{ color: 'var(--app-brand)' }}>{t.noResults}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 mt-4">
      {items.map(item => (
        <MenuCard key={item.id} item={item} language={language} />
      ))}
    </div>
  );
}
