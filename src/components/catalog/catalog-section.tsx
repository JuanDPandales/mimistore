import { useState, useEffect } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { FeaturedCategories } from "./featured-categories";
import { FeaturedCategoriesSkeleton } from "./skeletons/featured-categories-skeleton";
import { Filters } from "./filters";
import { FiltersSkeleton } from "./skeletons/filters-skeleton";
import { ProductGrid } from "./product-grid";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Product, FilterOptions } from "@/types";

interface CatalogSectionProps {
  categories: string[];
  filters: FilterOptions;
  visibleProducts: Product[];
  totalCount: number;
  isLoading: boolean;
  hasMore: boolean;
  hasActiveFilters: boolean;
  onSearchChange: (q: string) => void;
  onCategoryToggle: (cat: string) => void;
  onPriceChange: (min: number, max: number) => void;
  onResetFilters: () => void;
  onAddToCart: (product: Product) => void;
  onLoadMore: () => void;
}

export function CatalogSection({
  categories,
  filters,
  visibleProducts,
  totalCount,
  isLoading,
  hasMore,
  hasActiveFilters,
  onSearchChange,
  onCategoryToggle,
  onPriceChange,
  onResetFilters,
  onAddToCart,
  onLoadMore,
}: CatalogSectionProps) {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const isLg = useMediaQuery("(min-width: 1024px)");

  useEffect(() => {
    if (isLg) setFiltersOpen(false);
  }, [isLg]);

  return (
    <section id="products" className="container-app py-12 lg:py-16">
      <div className="mb-2">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-var(--color-earth-warm) mb-4">
          Catálogo
        </p>
        <h2 className="text-3xl md:text-4xl mb-8">Explorar productos</h2>
      </div>

      {isLoading ? (
        <FeaturedCategoriesSkeleton />
      ) : (
        <FeaturedCategories
          categories={categories}
          selected={filters.selectedCategories}
          onToggle={onCategoryToggle}
        />
      )}

      {!isLoading && (
        <div className="mb-6 lg:hidden">
          <Button
            type="button"
            variant="outline"
            className="w-full justify-center gap-2 border-var(--color-earth-light)/40 text-var(--color-text-heading) hover:border-(--color-earth-warm) hover:bg-var(--color-earth-warm)/5"
            onClick={() => setFiltersOpen(true)}
          >
            <SlidersHorizontal className="size-4 shrink-0 text-var(--color-earth-warm)" />
            Filtros
            {hasActiveFilters ? (
              <span className="ml-0.5 flex size-2 rounded-full bg-var(--color-earth-warm)" />
            ) : null}
          </Button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 lg:gap-10 items-start">
        {isLoading ? (
          <FiltersSkeleton className="hidden lg:block lg:sticky lg:top-20" />
        ) : (
          <div className="hidden lg:block lg:sticky lg:top-20">
            <Filters
              categories={categories}
              filters={filters}
              onSearchChange={onSearchChange}
              onCategoryToggle={onCategoryToggle}
              onPriceChange={onPriceChange}
              onReset={onResetFilters}
              hasActiveFilters={hasActiveFilters}
            />
          </div>
        )}

        <ProductGrid
          products={visibleProducts}
          totalCount={totalCount}
          isLoading={isLoading}
          hasMore={hasMore}
          hasActiveFilters={hasActiveFilters}
          onAddToCart={onAddToCart}
          onResetFilters={onResetFilters}
          onLoadMore={onLoadMore}
        />
      </div>

      {!isLg && (
        <Dialog open={filtersOpen} onOpenChange={setFiltersOpen}>
          <DialogContent
            showClose={false}
            side="right"
            className="max-w-[min(100%,22rem)] border-var(--color-gray-light)/80 bg-secondary sm:max-w-sm"
            onOpenAutoFocus={(e) => e.preventDefault()}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/80 bg-secondary px-5 py-4">
              <DialogTitle className="font-serif text-base">
                Filtros
              </DialogTitle>
              <div className="flex items-center gap-1">
                {hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={onResetFilters}
                    className="text-xs text-var(--color-earth-light) transition-colors hover:text-var(--color-text-heading)"
                  >
                    Limpiar
                  </button>
                ) : null}
                <DialogClose
                  className="inline-flex size-9 items-center justify-center rounded-md text-var(--color-earth-medium) transition-colors hover:bg-secondary hover:text-var(--color-text-heading) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Cerrar filtros"
                >
                  <X className="size-4" />
                </DialogClose>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-secondary px-5 py-4">
              <Filters
                categories={categories}
                filters={filters}
                onSearchChange={onSearchChange}
                onCategoryToggle={onCategoryToggle}
                onPriceChange={onPriceChange}
                onReset={onResetFilters}
                hasActiveFilters={hasActiveFilters}
                embeddedInDrawer
              />
            </div>

            <div className="shrink-0 border-t border-border/80 bg-secondary px-5 py-4">
              <Button
                type="button"
                className="w-full bg-var(--color-text-heading) text-white hover:bg-var(--color-earth-dark)"
                onClick={() => setFiltersOpen(false)}
              >
                Listo
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </section>
  );
}
