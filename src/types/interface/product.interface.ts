import { ProductPayloadType } from "@/service/validation/product.validation";
import { ApiResponse } from "./global.interface";

export interface Product {
  id: string;
  name: string;
  price: string;
  category: string;
  tags: string[];
  description: string;
  stock: number;
  isPublished: boolean;
  image: string;
  created_at: string;
  auth_user_id: string;
  creater: {
    id: string;
    name: string;
    email: string;
    role: string;
  };
}

export interface ProductPayload {
  name: string;
  price: string;
}

export interface ProductState {
  isLoading: boolean;
  isError: string | null;

  products: Product[];
  adminProducts: Product[] | undefined | null;

  productDialog: boolean;
  isAddError: string | null;
  isAddLoading: boolean;
  imageUrl: string | null;
  isEditMode: Product | null;
  searchData: string;
  selectCategory: string;
  sortOrder: "asc" | "desc";
  setImageUrl: (image: string | null) => void;

  addProduct: (payload: ProductPayloadType) => Promise<ApiResponse<null>>;
  fetchAdminProductsList: () => Promise<ApiResponse<Product[]>>;

  openProductDialog: (product?: Product) => void;
  deleteProduct: (id: string) => Promise<void>;
  closeProductDialog: () => void;
  statusUpdate: ({
    id,
    isPublished,
  }: {
    id: string;
    isPublished: boolean;
  }) => void;
  getPublicProducts: ({
    search,
    category,
    sort,
  }: {
    search?: string;
    category?: string;
    sort?: "asc" | "desc" | "all";
  }) => void;

  setSearchData: (search: string) => void;

  setSelectData: (category: string) => void;

  setOrderData: (sort: "asc" | "desc") => void;
}
