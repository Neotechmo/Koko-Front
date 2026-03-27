# Koko-Front

Frontend del menú digital de **Kokomonch** — bistro café & play. Permite a los clientes explorar el catálogo de platillos en tiempo real, filtrar por categoría y subcategoría, y cambiar el idioma entre español, inglés y francés.

## Stack

| Herramienta | Uso |
|---|---|
| React 18 + TypeScript | UI y lógica |
| Vite | Bundler y dev server |
| Tailwind CSS v4 | Estilos |
| Lucide React | Iconos |
| Fredoka (Google Fonts) | Tipografía |
| React Router DOM | Routing (BrowserRouter) |

## Estructura del proyecto

```
src/
├── App.tsx                      # Componente raíz — estado global, fetching, layout
├── main.tsx                     # Entry point, BrowserRouter
├── styles/global.css            # Variables CSS, Tailwind, scrollbar-hide
│
├── components/
│   ├── MenuCard.tsx             # Card individual de un platillo
│   ├── MenuFilters.tsx          # Filtros de categoría y subcategoría (pills)
│   ├── MenuGrid.tsx             # Grid responsivo de cards
│   ├── LanguageSelector.tsx     # Dropdown de idioma (ES / EN / FR)
│   └── figma/
│       └── ImageWithFallback.tsx  # <img> con fallback SVG si falla la carga
│
├── services/
│   └── menu.ts                  # fetchMenuItems() + normalización del backend
│
├── types/
│   └── menu.ts                  # Interfaces: MenuItem, MenuCategory, BackendCatalogItem, etc.
│
└── utils/
    └── translations.ts          # Traducciones ES / EN / FR y tipo Language
```

## Conexión con el backend

El dev server de Vite proxea `/api` → `http://localhost:3000` para evitar CORS en local.

```
GET /api/menu/catalog/items   →   devuelve BackendCatalogItem[]
```

La capa de normalización en `services/menu.ts` mapea la respuesta del backend al tipo interno `MenuItem`, resuelve categorías y subcategorías a partir de `sectionSlug`, aplica las traducciones correctas según el idioma activo, y ordena los ítems según el orden canónico del menú.

Para exponer el frontend a través de ngrok, el servidor ya tiene `allowedHosts: [".ngrok-free.app"]` configurado.

### Variable de entorno

| Variable | Default | Descripción |
|---|---|---|
| `VITE_API_BASE_URL` | `/api` | Base URL del backend |

## Desarrollo local

```bash
npm install
npm run dev
```

El sitio corre en `http://localhost:5173` por defecto.

## Idiomas soportados

- 🇪🇸 Español (`es`) — idioma por defecto
- 🇬🇧 English (`en`)
- 🇫🇷 Français (`fr`)

El cambio de idioma recarga el catálogo completo desde el backend para obtener los nombres y descripciones de los platillos en el idioma correcto.

## Categorías del menú

El menú está organizado en las siguientes categorías (en orden de aparición):

`Desayunos` · `Sandwiches` · `Waffles` · `Crepas` · `Ensaladas` · `Sopitas` · `Burritos` · `Takokos` · `Monchis` · `Bebidas` · `Kokokids`

Dentro de cada categoría pueden existir subcategorías (ej. Crepa Dulce / Crepa Salada, Bebidas Frías / Bebidas Calientes).

## Paleta de colores

| Token | Valor | Uso |
|---|---|---|
| Principal | `#E3BFFF` | Header, acentos |
| Texto destacado | `#FFF8BF` | Títulos en header, precio en card, filtro activo |
| Fondo de página | `#f9f5ff` | Fondo general |
| Texto sobre fondo | `#6b21a8` / `#7c3aed` | Texto en badges y pills activos |

Tipografía: **Fredoka** (Google Fonts), redondeada y apropiada para el tono del lugar.
