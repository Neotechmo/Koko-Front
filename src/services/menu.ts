import type { BackendCatalogItem, DietaryOption, MenuCategory, MenuItem, MenuSubcategory } from '../types/menu';
import type { Language } from '../utils/translations';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(/\/$/, '');
const SUPPORTED_DIETARY = new Set<DietaryOption>(['vegetariano', 'vegano', 'sin-gluten']);
const CATEGORY_LABEL_OVERRIDES: Record<string, Partial<Record<Language, string>>> = {
  desayunos: { es: 'Desayunos', en: 'Breakfast', fr: 'Petit-déjeuner' },
  sandwiches: { es: 'Sandwiches', en: 'Sandwiches', fr: 'Sandwichs' },
  waffles: { es: 'Waffles', en: 'Waffles', fr: 'Gaufres' },
  crepas: { es: 'Crepas', en: 'Crepes', fr: 'Crêpes' },
  ensaladas: { es: 'Ensaladas', en: 'Salads', fr: 'Salades' },
  sopitas: { es: 'Sopitas', en: 'Soups', fr: 'Soupes' },
  burritos: { es: 'Burritos', en: 'Burritos', fr: 'Burritos' },
  takokos: { es: 'Takokos', en: 'Takokos', fr: 'Takokos' },
  monchis: { es: 'Monchis', en: 'Snacks', fr: 'Snacks' },
  bebidas: { es: 'Bebidas', en: 'Drinks', fr: 'Boissons' },
  kokokids: { es: 'Kokokids', en: 'Kokokids', fr: 'Kokokids' },
};
const CATEGORY_FALLBACK_BY_SECTION: Record<string, string> = {
  desayunos_brunch: 'desayunos',
  sandwiches: 'sandwiches',
  waffles: 'waffles',
  crepas_dulces: 'crepas',
  crepas_saladas: 'crepas',
  ensaladas: 'ensaladas',
  sopitas: 'sopitas',
  burritos: 'burritos',
  takokos: 'takokos',
  monchis: 'monchis',
  kokokids: 'kokokids',
  bebidas_calientes: 'bebidas',
  bebidas_frias: 'bebidas',
  frappes: 'bebidas',
  malteadas: 'bebidas',
  smoothies: 'bebidas',
  limonadas_sodas: 'bebidas',
  jugos_licuados: 'bebidas',
  proteinas: 'bebidas',
  otros_bebidas: 'bebidas',
};
const SUBCATEGORY_FALLBACK_BY_SECTION: Record<string, string> = {
  desayunos_brunch: 'desayunos_brunch',
  sandwiches: 'sandwiches',
  waffles: 'waffles',
  crepas_dulces: 'crepa_dulce',
  crepas_saladas: 'crepa_salada',
  ensaladas: 'ensaladas',
  sopitas: 'sopitas',
  burritos: 'burritos',
  takokos: 'takokos',
  monchis: 'monchis',
  kokokids: 'kokokids',
  malteadas: 'malteadas',
  smoothies: 'smoothie',
  limonadas_sodas: 'limonadas_sodas',
  proteinas: 'proteinas',
  otros_bebidas: 'otros_bebidas',
};
const SUBCATEGORY_LABEL_OVERRIDES: Record<string, Partial<Record<Language, string>>> = {
  crepa_dulce: { es: 'Crepa Dulce', en: 'Sweet Crepe', fr: 'Crêpe Sucrée' },
  crepa_salada: { es: 'Crepa Salada', en: 'Savory Crepe', fr: 'Crêpe Salée' },
  combo: { es: 'Combo', en: 'Combo', fr: 'Combo' },
  individual: { es: 'Individual', en: 'Single', fr: 'Individuel' },
  dulce: { es: 'Dulce', en: 'Sweet', fr: 'Sucré' },
  salado: { es: 'Salado', en: 'Savory', fr: 'Salé' },
  con_cafe: { es: 'Con Café', en: 'With Coffee', fr: 'Avec Café' },
  sin_cafe: { es: 'Sin Café', en: 'Without Coffee', fr: 'Sans Café' },
  frio_con_cafe: { es: 'Frío con Café', en: 'Cold with Coffee', fr: 'Froid avec Café' },
  frio_sin_cafe: { es: 'Frío sin Café', en: 'Cold without Coffee', fr: 'Froid sans Café' },
  smoothie: { es: 'Smoothie', en: 'Smoothie', fr: 'Smoothie' },
  jugo: { es: 'Jugo', en: 'Juice', fr: 'Jus' },
  licuado: { es: 'Licuado', en: 'Milkshake', fr: 'Milk-shake' },
};
const CATEGORY_ORDER = [
  'desayunos',
  'sandwiches',
  'waffles',
  'crepas',
  'ensaladas',
  'sopitas',
  'burritos',
  'takokos',
  'monchis',
  'bebidas',
  'kokokids',
] as const;

function normalizeDietary(values: string[] | null | undefined): DietaryOption[] {
  return (values ?? []).filter((value): value is DietaryOption => SUPPORTED_DIETARY.has(value as DietaryOption));
}

function humanizeKey(key: string) {
  return key
    .split(/[_-]/g)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(' ');
}

function normalizeCategory(item: BackendCatalogItem, language: Language): MenuCategory {
  const sectionKey = item.sectionSlug ?? item.sectionId ?? '';
  const key = item.category?.key ?? CATEGORY_FALLBACK_BY_SECTION[sectionKey] ?? sectionKey ?? 'otros';
  const label =
    item.category?.translations?.[language] ??
    item.category?.translations?.es ??
    CATEGORY_LABEL_OVERRIDES[key]?.[language] ??
    CATEGORY_LABEL_OVERRIDES[key]?.es ??
    humanizeKey(key);
  return { key, label };
}

function normalizeSubcategory(
  item: BackendCatalogItem,
  subcategory: BackendCatalogItem['subcategory'],
  language: Language,
): MenuSubcategory | null {
  const sectionKey = item.sectionSlug ?? item.sectionId ?? '';
  const inferredKey =
    sectionKey === 'jugos_licuados' && item.slug.startsWith('jugo-')
      ? 'jugo'
      : sectionKey === 'jugos_licuados' && (item.slug.startsWith('licuado-') || item.slug === 'chocomilk')
        ? 'licuado'
        : SUBCATEGORY_FALLBACK_BY_SECTION[sectionKey];
  const key = subcategory?.key ?? inferredKey;

  if (!key) {
    return null;
  }

  return {
    key,
    label:
      subcategory?.translations?.[language] ??
      subcategory?.translations?.es ??
      SUBCATEGORY_LABEL_OVERRIDES[key]?.[language] ??
      SUBCATEGORY_LABEL_OVERRIDES[key]?.es ??
      humanizeKey(key),
  };
}

function normalizeMenuItem(item: BackendCatalogItem, language: Language): MenuItem {
  const translation = item.translations?.[language] ?? item.translations?.es;

  return {
    id: item.slug,
    menuItemId: item._id,
    name: translation?.name ?? item.rawTextSignals?.esName ?? item.slug,
    description: translation?.description ?? item.rawTextSignals?.esDescription ?? '',
    price: item.basePrice,
    image: item.image ?? '',
    category: normalizeCategory(item, language),
    subcategory: normalizeSubcategory(item, item.subcategory, language),
    dietary: normalizeDietary(item.dietary),
    currency: item.currency ?? 'MXN',
  };
}

export async function fetchMenuItems(
  language: Language,
  signal?: AbortSignal,
): Promise<MenuItem[]> {
  const endpoint = `${API_BASE_URL}/menu/catalog/items`;
  const response = await fetch(endpoint, { signal });

  if (!response.ok) {
    const message = 'No se pudo cargar el menú.';
    throw new Error(message);
  }

  const data = (await response.json()) as BackendCatalogItem[];
  return data
    .map((item) => normalizeMenuItem(item, language))
    .sort((left, right) => {
      const leftIndex = CATEGORY_ORDER.indexOf(left.category.key as (typeof CATEGORY_ORDER)[number]);
      const rightIndex = CATEGORY_ORDER.indexOf(right.category.key as (typeof CATEGORY_ORDER)[number]);
      return (leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex) - (rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex);
    });
}
