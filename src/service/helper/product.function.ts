import { getErrorMessage } from "./global.helper";
import { Product } from "@/types/interface/product.interface";
import { ProductPayloadType } from "../validation/product.validation";
import { ApiResponse } from "@/types/interface/global.interface";
import { supabase } from "@/lib/supabaseClient";

export const addProductFns = async (
  data: ProductPayloadType,
  id?: string,
): Promise<ApiResponse<null>> => {
  let uploaded: string | null = null;
  try {
    const { data: auth, error } = await supabase.auth.getUser();
    if (error || !auth.user) throw new Error("Please sign in again.");
    if (!id && !data.imageurl) throw new Error("Choose a product image.");
    let image: string | undefined;
    if (data.imageurl) {
      const filename =
        crypto.randomUUID() + "." + data.imageurl.name.split(".").pop();
      const bucket = supabase.storage.from("product-image");
      const upload = await bucket.upload(filename, data.imageurl);
      if (upload.error) throw upload.error;
      uploaded = filename;
      image = bucket.getPublicUrl(filename).data.publicUrl;
    }
    const fields = {
      name: data.name.trim(),
      category: data.category,
      tags: (data.tags ?? "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      price: Number(data.price),
      description: data.description,
      stock: data.stock,
      ...(image ? { image } : {}),
    };
    const query = id
      ? supabase.from("products").update(fields).eq("id", id)
      : supabase
          .from("products")
          .insert({
            ...fields,
            auth_user_id: auth.user.id,
            isPublished: false,
          });
    const result = await query.select("id").single();
    if (result.error) throw result.error;
    return {
      success: true,
      message: id ? "Product updated" : "Product added as a draft",
      data: null,
    };
  } catch (error) {
    if (uploaded)
      await supabase.storage.from("product-image").remove([uploaded]);
    return { success: false, message: getErrorMessage(error) };
  }
};

export async function deleteProductFns(id: string) {
  const { error } = await supabase
    .from("products")
    .delete()
    .eq("id", id)
    .select("id")
    .single();
  if (error) throw error;
}

export const getAdminProductListFns = async () => {
  try {
    const { data: authData } = await supabase.auth.getUser();

    const { data: userData } = await supabase
      .from("users")
      .select("role")
      .eq("auth_user_id", authData.user?.id)
      .single();

    let query = supabase
      .from("products")
      .select(
        `*,
      creater:users(
       id,
       auth_user_id,
       name,
       email,
       role
      )
      `,
      )
      .order("created_at", { ascending: false });
    if (userData?.role === "vendor") {
      query = query.eq("auth_user_id", authData.user?.id);
    }
    const { data: products, error: productsError } = await query;

    if (productsError) throw productsError;

    return {
      success: true,
      message: "Fetched products List",
      data: products as unknown as Product[],
    };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
};

export const updateStatusFns = async ({
  id,
  isPublished,
}: {
  id: string;
  isPublished: boolean;
}) => {
  try {
    const { data: productsUpdate, error: productsUpdateError } = await supabase
      .from("products")
      .update({
        isPublished: !isPublished,
      })
      .eq("id", id)
      .select("id")
      .single();
    if (productsUpdateError) throw productsUpdateError;
    return {
      success: true,
      message: "Status Updated Successfully!!",
      data: productsUpdate,
    };
  } catch (error) {
    return {
      success: false,

      message: getErrorMessage(error),
    };
  }
};

export const getPublicProductFns = async ({
  search = "",
  category = "",
  sort = "all",
}: {
  search?: string;
  category?: string;
  sort?: "asc" | "desc" | "all";
}) => {
  try {
    let query = supabase
      .from("products")
      .select("*, reviews(id,created_at,rating,body)")
      .eq("isPublished", true);
    if (search.trim()) {
      query = query.ilike("name", `%${search.trim()}%`);
    }
    if (category && category !== "all") {
      query = query.eq("category", category);
    }
    query = query.order(sort === "all" ? "created_at" : "price", {
      ascending: sort === "asc",
    });
    const { data: products, error: productsError } = await query;

    if (productsError) throw productsError;

    return {
      success: true,
      message: "Fetched products List",
      data: products,
    };
  } catch (error) {
    return {
      success: false,
      message: getErrorMessage(error),
    };
  }
};
