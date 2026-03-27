import { UtensilsCrossed, Coffee, Cookie, Wine, Filter } from 'lucide-react';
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

const categoryIcons = {
  todas: UtensilsCrossed,
  crepas: Cookie,
  desayunos: Coffee,
  sandwiches: UtensilsCrossed,
  waffles: Cookie,
  ensaladas: UtensilsCrossed,
  sopitas: UtensilsCrossed,
  burritos: UtensilsCrossed,
  takokos: UtensilsCrossed,
  monchis: Cookie,
  bebidas: Wine,
  kokokids: UtensilsCrossed,
};

export function MenuFilters({
  selectedCategory,
  categoryOptions,
  selectedSubcategory,
  subcategoryOptions,
  onCategoryChange,
  onSubcategoryChange,
  language
}: MenuFiltersProps) {
  const t = translations[language];

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h2 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5" />
          {t.filters.categoriesTitle}
        </h2>
        <div className="-mx-4 overflow-x-auto px-4 pb-2">
          <div className="flex min-w-max gap-3 md:min-w-0 md:flex-wrap">
          <button
            onClick={() => onCategoryChange('todas')}
            className={`px-5 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 ${
              selectedCategory === 'todas'
                ? 'bg-amber-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
            }`}
          >
            <UtensilsCrossed className="w-4 h-4" />
            <span>{t.categories.todas}</span>
          </button>
          {categoryOptions.map(category => {
            const Icon = categoryIcons[category.key as keyof typeof categoryIcons] ?? UtensilsCrossed;
            return (
              <button
                key={category.key}
                onClick={() => onCategoryChange(category.key)}
                className={`px-5 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  selectedCategory === category.key
                    ? 'bg-amber-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{category.label}</span>
              </button>
            );
          })}
          </div>
        </div>
      </div>

      {/* Subcategory Filter */}
      <div>
        <h2 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" />
          {t.filters.subcategoryTitle}
        </h2>
        <div className="-mx-4 overflow-x-auto px-4 pb-2">
          <div className="flex min-w-max gap-3 md:min-w-0 md:flex-wrap">
            <button
              onClick={() => onSubcategoryChange('todas')}
              className={`px-5 py-3 rounded-lg transition-all duration-200 ${
                selectedSubcategory === 'todas'
                  ? 'bg-green-600 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
              }`}
            >
              {t.filters.subcategoryAll}
            </button>
            {subcategoryOptions.map(option => {
              const isSelected = selectedSubcategory === option.key;
              return (
                <button
                  key={option.key}
                  onClick={() => onSubcategoryChange(option.key)}
                  className={`px-5 py-3 rounded-lg transition-all duration-200 ${
                    isSelected
                      ? 'bg-green-600 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
