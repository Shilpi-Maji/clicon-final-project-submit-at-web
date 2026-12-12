import { supabase } from "@/lib/supabaseClient";

export async function addReviewFns(
  productId: string,
  rating: number,
  body: string,
) {
  const { data } = await supabase.auth.getUser();
  if (!data.user) throw new Error("Please sign in.");
  const { error } = await supabase
    .from("reviews")
    .insert({
      product_id: productId,
      user_id: data.user.id,
      rating,
      body: body.trim(),
    });
  if (error?.code === "23505")
    throw new Error("You already reviewed this product.");
  if (error) throw error;
}
