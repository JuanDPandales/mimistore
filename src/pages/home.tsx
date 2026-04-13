import { useState, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { HeroSection } from "@/components/landing/hero-section";
import { CatalogSection } from "@/components/catalog/catalog-section";
import { CartSidebar } from "@/components/cart/cart-sidebar";
import { Testimonials } from "@/components/landing/testimonials";
import { Footer } from "@/components/layout/footer";
import { useCart } from "@/hooks/use-cart";
import { useFilters } from "@/hooks/use-filters";
import { useInfiniteScroll } from "@/hooks/use-infinite-scroll";
import { productService } from "@/services/product-service";
import { toast } from "sonner";
import type { Product } from "@/types";

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const { cart, addToCart, removeFromCart, updateQuantity, getTotalItems } =
    useCart();

  const {
    filters,
    filteredProducts,
    setSearchQuery,
    toggleCategory,
    setPriceRange,
    resetFilters,
  } = useFilters(products);

  const { visibleItems, hasMore, loadMore, totalCount } =
    useInfiniteScroll(filteredProducts, 12);

  useEffect(() => {
    async function load() {
      try {
        const [prods, cats] = await Promise.all([
          productService.getProducts(),
          productService.getCategories(),
        ]);
        setProducts(prods);
        setCategories(cats);
      } catch {
        toast.error("No pudimos cargar los productos");
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart(product, 1);
    toast.success(`${product.name} añadido al carrito`);
  };

  const handleCheckout = () => {
    toast.success("¡Gracias por tu compra!");
    setIsCartOpen(false);
  };

  const hasActiveFilters =
    filters.searchQuery !== "" ||
    filters.selectedCategories.length > 0 ||
    filters.priceRange.min !== 0 ||
    filters.priceRange.max !== 2500;

  const scrollToProducts = () =>
    document
      .getElementById("products")
      ?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        cartItemsCount={getTotalItems()}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <div className="container-app">
          <HeroSection onExplore={scrollToProducts} />
        </div>

        <div className="divider" />

        <CatalogSection
          categories={categories}
          filters={filters}
          visibleProducts={visibleItems}
          totalCount={totalCount}
          isLoading={isLoading}
          hasMore={hasMore}
          hasActiveFilters={hasActiveFilters}
          onSearchChange={setSearchQuery}
          onCategoryToggle={toggleCategory}
          onPriceChange={setPriceRange}
          onResetFilters={resetFilters}
          onAddToCart={handleAddToCart}
          onLoadMore={loadMore}
        />

        <div className="divider" />

        <div className="container-app">
          <Testimonials />
        </div>
      </main>

      <Footer />

      <CartSidebar
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
