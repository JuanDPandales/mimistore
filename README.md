# Mimi Store

E-commerce landing page con diseño **Artisanal Minimalism** — paleta tierra, tipografía editorial y componentes funcionales.

## Setup

```bash
# Requisitos: Node.js 20+ y pnpm
pnpm install
pnpm dev          # http://localhost:5173
pnpm build        # Producción en dist/
pnpm preview      # Previsualizar build
```

## Stack

| Herramienta | Versión | Uso |
|---|---|---|
| React | 19 | UI |
| TypeScript | 6 | Tipado estricto |
| Vite | 8 | Bundler y dev server |
| Tailwind CSS | 4 | Estilos (vía `@tailwindcss/vite`) |
| Radix UI | — | Primitivos accesibles (checkbox, slider, dialog) |
| Lucide | — | Iconografía |
| Sonner | — | Notificaciones toast |

## Estructura del proyecto

```
src/
├── components/
│   ├── ui/                 # Primitivos de diseño (button, input, checkbox, slider, dialog, skeleton)
│   ├── layout/             # Marco global de la app
│   │   ├── header.tsx      # Navegación sticky y carrito
│   │   └── footer.tsx      # Pie de página
│   ├── landing/            # Bloques de la home “editorial”
│   │   ├── hero-section.tsx
│   │   └── testimonials.tsx
│   ├── cart/               # Dominio carrito
│   │   └── cart-sidebar.tsx
│   └── catalog/            # Dominio catálogo (filtros, grid, sección compuesta)
│       ├── catalog-section.tsx
│       ├── featured-categories.tsx
│       ├── filters.tsx
│       ├── product-card.tsx
│       ├── product-grid.tsx
│       └── skeletons/      # Placeholders de carga del catálogo
├── hooks/
│   ├── use-cart.ts
│   ├── use-filters.ts
│   ├── use-infinite-scroll.ts
│   └── use-media-query.ts  # Drawer de filtros solo en viewport < lg
├── services/
│   └── product-service.ts # Consumo de API REST externa
├── types/
│   └── index.ts           # Interfaces compartidas
├── lib/
│   └── utils.ts           # cn() para class merging
├── pages/
│   └── home.tsx           # Página principal (composición de secciones)
├── App.tsx                # Root con Toaster
├── main.tsx               # Entry point
└── index.css              # Tema Tailwind: paleta, tipografía, animaciones
```

## Decisiones técnicas

### Diseño: Artisanal Minimalism

Se eligió una filosofía Japandi + Slow Commerce que prioriza legibilidad y calma visual:

- **Paleta tierra** con 5 niveles de jerarquía cromática (`text-heading` → `earth-dark` → `earth-medium` → `earth-warm` → `earth-light`), evitando negro puro para que todo se sienta integrado.
- **Tipografía dual**: Merriweather (serif) para títulos y Poppins (sans-serif) para cuerpo. El contraste tipográfico crea jerarquía sin depender de color.
- **Bordes finos (1px)** en vez de sombras agresivas. Dividers con gradiente que se desvanece en los extremos.
- **Transiciones de 300ms** ease-out en hover. Sin animaciones bounce ni scale exagerados.

### API externa en vez de mock

Los productos y categorías se consumen de `api.fake-rest.refine.dev`. Las categorías se cachean en memoria para evitar peticiones duplicadas. Las imágenes usan `picsum.photos/id/{product_id}/500/500` con fallback a `picsum.photos/seed/{id}` si el ID no existe.

### Infinite scroll en vez de paginación

Se implementó carga progresiva con `IntersectionObserver` y un sentinel invisible al final del grid. Razones:

- Más natural en catálogos grandes (150 productos).
- El sidebar de filtros es sticky y queda visible mientras el usuario scrollea.
- `rootMargin: 200px` pre-carga antes de llegar al final para que se sienta fluido.
- Al cambiar filtros, el conteo visible se resetea a 12.

### Sidebar sticky con `self-start`

El panel de filtros usa `sticky top-20` y el grid contenedor `items-start`. Sin esto, el aside se estiraría al 100% de la altura del grid de productos.

### Material truncado en cards

Algunos productos de la API tienen textos de material muy largos (ingredientes de cosméticos, por ejemplo). Se muestra solo el primer componente antes de la primera coma, truncado a 24 caracteres.

### Componentes UI mínimos

Solo se incluyen los primitivos de Radix que realmente se usan (checkbox, slider, slot). No se instaló la suite completa de shadcn/ui para mantener el bundle ligero (~299 KB gzipped ~92 KB).

### Carrito en localStorage

El estado del carrito persiste entre sesiones usando `localStorage`. Se usa un flag `isHydrated` para evitar escribir el estado inicial vacío sobre datos guardados.

## Mejoras futuras

- **Búsqueda con debounce**: actualmente filtra en cada keystroke. Un `useDeferredValue` o debounce de 300ms mejoraría el rendimiento con datasets más grandes.
- **Página de detalle de producto**: ruta `/product/:id` con galería de imágenes, descripción completa y productos relacionados.
- **Filtros en URL (nuqs)**: persistir filtros y scroll position en query params para compartir links y navegar con back/forward.
- **Caché de productos**: guardar en `sessionStorage` o React Query para evitar refetch al volver a la página.
- **Tests**: tests unitarios para los hooks (`useCart`, `useFilters`, `useInfiniteScroll`) con Vitest y tests de integración para el flujo de compra.
- **Accesibilidad**: auditar con axe-core, añadir `aria-live` al grid cuando se cargan más productos, focus management en el cart sidebar.
- **Mejor manejo para el uso de las APIs**: Inclur las rutas de las API dentro de un archivo .env.
- **i18n**: la UI está en español pero podría internacionalizarse con una solución como `react-intl` o archivos JSON de traducciones.
