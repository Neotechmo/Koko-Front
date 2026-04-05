import { useEffect, useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { CartSheet } from '../components/CartSheet';
import { MenuFilters } from '../components/MenuFilters';
import { MenuGrid } from '../components/MenuGrid';
import { useCart } from '../context/CartContext';
import { fetchMenuItems } from '../services/menu';
import type { MenuCategory, MenuItem, MenuSubcategory } from '../types/menu';
import { type Language, translations } from '../utils/translations';

const loadingText: Record<Language, string> = {
  es: 'Cargando menú...',
  en: 'Loading menu...',
  fr: 'Chargement du menu...',
};

interface MenuPageProps {
  language: Language;
  onLanguageChange: (language: Language) => void;
}

export function MenuPage({ language, onLanguageChange }: MenuPageProps) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('todas');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { cart, error: cartError, clearError } = useCart();

  const t = translations[language];

  useEffect(() => {
    const controller = new AbortController();

    async function loadMenu() {
      setIsLoading(true);
      setError(null);

      try {
        const nextItems = await fetchMenuItems(language, controller.signal);
        setItems(nextItems);
      } catch (loadError) {
        if (controller.signal.aborted) {
          return;
        }

        const message = loadError instanceof Error ? loadError.message : 'No se pudo conectar con el backend.';
        setError(message);
        setItems([]);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    void loadMenu();

    return () => controller.abort();
  }, [language]);

  const categoryOptions = Array.from(
    new Map(items.map((item) => [item.category.key, item.category])).values(),
  ) as MenuCategory[];

  const itemsInSelectedCategory = items.filter(item => {
    return selectedCategory === 'todas' || item.category.key === selectedCategory;
  });

  const subcategoryOptions = Array.from(
    new Map(
      itemsInSelectedCategory
        .map((item) => item.subcategory)
        .filter((value): value is MenuSubcategory => value !== null)
        .map((subcategory) => [subcategory.key, subcategory]),
    ).values(),
  ).sort((left, right) => left.label.localeCompare(right.label));

  useEffect(() => {
    if (selectedSubcategory === 'todas') {
      return;
    }

    const hasSelectedSubcategory = subcategoryOptions.some((subcategory) => subcategory.key === selectedSubcategory);

    if (!hasSelectedSubcategory) {
      setSelectedSubcategory('todas');
    }
  }, [selectedCategory, selectedSubcategory, subcategoryOptions]);

  const filteredItems = items.filter(item => {
    const categoryMatch = selectedCategory === 'todas' || item.category.key === selectedCategory;
    const subcategoryMatch =
      selectedSubcategory === 'todas' || item.subcategory?.key === selectedSubcategory;
    return categoryMatch && subcategoryMatch;
  });

  const showEmpty = !isLoading && !error && filteredItems.length === 0;
  const cartCount = cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

  return (
    <div className="min-h-screen" style={{ background: 'var(--app-page-bg)' }}>
      <div
        className="sticky top-0 z-40 shadow-[0_4px_24px_rgba(166,115,212,0.30)]"
        style={{
          background: 'var(--app-header-gradient)',
        }}
      >
        <AppHeader
          language={language}
          onLanguageChange={onLanguageChange}
          cartCount={cartCount}
          seamless
          onCartClick={() => {
            if (cartError) {
              clearError();
            }
            setIsCartOpen(true);
          }}
        />

        <div
          className="border-t"
          style={{
            borderColor: 'rgba(255,255,255,0.2)',
            background: 'transparent',
            backdropFilter: 'blur(8px)',
          }}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
            <MenuFilters
              selectedCategory={selectedCategory}
              categoryOptions={categoryOptions}
              selectedSubcategory={selectedSubcategory}
              subcategoryOptions={subcategoryOptions}
              onCategoryChange={setSelectedCategory}
              onSubcategoryChange={setSelectedSubcategory}
              language={language}
            />
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {(error || cartError) && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-red-700 mb-6">
            <p className="font-semibold">{error ?? cartError}</p>
            <p className="mt-1 text-sm text-red-500">
              {t.checkout.errorHint}
            </p>
          </div>
        )}

        {isLoading ? (
          <div className="py-24 text-center">
            <div className="inline-flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full border-4 animate-spin" style={{ borderColor: '#E3BFFF', borderTopColor: '#a673d4' }} />
              <p className="font-medium text-sm" style={{ color: 'var(--app-brand)' }}>{loadingText[language]}</p>
            </div>
          </div>
        ) : (
          <MenuGrid items={showEmpty ? [] : filteredItems} language={language} />
        )}
      </main>

      <CartSheet language={language} open={isCartOpen} onOpenChange={setIsCartOpen} />
    </div>
  );
}
