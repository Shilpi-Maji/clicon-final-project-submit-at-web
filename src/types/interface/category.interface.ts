import { ApiResponse } from "./global.interface";

export interface Category {
  image?: string;
  id: string;
  name: string;
  created_at: string;
  auth_user_id: string;
}

export interface CategoryPayload {
  name: string;
  image?: File;
}

export interface CategoryState {
  isLoading: boolean;
  isSubmitting: boolean;
  isError: string | null;

  categories: Category[];

  categoryDialog: boolean;

  openCategoryDialog: () => void;
  closeCategoryDialog: () => void;

  fetchCategoryList: () => Promise<ApiResponse<Category[]>>;

  addCategory: (data: CategoryPayload) => Promise<ApiResponse<Category>>;
}
