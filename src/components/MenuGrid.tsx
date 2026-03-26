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
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">{t.noResults}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
      {items.map(item => (
        <MenuCard key={item.id} item={item} language={language} />
      ))}
    </div>
  );
}
