import type { ApiProduct, ApiCategory, Product } from "@/types";

const API_BASE = "https://api.fake-rest.refine.dev";

function buildImageUrl(productId: number): string {
  return `https://picsum.photos/id/${productId}/500/500`;
}

let categoryCachePromise: Promise<ApiCategory[]> | null = null;

function fetchCategoriesRaw(): Promise<ApiCategory[]> {
  if (!categoryCachePromise) {
    categoryCachePromise = fetch(`${API_BASE}/categories`)
      .then((r) => {
        if (!r.ok) throw new Error(`Categories API ${r.status}`);
        return r.json() as Promise<ApiCategory[]>;
      })
      .catch((err) => {
        categoryCachePromise = null;
        throw err;
      });
  }
  return categoryCachePromise;
}

export const productService = {
  async getProducts(): Promise<Product[]> {
    const [rawProducts, categories] = await Promise.all([
      fetch(`${API_BASE}/products`).then((r) => {
        if (!r.ok) throw new Error(`Products API ${r.status}`);
        return r.json() as Promise<ApiProduct[]>;
      }),
      fetchCategoriesRaw(),
    ]);

    const catMap = new Map(categories.map((c) => [c.id, c.title]));

    return rawProducts.map((p) => ({
      id: p.id,
      name: p.name,
      price: p.price,
      description: p.description,
      material: p.material,
      category: catMap.get(p.category.id) ?? "Otro",
      image: buildImageUrl(p.id),
    }));
  },

  async getCategories(): Promise<string[]> {
    const cats = await fetchCategoriesRaw();
    return cats.map((c) => c.title).sort();
  },
};
