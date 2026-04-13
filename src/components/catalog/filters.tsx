import { useState, useEffect } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import type { FilterOptions } from "@/types";

interface FiltersProps {
  categories: string[];
  filters: FilterOptions;
  onSearchChange: (q: string) => void;
  onCategoryToggle: (cat: string) => void;
  onPriceChange: (min: number, max: number) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  /** Oculta el encabezado duplicado cuando el panel vive dentro del drawer móvil */
  embeddedInDrawer?: boolean;
}

export function Filters({
  categories,
  filters,
  onSearchChange,
  onCategoryToggle,
  onPriceChange,
  onReset,
  hasActiveFilters,
  embeddedInDrawer = false,
}: FiltersProps) {
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 2500]);

  const handlePriceChange = (values: number[]) => {
    const [min, max] = values as [number, number];
    setPriceRange([min, max]);
    onPriceChange(min, max);
  };

  useEffect(() => {
    setPriceRange([
      filters.priceRange.min,
      filters.priceRange.max,
    ] as [number, number]);
  }, [filters.priceRange.min, filters.priceRange.max]);

  return (
    <aside
      className={`space-y-6 ${embeddedInDrawer ? "bg-transparent p-0" : "rounded-md border border-border bg-white p-5"}`}
    >
      {!embeddedInDrawer && (
        <>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-var(--color-earth-warm)" />
              <span className="text-sm font-serif font-bold text-var(--color-text-heading)">
                Filtros
              </span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onReset}
                className="flex items-center gap-1 text-xs text-var(--color-earth-light) hover:text-(--color-text-heading) transition-colors duration-300 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                Limpiar
              </button>
            )}
          </div>
          <div className="divider" />
        </>
      )}

      {/* Search */}
      <div className="space-y-2">
        <label className="text-xs font-medium text-var(--color-text-heading) tracking-wide uppercase">
          Buscar
        </label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-var(--color-earth-light)" />
          <Input
            placeholder="Nombre o descripción..."
            value={filters.searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-2.5">
        <label className="text-xs font-medium text-var(--color-text-heading) tracking-wide uppercase">
          Categorías
        </label>
        <div className="space-y-1.5 max-h-64 overflow-y-auto pr-1">
          {categories.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 py-1 cursor-pointer group"
            >
              <Checkbox
                checked={filters.selectedCategories.includes(cat)}
                onCheckedChange={() => onCategoryToggle(cat)}
              />
              <span className="text-[13px] text-var(--color-earth-medium) group-hover:text-(--color-text-heading) transition-colors duration-300">
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div className="space-y-3">
        <label className="text-xs font-medium text-var(--color-text-heading) tracking-wide uppercase">
          Precio
        </label>
        <Slider
          min={0}
          max={2500}
          step={10}
          value={priceRange}
          onValueChange={handlePriceChange}
        />
        <div className="flex items-center justify-between text-xs">
          <span className="text-var(--color-earth-medium) font-medium">
            ${priceRange[0]}
          </span>
          <span className="text-var(--color-earth-medium) font-medium">
            ${priceRange[1]}
          </span>
        </div>
      </div>
    </aside>
  );
}
