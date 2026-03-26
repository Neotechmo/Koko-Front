import type { MenuItem } from '../types/menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Leaf, Wheat } from 'lucide-react';
import { type Language, translations } from '../utils/translations';

interface MenuCardProps {
  item: MenuItem;
  language: Language;
}

const dietaryIcons = {
  vegetariano: { icon: Leaf, color: 'text-green-600' },
  vegano: { icon: Leaf, color: 'text-green-700' },
  'sin-gluten': { icon: Wheat, color: 'text-amber-600' }
};

export function MenuCard({ item, language }: MenuCardProps) {
  const t = translations[language];
  const priceFormatter = new Intl.NumberFormat(language === 'fr' ? 'fr-FR' : language === 'en' ? 'en-US' : 'es-MX', {
    style: 'currency',
    currency: item.currency,
    maximumFractionDigits: 2
  });

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md">
          <span className="text-amber-600 text-sm">{t.categoryLabels[item.category]}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl text-gray-900 mb-2">{item.name}</h3>
        <p className="text-gray-600 text-sm mb-4 flex-1">{item.description}</p>

        {/* Dietary Icons */}
        {item.dietary.length > 0 && (
          <div className="flex gap-2 mb-4">
            {item.dietary.map(diet => {
              const dietInfo = dietaryIcons[diet as keyof typeof dietaryIcons];
              if (!dietInfo) return null;
              const Icon = dietInfo.icon;
              const label = t.dietaryLabels[diet as keyof typeof t.dietaryLabels];
              return (
                <div
                  key={diet}
                  className="flex items-center gap-1 bg-gray-50 px-2 py-1 rounded-md"
                  title={label}
                >
                  <Icon className={`w-4 h-4 ${dietInfo.color}`} />
                  <span className={`text-xs ${dietInfo.color}`}>{label}</span>
                </div>
              );
            })}
          </div>
        )}

        {/* Price */}
        <div className="pt-4 border-t border-gray-100">
          <span className="text-2xl text-amber-600">{priceFormatter.format(item.price)}</span>
        </div>
      </div>
    </div>
  );
}
