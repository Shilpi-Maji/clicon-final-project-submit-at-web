import { create } from "zustand";
import { getPublicProductFns } from "@/service/helper/product.function";
import { getCategoryListFns } from "@/service/helper/category.function";
import type { Category, Product } from "@/types/interface/catalog.interface";

interface CatalogState {
  products: Product[];
  categories: Category[];
  status: "loading" | "ready" | "error";
  error: string;
  load: () => Promise<void>;
}

export const useCatalog = create<CatalogState>((set) => ({
  products: [],
  categories: [],
  status: "loading",
  error: "",
  load: async () => {
    const [items, groups] = await Promise.all([
      getPublicProductFns({}),
      getCategoryListFns(),
    ]);
    if (!items.success || !groups.success) {
      set({
        status: "error",
        error: !items.success ? items.message : groups.message,
      });
      return;
    }
    const categories = (groups.data ?? []).map((row) => ({
      id: row.id,
      name: row.name,
      image_path: row.image || "/images/keyboard-and-mouse.png",
    }));
    const products = (items.data ?? []).map((row) => ({
      id: row.id,
      title: row.name,
      price: Number(row.price),
      old_price: row.old_price,
      category_id:
        categories.find((category) => category.name === row.category)?.id ?? "",
      image_path: row.image || "/images/keyboard-and-mouse.png",
      tags: row.tags ?? [],
      description: row.description,
      reviews: row.reviews ?? [],
      rating: row.reviews?.length
        ? row.reviews.reduce(
            (sum: number, r: { rating: number }) => sum + r.rating,
            0,
          ) / row.reviews.length
        : 0,
      stock: row.stock,
      sku: row.sku,
      featured: row.featured,
      brand: row.brand,
    }));
    set({ products, categories, status: "ready", error: "" });
  },
}));
