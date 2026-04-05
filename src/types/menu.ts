export type DietaryOption = 'vegetariano' | 'vegano' | 'sin-gluten';

export interface MenuCategory {
  key: string;
  label: string;
}

export interface MenuSubcategory {
  key: string;
  label: string;
}

export interface MenuItem {
  id: string;
  menuItemId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  subcategory: MenuSubcategory | null;
  dietary: DietaryOption[];
  currency: string;
}

export interface BackendCatalogItem {
  _id: string;
  slug: string;
  sectionId?: string | null;
  sectionSlug?: string | null;
  category?:
    | {
        key: string;
        translations?: Partial<Record<'es' | 'en' | 'fr', string>> | null;
      }
    | null;
  subcategory?:
    | {
        key: string;
        translations?: Partial<Record<'es' | 'en' | 'fr', string>> | null;
      }
    | null;
  basePrice: number;
  currency?: string | null;
  image?: string | null;
  dietary?: string[] | null;
  translations?: Partial<
    Record<
      'es' | 'en' | 'fr',
      {
        name?: string;
        description?: string;
      }
    >
  > | null;
  rawTextSignals?: {
    esName?: string | null;
    esDescription?: string | null;
  } | null;
}
