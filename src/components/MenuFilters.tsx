import { UtensilsCrossed, Coffee, Cookie, Wine, Filter } from 'lucide-react';
import { type Language, translations } from '../utils/translations';

interface MenuFiltersProps {
  selectedCategory: string;
  selectedDietary: string;
  onCategoryChange: (category: string) => void;
  onDietaryChange: (dietary: string) => void;
  language: Language;
}

const categoryIcons = {
  todas: UtensilsCrossed,
  entradas: Coffee,
  principales: UtensilsCrossed,
  postres: Cookie,
  bebidas: Wine
};

export function MenuFilters({
  selectedCategory,
  selectedDietary,
  onCategoryChange,
  onDietaryChange,
  language
}: MenuFiltersProps) {
  const t = translations[language];
  const categories = Object.keys(t.categories) as Array<keyof typeof t.categories>;
  const dietaryOptions = Object.keys(t.dietary) as Array<keyof typeof t.dietary>;

  return (
    <div className="space-y-6">
      {/* Category Filter */}
      <div>
        <h2 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5" />
          {t.filters.categoriesTitle}
        </h2>
        <div className="flex flex-wrap gap-3">
          {categories.map(category => {
            const Icon = categoryIcons[category];
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`px-5 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 ${
                  isSelected
                    ? 'bg-amber-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.categories[category]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dietary Filter */}
      <div>
        <h2 className="text-lg text-gray-900 mb-4 flex items-center gap-2">
          <Filter className="w-5 h-5" />
          {t.filters.dietaryTitle}
        </h2>
        <div className="flex flex-wrap gap-3">
          {dietaryOptions.map(option => {
            const isSelected = selectedDietary === option;
            return (
              <button
                key={option}
                onClick={() => onDietaryChange(option)}
                className={`px-5 py-3 rounded-lg transition-all duration-200 ${
                  isSelected
                    ? 'bg-green-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow'
                }`}
              >
                {t.dietary[option]}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}