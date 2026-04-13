import { Plus } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

function formatMaterial(raw: string): string {
  const first = raw.split(",")[0].trim();
  return first.length > 24 ? first.slice(0, 22) + "…" : first;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [isImgLoaded, setIsImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const fallbackSrc = `https://picsum.photos/seed/${product.id}/500/500`;

  return (
    <article className="group flex flex-col">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden rounded-sm bg-muted mb-3 cursor-pointer">
        {!isImgLoaded && !imgError && (
          <div className="absolute inset-0 bg-muted animate-pulse" />
        )}
        <img
          src={imgError ? fallbackSrc : product.image}
          alt={product.name}
          onLoad={() => setIsImgLoaded(true)}
          onError={() => {
            if (!imgError) {
              setImgError(true);
              setIsImgLoaded(false);
            }
          }}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
            isImgLoaded ? "opacity-100" : "opacity-0"
          }`}
          loading="lazy"
        />

        <button
          onClick={() => onAddToCart(product)}
          className="absolute bottom-3 right-3 p-2.5 rounded-full bg-white/90 backdrop-blur-sm border border-border text-var(--color-earth-dark) opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 hover:bg-var(--color-earth-warm) hover:text-(--color-earth-dark) hover:border-(--color-earth-warm) cursor-pointer"
          aria-label={`Añadir ${product.name} al carrito`}
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-0.5 flex-1">
        <p className="text-[11px] font-medium tracking-widest uppercase text-var(--color-earth-warm) ">
          {product.category}
        </p>

        <h3 className="text-sm font-serif font-bold text-var(--color-earth-dark) leading-snug line-clamp-1 group-hover:text-var(--color-earth-warm) transition-colors duration-300">
          {product.name}
        </h3>

        <p className="text-xs text-var(--color-earth-medium) leading-relaxed line-clamp-2 min-h-[2.5em]">
          {product.description}
        </p>

        <div className="flex items-baseline gap-2 mt-auto pt-1.5">
          <span className="text-[15px] font-semibold text-var(--color-earth-dark)">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-[10px] text-var(--color-earth-light) truncate max-w-[120px]">
            {formatMaterial(product.material)}
          </span>
        </div>
      </div>
    </article>
  );
}
