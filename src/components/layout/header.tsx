import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

export function Header({ cartItemsCount, onCartClick }: HeaderProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[rgb(247,246,243)]/95 backdrop-blur-sm border-b border-border">
      <div className="container-app py-4 flex items-center justify-between">
        {/* Brand */}
        <a href="#" className="flex items-baseline gap-1.5">
          <span className="font-serif text-xl font-bold tracking-tight text-var(--color-text-heading)">
            mimi
          </span>
          <span className="hidden sm:inline text-[10px] font-light tracking-[0.25em] uppercase text-var(--color-earth-warm)">
            store
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { label: "Inicio", href: "#" },
            { label: "Colección", href: "#products" },
            { label: "Nosotros", href: "#" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[13px] font-medium text-var(--color-earth-medium) hover:text-(--color-text-heading) transition-colors duration-300 tracking-wide uppercase"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={onCartClick}
            className="relative p-2 rounded-md hover:bg-secondary transition-colors duration-300"
            aria-label="Abrir carrito"
          >
            <ShoppingBag className="w-5 h-5 text-var(--color-text-heading)" />
            {cartItemsCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 bg-(--color-earth-warm) text-white text-[10px] font-semibold rounded-full w-[18px] h-[18px] flex items-center justify-center">
                {cartItemsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden p-2 rounded-md hover:bg-secondary transition-colors duration-300"
            aria-label="Menú"
          >
            {isMobileOpen ? (
              <X className="w-5 h-5 text-var(--color-text-heading)" />
            ) : (
              <Menu className="w-5 h-5 text-var(--color-text-heading)" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {isMobileOpen && (
        <nav className="md:hidden border-t border-border px-5 py-4 space-y-3 animate-fade-in">
          {[
            { label: "Inicio", href: "#" },
            { label: "Colección", href: "#products" },
            { label: "Nosotros", href: "#" },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsMobileOpen(false)}
              className="block text-sm text-var(--color-earth-medium) hover:text-(--color-text-heading) transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
