import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/types/interface/catalog.interface";

export const useSearch = create<{
  search: string;
  setSearch: (search: string) => void;
}>((set) => ({
  search: "",
  setSearch: (search) => set({ search }),
}));

interface Shopping {
  wishlist: string[];
  compare: string[];
  viewed: string[];
  cart: Record<string, number>;
  toggleWishlist: (id: string) => void;
  toggleCompare: (id: string) => void;
  rememberProduct: (id: string) => void;
  setQuantity: (id: string, value: number, stock: number) => void;
  addToCart: (id: string, stock: number, amount?: number) => void;
  retainProducts: (products: Product[]) => void;
  clearCart: () => void;
}

export const useShopping = create<Shopping>()(
  persist(
    (set, get) => ({
      wishlist: [],
      compare: [],
      viewed: [],
      cart: {},
      toggleWishlist: (id) =>
        set(({ wishlist }) => ({
          wishlist: wishlist.includes(id)
            ? wishlist.filter((item) => item !== id)
            : [...wishlist, id],
        })),
      toggleCompare: (id) =>
        set(({ compare }) => ({
          compare: compare.includes(id)
            ? compare.filter((item) => item !== id)
            : [...compare, id].slice(-4),
        })),
      rememberProduct: (id) =>
        set(({ viewed }) => ({
          viewed: [id, ...viewed.filter((item) => item !== id)].slice(0, 16),
        })),
      setQuantity: (id, value, stock) =>
        set(({ cart }) => {
          const next = { ...cart };
          const quantity = Math.min(Math.trunc(value), stock);
          if (quantity > 0) next[id] = quantity;
          else delete next[id];
          return { cart: next };
        }),
      addToCart: (id, stock, amount = 1) => {
        const { cart, setQuantity } = get();
        setQuantity(id, (cart[id] ?? 0) + amount, stock);
      },
      retainProducts: (products) =>
        set(({ cart, wishlist, compare, viewed }) => {
          const ids = new Set(products.map(({ id }) => id));
          return {
            cart: Object.fromEntries(
              Object.entries(cart).filter(([id]) => ids.has(id)),
            ),
            wishlist: wishlist.filter((id) => ids.has(id)),
            compare: compare.filter((id) => ids.has(id)),
            viewed: viewed.filter((id) => ids.has(id)),
          };
        }),
      clearCart: () => set({ cart: {} }),
    }),
    {
      name: "clicon-shopping",
      skipHydration: true,
      partialize: ({ cart, wishlist, compare, viewed }) => ({
        cart,
        wishlist,
        compare,
        viewed,
      }),
    },
  ),
);
