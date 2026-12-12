import {
  addCategoryFns,
  getCategoryListFns,
} from "@/service/helper/category.function";

import {
  CategoryState,
  CategoryPayload,
} from "@/types/interface/category.interface";

import { create } from "zustand";

const useCategoryStore = create<CategoryState>((set) => ({
  isLoading: false,
  isSubmitting: false,
  isError: null,

  categories: [],

  categoryDialog: false,

  openCategoryDialog: () => set({ categoryDialog: true }),

  closeCategoryDialog: () => set({ categoryDialog: false }),

  fetchCategoryList: async () => {
    set({ isLoading: true, isError: null });

    const response = await getCategoryListFns();

    if (response.success) {
      set({
        isLoading: false,
        isError: null,
        categories: response.data ?? [],
      });
    } else {
      set({
        isLoading: false,
        isError: response.message,
      });
    }

    return response;
  },

  addCategory: async (data: CategoryPayload) => {
    set({ isSubmitting: true, isError: null });

    const response = await addCategoryFns(data);

    if (response.success && response.data) {
      const newCategory = response.data;

      set((state) => ({
        isSubmitting: false,
        isError: null,
        categoryDialog: false,
        categories: [newCategory, ...state.categories],
      }));
    } else {
      set({
        isSubmitting: false,
        isError: response.message,
      });
    }

    return response;
  },
}));

export default useCategoryStore;
