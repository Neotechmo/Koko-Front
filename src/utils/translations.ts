export type Language = 'es' | 'en' | 'fr';

export interface Translations {
  header: {
    subtitle: string;
  };
  filters: {
    categoriesTitle: string;
    subcategoryTitle: string;
    subcategoryAll: string;
  };
  categories: {
    todas: string;
    entradas: string;
    principales: string;
    postres: string;
    bebidas: string;
    kokokids: string;
  };
  dietary: {
    todas: string;
    vegetariano: string;
    vegano: string;
    'sin-gluten': string;
  };
  categoryLabels: {
    entradas: string;
    principales: string;
    postres: string;
    bebidas: string;
    kokokids: string;
  };
  dietaryLabels: {
    vegetariano: string;
    vegano: string;
    'sin-gluten': string;
  };
  noResults: string;
  menuItems: {
    [key: string]: {
      name: string;
      description: string;
    };
  };
}

export const translations: Record<Language, Translations> = {
  es: {
    header: {
      subtitle: 'Bistro café & play'
    },
    filters: {
      categoriesTitle: 'Categorías',
      subcategoryTitle: 'Subcategorías',
      subcategoryAll: 'Todas'
    },
    categories: {
      todas: 'Todas',
      entradas: 'Entradas',
      principales: 'Platos Principales',
      postres: 'Monchis',
      bebidas: 'Bebidas',
      kokokids: 'Kokokids'
    },
    dietary: {
      todas: 'Todas las opciones',
      vegetariano: 'Vegetariano',
      vegano: 'Vegano',
      'sin-gluten': 'Sin Gluten'
    },
    categoryLabels: {
      entradas: 'Entrada',
      principales: 'Plato Principal',
      postres: 'Monchis',
      bebidas: 'Bebida',
      kokokids: 'Kokokids'
    },
    dietaryLabels: {
      vegetariano: 'Vegetariano',
      vegano: 'Vegano',
      'sin-gluten': 'Sin Gluten'
    },
    noResults: 'No se encontraron platos con los filtros seleccionados',
    menuItems: {
      '1': {
        name: 'Bruschetta Clásica',
        description: 'Pan tostado con tomate fresco, albahaca y aceite de oliva virgen'
      },
      '2': {
        name: 'Ensalada César',
        description: 'Lechuga romana, crutones, parmesano y aderezo César casero'
      },
      '3': {
        name: 'Salmón a la Parrilla',
        description: 'Filete de salmón fresco con verduras asadas y salsa de limón'
      },
      '4': {
        name: 'Ribeye Premium',
        description: 'Corte de 300g con puré de papas y chimichurri'
      },
      '5': {
        name: 'Pizza Margherita',
        description: 'Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva'
      },
      '6': {
        name: 'Pasta Alfredo con Pollo',
        description: 'Fettuccine en salsa cremosa con pechuga de pollo grillada'
      },
      '7': {
        name: 'Tiramisú',
        description: 'Clásico postre italiano con café, mascarpone y cacao'
      },
      '8': {
        name: 'Lava Cake de Chocolate',
        description: 'Bizcocho de chocolate con centro fundido, servido con helado de vainilla'
      },
      '9': {
        name: 'Panna Cotta',
        description: 'Crema italiana con salsa de frutos rojos'
      },
      '10': {
        name: 'Vino Tinto Reserva',
        description: 'Copa de vino tinto de la casa'
      },
      '11': {
        name: 'Cerveza Artesanal',
        description: 'Cerveza artesanal IPA del grifo'
      },
      '12': {
        name: 'Mojito Clásico',
        description: 'Ron blanco, menta fresca, lima y soda'
      }
    }
  },
  en: {
    header: {
      subtitle: 'Bistro café & play'
    },
    filters: {
      categoriesTitle: 'Categories',
      subcategoryTitle: 'Subcategories',
      subcategoryAll: 'All'
    },
    categories: {
      todas: 'All',
      entradas: 'Appetizers',
      principales: 'Main Courses',
      postres: 'Munchies',
      bebidas: 'Beverages',
      kokokids: 'Kokokids'
    },
    dietary: {
      todas: 'All options',
      vegetariano: 'Vegetarian',
      vegano: 'Vegan',
      'sin-gluten': 'Gluten Free'
    },
    categoryLabels: {
      entradas: 'Appetizer',
      principales: 'Main Course',
      postres: 'Munchies',
      bebidas: 'Beverage',
      kokokids: 'Kokokids'
    },
    dietaryLabels: {
      vegetariano: 'Vegetarian',
      vegano: 'Vegan',
      'sin-gluten': 'Gluten Free'
    },
    noResults: 'No dishes found with the selected filters',
    menuItems: {
      '1': {
        name: 'Classic Bruschetta',
        description: 'Toasted bread with fresh tomato, basil and virgin olive oil'
      },
      '2': {
        name: 'Caesar Salad',
        description: 'Romaine lettuce, croutons, parmesan and homemade Caesar dressing'
      },
      '3': {
        name: 'Grilled Salmon',
        description: 'Fresh salmon fillet with roasted vegetables and lemon sauce'
      },
      '4': {
        name: 'Premium Ribeye',
        description: '300g cut with mashed potatoes and chimichurri'
      },
      '5': {
        name: 'Margherita Pizza',
        description: 'Tomato sauce, fresh mozzarella, basil and olive oil'
      },
      '6': {
        name: 'Chicken Alfredo Pasta',
        description: 'Fettuccine in creamy sauce with grilled chicken breast'
      },
      '7': {
        name: 'Tiramisu',
        description: 'Classic Italian dessert with coffee, mascarpone and cocoa'
      },
      '8': {
        name: 'Chocolate Lava Cake',
        description: 'Chocolate cake with molten center, served with vanilla ice cream'
      },
      '9': {
        name: 'Panna Cotta',
        description: 'Italian cream with berry sauce'
      },
      '10': {
        name: 'Reserve Red Wine',
        description: 'Glass of house red wine'
      },
      '11': {
        name: 'Craft Beer',
        description: 'IPA craft beer on tap'
      },
      '12': {
        name: 'Classic Mojito',
        description: 'White rum, fresh mint, lime and soda'
      }
    }
  },
  fr: {
    header: {
      subtitle: 'Bistro café & play'
    },
    filters: {
      categoriesTitle: 'Catégories',
      subcategoryTitle: 'Sous-catégories',
      subcategoryAll: 'Toutes'
    },
    categories: {
      todas: 'Toutes',
      entradas: 'Entrées',
      principales: 'Plats Principaux',
      postres: 'Monchis',
      bebidas: 'Boissons',
      kokokids: 'Kokokids'
    },
    dietary: {
      todas: 'Toutes les options',
      vegetariano: 'Végétarien',
      vegano: 'Végétalien',
      'sin-gluten': 'Sans Gluten'
    },
    categoryLabels: {
      entradas: 'Entrée',
      principales: 'Plat Principal',
      postres: 'Monchis',
      bebidas: 'Boisson',
      kokokids: 'Kokokids'
    },
    dietaryLabels: {
      vegetariano: 'Végétarien',
      vegano: 'Végétalien',
      'sin-gluten': 'Sans Gluten'
    },
    noResults: 'Aucun plat trouvé avec les filtres sélectionnés',
    menuItems: {
      '1': {
        name: 'Bruschetta Classique',
        description: 'Pain grillé avec tomate fraîche, basilic et huile d\'olive vierge'
      },
      '2': {
        name: 'Salade César',
        description: 'Laitue romaine, croûtons, parmesan et vinaigrette César maison'
      },
      '3': {
        name: 'Saumon Grillé',
        description: 'Filet de saumon frais avec légumes rôtis et sauce au citron'
      },
      '4': {
        name: 'Ribeye Premium',
        description: 'Coupe de 300g avec purée de pommes de terre et chimichurri'
      },
      '5': {
        name: 'Pizza Margherita',
        description: 'Sauce tomate, mozzarella fraîche, basilic et huile d\'olive'
      },
      '6': {
        name: 'Pâtes Alfredo au Poulet',
        description: 'Fettuccine à la sauce crémeuse avec blanc de poulet grillé'
      },
      '7': {
        name: 'Tiramisu',
        description: 'Dessert italien classique au café, mascarpone et cacao'
      },
      '8': {
        name: 'Moelleux au Chocolat',
        description: 'Gâteau au chocolat au cœur fondant, servi avec glace vanille'
      },
      '9': {
        name: 'Panna Cotta',
        description: 'Crème italienne avec sauce aux fruits rouges'
      },
      '10': {
        name: 'Vin Rouge Réserve',
        description: 'Verre de vin rouge de la maison'
      },
      '11': {
        name: 'Bière Artisanale',
        description: 'Bière artisanale IPA à la pression'
      },
      '12': {
        name: 'Mojito Classique',
        description: 'Rhum blanc, menthe fraîche, citron vert et soda'
      }
    }
  }
};
