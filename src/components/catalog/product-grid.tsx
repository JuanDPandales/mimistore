import { useEffect, useRef } from "react";
import { ProductCard } from "./product-card";
import { ProductCardSkeleton } from "./skeletons/product-card-skeleton";
import { ProductGridSkeleton } from "./skeletons/product-grid-skeleton";
import type { Product } from "@/types";

interface ProductGridProps {
  products: Product[];
  totalCount: number;
  isLoading: boolean;
  hasMore: boolean;
  hasActiveFilters: boolean;
  onAddToCart: (product: Product) => void;
  onResetFilters: () => void;
  onLoadMore: () => void;
}

export function ProductGrid({
  products,
  totalCount,
  isLoading,
  hasMore,
  hasActiveFilters,
  onAddToCart,
  onResetFilters,
  onLoadMore,
}: ProductGridProps) {
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || !hasMore) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onLoadMore();
      },
      { rootMargin: "200px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasMore, onLoadMore]);

  if (isLoading) {
    return <ProductGridSkeleton count={6} />;
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-80 text-center">
        <p className="text-var(--color-earth-medium) mb-2">
          No encontramos productos con esos filtros.
        </p>
        {hasActiveFilters && (
          <button
            onClick={onResetFilters}
            className="text-sm text-var(--color-earth-warm) underline underline-offset-4 hover:no-underline transition-all"
          >
            Limpiar filtros
          </button>
        )}
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      <p className="text-center text-xs text-var(--color-earth-light) mt-8">
        {products.length} de {totalCount} productos
      </p>

      {/* Sentinel for infinite scroll */}
      {hasMore && (
        <div ref={sentinelRef} className="pt-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-8 opacity-70">
            <ProductCardSkeleton />
            <ProductCardSkeleton />
            <ProductCardSkeleton />
          </div>
        </div>
      )}
    </div>
  );
}
