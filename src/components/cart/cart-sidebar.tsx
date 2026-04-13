import { Trash2, Minus, Plus, X, ShoppingBag } from "lucide-react";
import type { Cart } from "@/types";

interface CartSidebarProps {
  cart: Cart;
  isOpen: boolean;
  onClose: () => void;
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
  onCheckout: () => void;
}

export function CartSidebar({
  cart,
  isOpen,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartSidebarProps) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/25 backdrop-blur-[2px] z-40 transition-opacity duration-300"
          onClick={onClose}
        />
      )}

      {/* Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 flex flex-col transition-transform duration-400 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <h2 className="font-serif text-lg font-bold text-var(--color-text-heading)">
            Carrito
          </h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-md hover:bg-secondary transition-colors duration-300"
          >
            <X className="w-5 h-5 text-var(--color-earth-medium)" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
          {cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-10 h-10 text-border mb-3" />
              <p className="text-sm text-var(--color-earth-medium)">
                Tu carrito está vacío
              </p>
              <p className="text-xs text-var(--color-earth-light) mt-1">
                Explora la colección y encuentra algo especial.
              </p>
            </div>
          ) : (
            cart.items.map((item) => (
              <div
                key={item.product.id}
                className="flex gap-4 pb-5 border-b border-border last:border-0"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-sm object-cover shrink-0"
                />

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-serif font-bold text-var(--color-text-heading) truncate">
                    {item.product.name}
                  </h3>
                  <p className="text-xs text-var(--color-earth-warm) mt-0.5 font-medium">
                    ${item.product.price.toFixed(2)} c/u
                  </p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="p-1 rounded border border-border hover:bg-secondary transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-medium w-6 text-center text-var(--color-text-heading)">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        onUpdateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="p-1 rounded border border-border hover:bg-secondary transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </button>

                    <button
                      onClick={() => onRemoveItem(item.product.id)}
                      className="ml-auto p-1 rounded hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5 text-destructive" />
                    </button>
                  </div>

                  <p className="text-sm font-semibold text-var(--color-text-heading) mt-1.5">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-border px-6 py-5 space-y-4">
            <div className="flex justify-between text-sm">
              <span className="text-var(--color-earth-medium)">Subtotal</span>
              <span className="font-medium text-var(--color-text-heading)">
                ${cart.total.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-var(--color-earth-medium)">Envío</span>
              <span className="font-medium text-var(--color-earth-warm)">
                Gratis
              </span>
            </div>
            <div className="divider" />
            <div className="flex justify-between items-baseline">
              <span className="font-serif font-bold text-var(--color-text-heading)">
                Total
              </span>
              <span className="text-xl font-serif font-bold text-var(--color-text-heading)">
                ${cart.total.toFixed(2)}
              </span>
            </div>

            <button
              onClick={onCheckout}
              className="w-full py-3 rounded-md bg-(--color-earth-warm) text-white text-sm font-medium tracking-wide hover:bg-var(--color-text-heading) transition-colors duration-300"
            >
              Finalizar compra
            </button>
            <button
              onClick={onClose}
              className="w-full py-2 text-sm text-var(--color-earth-medium) hover:text-(--color-text-heading) transition-colors duration-300"
            >
              Seguir comprando
            </button>
          </div>
        )}
      </div>
    </>
  );
}
