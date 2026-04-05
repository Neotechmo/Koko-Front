import type { MenuItem } from '../types/menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Leaf, ShoppingBag, Wheat } from 'lucide-react';
import { type Language, translations } from '../utils/translations';
import { Button } from './ui/button';
import { useCart } from '../context/CartContext';

interface MenuCardProps {
  item: MenuItem;
  language: Language;
}

const dietaryConfig = {
  vegetariano: {
    icon: Leaf,
    bg: 'bg-green-100',
    text: 'text-green-700',
    border: 'border-green-200',
  },
  vegano: {
    icon: Leaf,
    bg: 'bg-emerald-100',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
  },
  'sin-gluten': {
    icon: Wheat,
    bg: 'bg-amber-100',
    text: 'text-amber-700',
    border: 'border-amber-200',
  },
};

export function MenuCard({ item, language }: MenuCardProps) {
  const t = translations[language];
  const { addMenuItem, isMutating } = useCart();
  const priceFormatter = new Intl.NumberFormat(
    language === 'fr' ? 'fr-FR' : language === 'en' ? 'en-US' : 'es-MX',
    {
      style: 'currency',
      currency: item.currency,
      maximumFractionDigits: 2,
    },
  );

  return (
    <div
      className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
      style={{ background: 'var(--app-surface)', boxShadow: 'var(--app-card-shadow)' }}
    >

      {/* Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden bg-amber-50 flex-shrink-0">
        <ImageWithFallback
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.45) 0%, transparent 55%)' }}
        />

        {/* Category badge — top left */}
        <div className="absolute top-3 left-3">
          <span
            className="inline-block text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-sm tracking-wide uppercase"
            style={{ background: 'var(--app-image-badge-bg)', color: 'var(--app-image-badge-text)', backdropFilter: 'blur(4px)' }}
          >
            {item.category.label}
          </span>
        </div>

        {/* Price badge — bottom right on image */}
        <div className="absolute bottom-3 right-3">
          <span
            className="inline-block text-sm font-bold px-3 py-1 rounded-full shadow-lg"
            style={{ background: 'var(--app-chip-active-bg)', color: 'var(--app-chip-active-text)' }}
          >
            {priceFormatter.format(item.price)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col gap-2">
        <h3 className="text-base sm:text-lg font-bold leading-snug line-clamp-2" style={{ color: 'var(--app-title)' }}>
          {item.name}
        </h3>

        {item.description && (
          <p className="text-sm leading-relaxed flex-1 line-clamp-2" style={{ color: 'var(--app-body-muted)' }}>
            {item.description}
          </p>
        )}

        {/* Dietary badges */}
        {item.dietary.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.dietary.map(diet => {
              const config = dietaryConfig[diet as keyof typeof dietaryConfig];
              if (!config) return null;
              const Icon = config.icon;
              const label = t.dietaryLabels[diet as keyof typeof t.dietaryLabels];
              return (
                <span
                  key={diet}
                  className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border ${config.bg} ${config.text} ${config.border}`}
                >
                  <Icon className="w-3 h-3" />
                  {label}
                </span>
              );
            })}
          </div>
        )}

        <Button
          type="button"
          onClick={() => void addMenuItem(item)}
          disabled={isMutating}
          className="mt-2 w-full rounded-xl disabled:opacity-70"
          style={{ background: 'var(--app-cta-bg)', color: 'var(--app-cta-text)' }}
        >
          <ShoppingBag className="size-4" />
          {t.cart.addToCart}
        </Button>
      </div>

    </div>
  );
}
