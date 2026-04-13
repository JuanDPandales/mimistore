import { useState, useCallback, useMemo } from "react";
import type { Product, FilterOptions } from "@/types";

export function useFilters(products: Product[]) {
  const [filters, setFilters] = useState<FilterOptions>({
    searchQuery: "",
    selectedCategories: [],
    priceRange: { min: 0, max: 2500 },
  });

  const setSearchQuery = useCallback((q: string) => {
    setFilters((f) => ({ ...f, searchQuery: q.toLowerCase() }));
  }, []);

  const toggleCategory = useCallback((cat: string) => {
    setFilters((f) => ({
      ...f,
      selectedCategories: f.selectedCategories.includes(cat)
        ? f.selectedCategories.filter((c) => c !== cat)
        : [...f.selectedCategories, cat],
    }));
  }, []);

  const setPriceRange = useCallback((min: number, max: number) => {
    setFilters((f) => ({ ...f, priceRange: { min, max } }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      searchQuery: "",
      selectedCategories: [],
      priceRange: { min: 0, max: 2500 },
    });
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (
        filters.searchQuery &&
        !p.name.toLowerCase().includes(filters.searchQuery) &&
        !p.description?.toLowerCase().includes(filters.searchQuery)
      )
        return false;

      if (
        filters.selectedCategories.length > 0 &&
        !filters.selectedCategories.includes(p.category)
      )
        return false;

      if (p.price < filters.priceRange.min || p.price > filters.priceRange.max)
        return false;

      return true;
    });
  }, [products, filters]);

  return {
    filters,
    filteredProducts,
    setSearchQuery,
    toggleCategory,
    setPriceRange,
    resetFilters,
  };
}
