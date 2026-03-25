import { useState } from 'react';
import { MenuFilters } from './components/MenuFilters';
import { MenuGrid } from './components/MenuGrid';
import { LanguageSelector } from './components/LanguageSelector';
import { type Language, translations } from './utils/translations';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'entradas' | 'principales' | 'postres' | 'bebidas';
  dietary: string[];
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Bruschetta Clásica',
    description: 'Pan tostado con tomate fresco, albahaca y aceite de oliva virgen',
    price: 8.50,
    image: 'https://images.unsplash.com/photo-1558679582-4d81ce75993a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicnVzY2hldHRhJTIwYXBwZXRpemVyJTIwZm9vZHxlbnwxfHx8fDE3NzAyNjQzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'entradas',
    dietary: ['vegetariano']
  },
  {
    id: '2',
    name: 'Ensalada César',
    description: 'Lechuga romana, crutones, parmesano y aderezo César casero',
    price: 12.00,
    image: 'https://images.unsplash.com/photo-1739436776460-35f309e3f887?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWVzYXIlMjBzYWxhZCUyMGZyZXNofGVufDF8fHx8MTc3MDMyNDA1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'entradas',
    dietary: ['vegetariano']
  },
  {
    id: '3',
    name: 'Salmón a la Parrilla',
    description: 'Filete de salmón fresco con verduras asadas y salsa de limón',
    price: 24.00,
    image: 'https://images.unsplash.com/photo-1580959375944-abd7e991f971?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmlsbGVkJTIwc2FsbW9uJTIwZGlubmVyfGVufDF8fHx8MTc3MDMxMTc5Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'principales',
    dietary: ['sin-gluten']
  },
  {
    id: '4',
    name: 'Ribeye Premium',
    description: 'Corte de 300g con puré de papas y chimichurri',
    price: 32.00,
    image: 'https://images.unsplash.com/photo-1551390530-f96aa2090916?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyaWJleWUlMjBzdGVhayUyMG1lYWx8ZW58MXx8fHwxNzcwMzM3ODAzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'principales',
    dietary: ['sin-gluten']
  },
  {
    id: '5',
    name: 'Pizza Margherita',
    description: 'Salsa de tomate, mozzarella fresca, albahaca y aceite de oliva',
    price: 16.00,
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJnaGVyaXRhJTIwcGl6emF8ZW58MXx8fHwxNzcwMjE5NTc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'principales',
    dietary: ['vegetariano']
  },
  {
    id: '6',
    name: 'Pasta Alfredo con Pollo',
    description: 'Fettuccine en salsa cremosa con pechuga de pollo grillada',
    price: 18.00,
    image: 'https://images.unsplash.com/photo-1638890763825-e20495f6b819?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwcGFzdGElMjBkaXNofGVufDF8fHx8MTc3MDMxMzk3OHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'principales',
    dietary: []
  },
  {
    id: '7',
    name: 'Tiramisú',
    description: 'Clásico postre italiano con café, mascarpone y cacao',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1714385905983-6f8e06fffae1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0aXJhbWlzdSUyMGRlc3NlcnR8ZW58MXx8fHwxNzcwMjY0NTkzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'postres',
    dietary: ['vegetariano']
  },
  {
    id: '8',
    name: 'Lava Cake de Chocolate',
    description: 'Bizcocho de chocolate con centro fundido, servido con helado de vainilla',
    price: 9.50,
    image: 'https://images.unsplash.com/photo-1673551490812-eaee2e9bf0ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaG9jb2xhdGUlMjBsYXZhJTIwY2FrZXxlbnwxfHx8fDE3NzAyMzgyOTR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'postres',
    dietary: ['vegetariano']
  },
  {
    id: '9',
    name: 'Panna Cotta',
    description: 'Crema italiana con salsa de frutos rojos',
    price: 7.50,
    image: 'https://images.unsplash.com/photo-1603236268617-d023914d9416?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5uYSUyMGNvdHRhJTIwZGVzc2VydHxlbnwxfHx8fDE3NzAzMzc4MDR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'postres',
    dietary: ['vegetariano', 'sin-gluten']
  },
  {
    id: '10',
    name: 'Vino Tinto Reserva',
    description: 'Copa de vino tinto de la casa',
    price: 8.00,
    image: 'https://images.unsplash.com/photo-1630369160812-26c7604cbd8c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWQlMjB3aW5lJTIwZ2xhc3N8ZW58MXx8fHwxNzcwMzM3ODA1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'bebidas',
    dietary: ['vegetariano', 'vegano', 'sin-gluten']
  },
  {
    id: '11',
    name: 'Cerveza Artesanal',
    description: 'Cerveza artesanal IPA del grifo',
    price: 6.50,
    image: 'https://images.unsplash.com/photo-1643307282439-08cb542c6edf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMGJlZXIlMjBnbGFzc3xlbnwxfHx8fDE3NzAzMzc4MDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'bebidas',
    dietary: ['vegano']
  },
  {
    id: '12',
    name: 'Mojito Clásico',
    description: 'Ron blanco, menta fresca, lima y soda',
    price: 10.00,
    image: 'https://images.unsplash.com/photo-1724155331840-263a0454d8bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2ppdG8lMjBjb2NrdGFpbCUyMGRyaW5rfGVufDF8fHx8MTc3MDI4ODE5OHww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'bebidas',
    dietary: ['vegano', 'sin-gluten']
  }
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [selectedDietary, setSelectedDietary] = useState<string>('todas');
  const [language, setLanguage] = useState<Language>('es');

  const t = translations[language];

  const filteredItems = menuItems.filter(item => {
    const categoryMatch = selectedCategory === 'todas' || item.category === selectedCategory;
    const dietaryMatch = selectedDietary === 'todas' || item.dietary.includes(selectedDietary);
    return categoryMatch && dietaryMatch;
  });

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
          selectedDietary={selectedDietary}
          onCategoryChange={setSelectedCategory}
          onDietaryChange={setSelectedDietary}
          language={language}
        />

        <MenuGrid items={filteredItems} language={language} />
      </main>
    </div>
  );
}