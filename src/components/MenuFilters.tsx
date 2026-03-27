import type { MenuCategory, MenuSubcategory } from '../types/menu';
import { type Language, translations } from '../utils/translations';

interface MenuFiltersProps {
  selectedCategory: string;
  categoryOptions: MenuCategory[];
  selectedSubcategory: string;
  subcategoryOptions: MenuSubcategory[];
  onCategoryChange: (category: string) => void;
  onSubcategoryChange: (subcategory: string) => void;
  language: Language;
}

const categoryEmojis: Record<string, string> = {
  todas: '🍽️',
  desayunos: '☀️',
  sandwiches: '🥪',
  waffles: '🧇',
  crepas: '🥞',
  ensaladas: '🥗',
  sopitas: '🍲',
  burritos: '🌯',
  takokos: '🌮',
  monchis: '🍟',
  bebidas: '🥤',
  kokokids: '⭐',
};

export function MenuFilters({
  selectedCategory,
  categoryOptions,
  selectedSubcategory,
  subcategoryOptions,
  onCategoryChange,
  onSubcategoryChange,
  language,
}: MenuFiltersProps) {
  const t = translations[language];

  return (
    <div className="space-y-2">

      {/* Category pills — horizontal scroll on mobile */}
      <div className="-mx-4 sm:-mx-6 lg:-mx-8 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 px-4 sm:px-6 lg:px-8 pb-0.5" style={{ width: 'max-content' }}>
          <button
            onClick={() => onCategoryChange('todas')}
            className="flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 active:scale-95"
            style={
              selectedCategory === 'todas'
                ? { background: '#FFF8BF', color: '#6b21a8', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', transform: 'scale(1.05)' }
                : { background: 'rgba(255,255,255,0.22)', color: '#fff' }
            }
          >
            <span className="text-base leading-none">{categoryEmojis.todas}</span>
            <span>{t.categories.todas}</span>
          </button>

          {categoryOptions.map(category => (
            <button
              key={category.key}
              onClick={() => onCategoryChange(category.key)}
              className="flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 active:scale-95"
              style={
                selectedCategory === category.key
                  ? { background: '#FFF8BF', color: '#6b21a8', boxShadow: '0 2px 8px rgba(0,0,0,0.15)', transform: 'scale(1.05)' }
                  : { background: 'rgba(255,255,255,0.22)', color: '#fff' }
              }
            >
              <span className="text-base leading-none">
                {categoryEmojis[category.key] ?? '🍴'}
              </span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Subcategory chips — only shown when there are options */}
      {subcategoryOptions.length > 0 && (
        <div className="-mx-4 sm:-mx-6 lg:-mx-8 overflow-x-auto scrollbar-hide">
          <div className="flex gap-1.5 px-4 sm:px-6 lg:px-8 pb-0.5" style={{ width: 'max-content' }}>
            <button
              onClick={() => onSubcategoryChange('todas')}
              className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 active:scale-95"
              style={
                selectedSubcategory === 'todas'
                  ? { background: '#FFF8BF', color: '#6b21a8' }
                  : { background: 'rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.85)' }
              }
            >
              {t.filters.subcategoryAll}
            </button>

            {subcategoryOptions.map(option => (
              <button
                key={option.key}
                onClick={() => onSubcategoryChange(option.key)}
                className="flex-shrink-0 px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 active:scale-95"
                style={
                  selectedSubcategory === option.key
                    ? { background: '#FFF8BF', color: '#6b21a8' }
                    : { background: 'rgba(255,255,255,0.18)', color: 'rgba(255,255,255,0.85)' }
                }
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
