import { useEffect, useState } from 'react';
import { MenuFilters } from './components/MenuFilters';
import { MenuGrid } from './components/MenuGrid';
import { LanguageSelector } from './components/LanguageSelector';
import { type Language, translations } from './utils/translations';
import { fetchMenuItems } from './services/menu';
import type { MenuCategory, MenuItem, MenuSubcategory } from './types/menu';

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
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl text-gray-900">Kokomonch</h1>
              <p className="text-gray-600 mt-1">{t.header.subtitle}</p>
            </div>
            <LanguageSelector currentLanguage={language} onLanguageChange={setLanguage} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <MenuFilters
          selectedCategory={selectedCategory}
          categoryOptions={categoryOptions}
          selectedSubcategory={selectedSubcategory}
          subcategoryOptions={subcategoryOptions}
          onCategoryChange={setSelectedCategory}
          onSubcategoryChange={setSelectedSubcategory}
          language={language}
        />

        {error && (
          <div className="mt-8 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            <p>{error}</p>
            <p className="mt-1 text-sm text-red-600">
              Verifica que el backend esté arriba y que Vite pueda acceder a la API local.
            </p>
          </div>
        )}

        {isLoading ? (
          <div className="py-16 text-center text-gray-500">Cargando menú...</div>
        ) : (
          <MenuGrid items={showEmpty ? [] : filteredItems} language={language} />
        )}
      </main>
    </div>
  );
}
