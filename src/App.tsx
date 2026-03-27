import { useEffect, useState } from 'react';
import { MenuFilters } from './components/MenuFilters';
import { MenuGrid } from './components/MenuGrid';
import { LanguageSelector } from './components/LanguageSelector';
import { type Language, translations } from './utils/translations';
import { fetchMenuItems } from './services/menu';
import type { MenuCategory, MenuItem, MenuSubcategory } from './types/menu';

const loadingText: Record<Language, string> = {
  es: 'Cargando menú...',
  en: 'Loading menu...',
  fr: 'Chargement du menu...',
};

export default function App() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('todas');
  const [language, setLanguage] = useState<Language>('es');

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

  return (
    <div className="min-h-screen" style={{ background: '#f9f5ff' }}>

      {/* Sticky header + filters as one unit */}
      <header className="sticky top-0 z-40" style={{ background: 'linear-gradient(135deg, #a673d4 0%, #c49ee8 50%, #E3BFFF 100%)', boxShadow: '0 4px 24px rgba(166,115,212,0.30)' }}>

        {/* Brand bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-3">
          <div className="flex justify-between items-center gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-xl sm:text-2xl select-none" style={{ background: 'rgba(255,248,191,0.25)' }}>
                🥞
              </div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold leading-tight tracking-wide" style={{ color: '#FFF8BF' }}>
                  Kokomonch
                </h1>
                <p className="text-[11px] sm:text-xs leading-tight truncate" style={{ color: 'rgba(255,248,191,0.75)' }}>
                  {t.header.subtitle}
                </p>
              </div>
            </div>
            <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
          </div>
        </div>

        {/* Filters bar */}
        <div className="border-t" style={{ borderColor: 'rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.06)' }}>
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

      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-red-700 mb-6">
            <p className="font-semibold">{error}</p>
            <p className="mt-1 text-sm text-red-500">
              Verifica que el backend esté arriba y que Vite pueda acceder a la API local.
            </p>
          </div>
        )}

        {isLoading ? (
          <div className="py-24 text-center">
            <div className="inline-flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full border-4 animate-spin" style={{ borderColor: '#E3BFFF', borderTopColor: '#a673d4' }} />
              <p className="font-medium text-sm" style={{ color: '#9b5fc0' }}>{loadingText[language]}</p>
            </div>
          </div>
        ) : (
          <MenuGrid items={showEmpty ? [] : filteredItems} language={language} />
        )}
      </main>
    </div>
  );
}
