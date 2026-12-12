import { getErrorMessage } from "./global.helper";
import { supabase } from "@/lib/supabaseClient";

import {
  Category,
  CategoryPayload,
} from "@/types/interface/category.interface";

import { ApiResponse } from "@/types/interface/global.interface";

// export const addCategoryFns = async (
//   data: CategoryPayload,
// ): Promise<ApiResponse<Category>> => {
//   try {
//     const { data: category, error: categoryError } = await supabase
//       .from("category")
//       .insert({
//         name: data.name.trim(),
//       })
//       .select()
//       .single();

//     if (categoryError) throw categoryError;

//     return {
//       success: true,
//       message: "Category Added Successfully",
//       data: category,
//     };
//   } catch (error) {
//     return {
//       success: false,
//       message: getErrorMessage(error),
//     };
//   }
// };





export const addCategoryFns = async (
  data: CategoryPayload,
): Promise<ApiResponse<Category>> => {
  const bucket = supabase.storage.from("product-image");
  let uploadedPath: string | undefined;

  try {
    let image: string | null = null;

    if (data.image) {
      const extension = data.image.type.split("/")[1];
      const path = `categories/${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await bucket.upload(path, data.image);
      if (uploadError) throw uploadError;

      uploadedPath = path;
      image = bucket.getPublicUrl(path).data.publicUrl;
    }

    const { data: category, error: categoryError } = await supabase
      .from("category")
      .insert({
        name: data.name.trim(),
        image,
      })
      .select()
      .single();

    if (categoryError) {
      if (uploadedPath && categoryError.code) {
        await bucket.remove([uploadedPath]);
      }
      throw categoryError;
    }

    return {
      success: true,
      message: "Category Added Successfully",
      data: category,
    };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
};






export const getCategoryListFns = async (): Promise<
  ApiResponse<Category[]>
> => {
  try {
    const { data: categories, error: categoryError } = await supabase
      .from("category")
      .select("*")
      .order("created_at", { ascending: false });

    if (categoryError) throw categoryError;

    return {
      success: true,
      message: "Fetched Category List",
      data: categories,
    };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
};
