export type Language = 'es' | 'en' | 'fr';

export interface Translations {
  header: {
    subtitle: string;
  };
  theme: {
    system: string;
    light: string;
    dark: string;
    useSystem: string;
    lightMode: string;
    darkMode: string;
  };
  cart: {
    title: string;
    openCart: string;
    addToCart: string;
    itemCount: (count: number) => string;
    empty: string;
    emptyHint: string;
    subtotal: string;
    total: string;
    goToCheckout: string;
  };
  checkout: {
    title: string;
    backToMenu: string;
    customerTitle: string;
    fulfillmentTitle: string;
    summaryTitle: string;
    pickup: string;
    pickupHint: string;
    delivery: string;
    deliveryHint: string;
    payButton: string;
    redirecting: string;
    deliveryFee: string;
    completeCustomer: string;
    completeAddress: string;
    emptyCartGuard: string;
    submitError: string;
    missingCheckoutUrl: string;
    errorHint: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      line1: string;
      line2: string;
      city: string;
      state: string;
      postalCode: string;
      reference: string;
    };
    placeholders: {
      name: string;
      email: string;
      phone: string;
      line1: string;
      line2: string;
      city: string;
      state: string;
      postalCode: string;
      reference: string;
    };
  };
  checkoutResult: {
    title: string;
    loading: string;
    paidTitle: string;
    paidDescription: string;
    pendingTitle: string;
    pendingDescription: string;
    failedTitle: string;
    failedDescription: string;
    errorTitle: string;
    missingOrder: string;
    statusError: string;
    orderNumber: string;
    paymentStatus: string;
    backHome: string;
    refresh: string;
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
    theme: {
      system: 'Sistema',
      light: 'Claro',
      dark: 'Oscuro',
      useSystem: 'Usar colores del sistema',
      lightMode: 'Modo claro',
      darkMode: 'Modo oscuro'
    },
    cart: {
      title: 'Tu carrito',
      openCart: 'Carrito',
      addToCart: 'Agregar',
      itemCount: (count) => `${count} producto${count === 1 ? '' : 's'}`,
      empty: 'Tu carrito está vacío',
      emptyHint: 'Agrega algo del menú para empezar tu pedido.',
      subtotal: 'Subtotal',
      total: 'Total',
      goToCheckout: 'Continuar al pago'
    },
    checkout: {
      title: 'Checkout y pago',
      backToMenu: 'Volver al menú',
      customerTitle: 'Tus datos',
      fulfillmentTitle: 'Cómo quieres recibir tu pedido',
      summaryTitle: 'Resumen del pedido',
      pickup: 'Recoger en sucursal',
      pickupHint: 'Sin costo de envío.',
      delivery: 'Envío a domicilio',
      deliveryHint: 'Agrega tu dirección para cotizar.',
      payButton: 'Continuar con Mercado Pago',
      redirecting: 'Redirigiendo a Mercado Pago...',
      deliveryFee: 'Envío',
      completeCustomer: 'Completa nombre, correo y teléfono para continuar.',
      completeAddress: 'Completa la dirección de entrega para continuar.',
      emptyCartGuard: 'No hay productos en tu carrito todavía.',
      submitError: 'No se pudo iniciar el pago.',
      missingCheckoutUrl: 'Mercado Pago no devolvió una URL válida para continuar el pago.',
      errorHint: 'Verifica que el backend esté arriba y que Vite pueda acceder a la API local.',
      fields: {
        name: 'Nombre',
        email: 'Correo',
        phone: 'Teléfono',
        line1: 'Calle y número',
        line2: 'Interior / departamento',
        city: 'Ciudad',
        state: 'Estado',
        postalCode: 'Código postal',
        reference: 'Referencias'
      },
      placeholders: {
        name: 'Alex Taco',
        email: 'alex@example.com',
        phone: '9999999999',
        line1: 'Calle 1 #123',
        line2: 'Depto 2',
        city: 'Mérida',
        state: 'Yucatán',
        postalCode: '97000',
        reference: 'Frente al parque'
      }
    },
    checkoutResult: {
      title: 'Estado de tu pedido',
      loading: 'Consultando el estado de tu pago...',
      paidTitle: 'Pago confirmado',
      paidDescription: 'Tu orden ya quedó registrada y marcada como pagada.',
      pendingTitle: 'Pago pendiente',
      pendingDescription: 'Tu pago todavía se está confirmando. Esta pantalla se actualiza sola.',
      failedTitle: 'Pago no confirmado',
      failedDescription: 'La orden existe, pero el pago no quedó confirmado todavía.',
      errorTitle: 'No pudimos consultar tu pedido',
      missingOrder: 'No encontramos un identificador de orden para consultar el pago.',
      statusError: 'No se pudo consultar el estado del pago.',
      orderNumber: 'Orden',
      paymentStatus: 'Estado del pago',
      backHome: 'Volver al menú',
      refresh: 'Actualizar estado'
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
    theme: {
      system: 'System',
      light: 'Light',
      dark: 'Dark',
      useSystem: 'Use system colors',
      lightMode: 'Light mode',
      darkMode: 'Dark mode'
    },
    cart: {
      title: 'Your cart',
      openCart: 'Cart',
      addToCart: 'Add',
      itemCount: (count) => `${count} item${count === 1 ? '' : 's'}`,
      empty: 'Your cart is empty',
      emptyHint: 'Add something from the menu to start your order.',
      subtotal: 'Subtotal',
      total: 'Total',
      goToCheckout: 'Continue to checkout'
    },
    checkout: {
      title: 'Checkout and payment',
      backToMenu: 'Back to menu',
      customerTitle: 'Your details',
      fulfillmentTitle: 'How do you want to receive your order?',
      summaryTitle: 'Order summary',
      pickup: 'Pick up in store',
      pickupHint: 'No delivery fee.',
      delivery: 'Delivery',
      deliveryHint: 'Add your address to get a quote.',
      payButton: 'Continue with Mercado Pago',
      redirecting: 'Redirecting to Mercado Pago...',
      deliveryFee: 'Delivery',
      completeCustomer: 'Please complete name, email and phone before continuing.',
      completeAddress: 'Please complete the delivery address before continuing.',
      emptyCartGuard: 'There are no products in your cart yet.',
      submitError: 'Could not start the payment flow.',
      missingCheckoutUrl: 'Mercado Pago did not return a valid checkout URL.',
      errorHint: 'Check that the backend is running and Vite can reach the local API.',
      fields: {
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        line1: 'Street and number',
        line2: 'Apartment / suite',
        city: 'City',
        state: 'State',
        postalCode: 'Postal code',
        reference: 'Reference'
      },
      placeholders: {
        name: 'Alex Taco',
        email: 'alex@example.com',
        phone: '9999999999',
        line1: 'Street 1 #123',
        line2: 'Apt 2',
        city: 'Merida',
        state: 'Yucatan',
        postalCode: '97000',
        reference: 'In front of the park'
      }
    },
    checkoutResult: {
      title: 'Your order status',
      loading: 'Checking your payment status...',
      paidTitle: 'Payment confirmed',
      paidDescription: 'Your order is now registered and marked as paid.',
      pendingTitle: 'Payment pending',
      pendingDescription: 'Your payment is still being confirmed. This screen refreshes automatically.',
      failedTitle: 'Payment not confirmed',
      failedDescription: 'The order exists, but the payment has not been confirmed yet.',
      errorTitle: 'We could not check your order',
      missingOrder: 'We could not find an order identifier to check the payment.',
      statusError: 'Could not check the payment status.',
      orderNumber: 'Order',
      paymentStatus: 'Payment status',
      backHome: 'Back to menu',
      refresh: 'Refresh status'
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
    theme: {
      system: 'Système',
      light: 'Clair',
      dark: 'Sombre',
      useSystem: 'Utiliser les couleurs du système',
      lightMode: 'Mode clair',
      darkMode: 'Mode sombre'
    },
    cart: {
      title: 'Votre panier',
      openCart: 'Panier',
      addToCart: 'Ajouter',
      itemCount: (count) => `${count} article${count === 1 ? '' : 's'}`,
      empty: 'Votre panier est vide',
      emptyHint: 'Ajoutez quelque chose du menu pour commencer votre commande.',
      subtotal: 'Sous-total',
      total: 'Total',
      goToCheckout: 'Passer au paiement'
    },
    checkout: {
      title: 'Validation et paiement',
      backToMenu: 'Retour au menu',
      customerTitle: 'Vos informations',
      fulfillmentTitle: 'Comment souhaitez-vous recevoir votre commande ?',
      summaryTitle: 'Résumé de la commande',
      pickup: 'Retrait sur place',
      pickupHint: 'Sans frais de livraison.',
      delivery: 'Livraison',
      deliveryHint: 'Ajoutez votre adresse pour obtenir le montant.',
      payButton: 'Continuer avec Mercado Pago',
      redirecting: 'Redirection vers Mercado Pago...',
      deliveryFee: 'Livraison',
      completeCustomer: 'Complétez nom, e-mail et téléphone avant de continuer.',
      completeAddress: 'Complétez l’adresse de livraison avant de continuer.',
      emptyCartGuard: 'Il n’y a pas encore de produits dans votre panier.',
      submitError: 'Impossible de démarrer le paiement.',
      missingCheckoutUrl: 'Mercado Pago n’a pas renvoyé d’URL valide pour poursuivre le paiement.',
      errorHint: 'Vérifiez que le backend fonctionne et que Vite peut joindre l’API locale.',
      fields: {
        name: 'Nom',
        email: 'E-mail',
        phone: 'Téléphone',
        line1: 'Rue et numéro',
        line2: 'Appartement / complément',
        city: 'Ville',
        state: 'État',
        postalCode: 'Code postal',
        reference: 'Référence'
      },
      placeholders: {
        name: 'Alex Taco',
        email: 'alex@example.com',
        phone: '9999999999',
        line1: 'Rue 1 #123',
        line2: 'Appt 2',
        city: 'Mérida',
        state: 'Yucatán',
        postalCode: '97000',
        reference: 'En face du parc'
      }
    },
    checkoutResult: {
      title: 'Statut de votre commande',
      loading: 'Vérification du statut du paiement...',
      paidTitle: 'Paiement confirmé',
      paidDescription: 'Votre commande est enregistrée et marquée comme payée.',
      pendingTitle: 'Paiement en attente',
      pendingDescription: 'Votre paiement est encore en cours de confirmation. Cet écran se met à jour automatiquement.',
      failedTitle: 'Paiement non confirmé',
      failedDescription: 'La commande existe, mais le paiement n’est pas encore confirmé.',
      errorTitle: 'Impossible de vérifier votre commande',
      missingOrder: 'Aucun identifiant de commande trouvé pour vérifier le paiement.',
      statusError: 'Impossible de vérifier le statut du paiement.',
      orderNumber: 'Commande',
      paymentStatus: 'Statut du paiement',
      backHome: 'Retour au menu',
      refresh: 'Actualiser'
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
