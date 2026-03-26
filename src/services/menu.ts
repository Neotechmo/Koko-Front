import type { BackendCatalogItem, BackendMenuItem, DietaryOption, MenuItem } from '../types/menu';
import type { Language } from '../utils/translations';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '/api').replace(/\/$/, '');
const SUPPORTED_DIETARY = new Set<DietaryOption>(['vegetariano', 'vegano', 'sin-gluten']);

function normalizeDietary(values: string[] | null | undefined): DietaryOption[] {
  return (values ?? []).filter((value): value is DietaryOption => SUPPORTED_DIETARY.has(value as DietaryOption));
}

function normalizeMenuItem(item: BackendMenuItem): MenuItem {
  return {
    id: item.id,
    name: item.name,
    description: item.description,
    price: item.price,
    image: item.image ?? '',
    category: item.category,
    dietary: normalizeDietary(item.dietary),
    currency: 'MXN',
  };
}

function toCatalogKey(itemId: string) {
  return itemId.startsWith('menu-') ? itemId.slice(5) : itemId;
}

function applyTranslations(
  items: MenuItem[],
  catalogItems: BackendCatalogItem[],
  language: Language,
): MenuItem[] {
  if (language === 'es') {
    return items;
  }

  const catalogMap = new Map(
    catalogItems.map((catalogItem) => [catalogItem.slug, catalogItem.translations?.[language]]),
  );

  return items.map((item) => {
    const translation = catalogMap.get(toCatalogKey(item.id));

    if (!translation) {
      return item;
    }

    return {
      ...item,
      name: translation.name ?? item.name,
      description: translation.description ?? item.description,
    };
  });
}

export async function fetchMenuItems(
  language: Language,
  dietary?: DietaryOption,
  signal?: AbortSignal,
): Promise<MenuItem[]> {
  const params = new URLSearchParams();

  if (dietary) {
    params.set('dietary', dietary);
  }

  const queryString = params.size > 0 ? `?${params.toString()}` : '';
  const menuEndpoint = `${API_BASE_URL}/menu/items${queryString}`;
  const catalogEndpoint = `${API_BASE_URL}/menu/catalog/items${queryString}`;

  const menuRequest = fetch(menuEndpoint, { signal });
  const catalogRequest = language === 'es' ? null : fetch(catalogEndpoint, { signal });

  const response = await menuRequest;

  if (!response.ok) {
    const message = response.status === 400 ? 'Filtro dietético inválido.' : 'No se pudo cargar el menú.';
    throw new Error(message);
  }

  const data = (await response.json()) as BackendMenuItem[];
  const normalizedItems = data.map((item) => normalizeMenuItem(item));

  if (!catalogRequest) {
    return normalizedItems;
  }

  const catalogResponse = await catalogRequest;

  if (!catalogResponse.ok) {
    return normalizedItems;
  }

  const catalogData = (await catalogResponse.json()) as BackendCatalogItem[];
  return applyTranslations(normalizedItems, catalogData, language);
}
