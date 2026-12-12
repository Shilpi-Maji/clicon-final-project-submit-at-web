import {
  deleteProductFns,
  addProductFns,
  getAdminProductListFns,
  getPublicProductFns,
  updateStatusFns,
} from "@/service/helper/product.function";
import { ProductPayloadType } from "@/service/validation/product.validation";
import { ProductState } from "@/types/interface/product.interface";
import { toast } from "sonner";
import { create } from "zustand";

const useProductStore = create<ProductState>((set, get) => ({
  isLoading: false,
  isError: null,

  products: [],
  productDialog: false,
  isAddError: null,
  isAddLoading: false,
  imageUrl: null,
  isEditMode: null,
  adminProducts: [],
  searchData: "",
  selectCategory: "all",
  sortOrder: "asc",
  setImageUrl: (image: string | null) => {
    set({ imageUrl: image });
  },
  addProduct: async (payload: ProductPayloadType) => {
    set({ isAddLoading: true, isAddError: null });

    const response = await addProductFns(payload, get().isEditMode?.id);

    if (response.success) {
      const productResponse = await get().fetchAdminProductsList();
      set({
        isAddLoading: false,
        isAddError: null,
        productDialog: false,
        imageUrl: null,
        adminProducts: productResponse?.data,
      });
    } else {
      set({
        isAddLoading: false,
        isAddError: response.message,
      });
    }

    return response;
  },

  fetchAdminProductsList: async () => {
    set({ isLoading: true, isError: null });

    const response = await getAdminProductListFns();

    if (response.success) {
      set({
        isLoading: false,
        isError: null,
        adminProducts: response.data ?? [],
      });
    } else {
      set({
        isLoading: false,
        isError: response.message,
      });
    }

    return response;
  },
  statusUpdate: async ({
    id,
    isPublished,
  }: {
    id: string;
    isPublished: boolean;
  }) => {
    const response = await updateStatusFns({ id, isPublished });

    if (response.success) {
      toast.success(response.message);
      set((state) => ({
        adminProducts: state.adminProducts?.map((product) =>
          product.id === id
            ? { ...product, isPublished: !isPublished }
            : product,
        ),
        isLoading: false,
        isError: null,
      }));
    } else {
      toast.error(response.message);
      set({ isLoading: false });
    }
    return response;
  },
  getPublicProducts: async ({
    search,
    category,
    sort,
  }: {
    search?: string;
    category?: string;
    sort?: "asc" | "desc" | "all";
  }) => {
    const { searchData, selectCategory, sortOrder } = get();
    set({ isLoading: true, isError: null });

    const response = await getPublicProductFns({
      search: search ?? searchData,
      category: category ?? selectCategory,
      sort: sort ?? sortOrder,
    });

    if (response.success) {
      set({
        isLoading: false,
        isError: null,
        products: response.data ?? [],
      });
    } else {
      set({
        isLoading: false,
        isError: response.message,
      });
    }

    return response;
  },

  openProductDialog: (product) =>
    set({
      productDialog: true,
      isAddError: null,
      isEditMode: product ?? null,
      imageUrl: product?.image ?? null,
    }),

  deleteProduct: async (id) => {
    await deleteProductFns(id);
    await get().fetchAdminProductsList();
  },

  closeProductDialog: () =>
    set({ productDialog: false, isEditMode: null, imageUrl: null }),

  setSearchData: (search: string) => set({ searchData: search }),

  setSelectData: (category: string) => set({ selectCategory: category }),

  setOrderData: (sort: "asc" | "desc") => set({ sortOrder: sort }),
}));

export default useProductStore;
