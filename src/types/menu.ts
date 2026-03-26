export type MenuCategory = 'entradas' | 'principales' | 'postres' | 'bebidas';
export type DietaryOption = 'vegetariano' | 'vegano' | 'sin-gluten';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  dietary: DietaryOption[];
  currency: string;
}

export interface BackendMenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image?: string | null;
  category: MenuCategory;
  dietary?: string[] | null;
}

export interface BackendCatalogItem {
  slug: string;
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
}
