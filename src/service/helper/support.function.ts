import { supabase } from "@/lib/supabaseClient";

export async function getRequestsFns(customer?: string) {
  let query = supabase
    .from("support_requests")
    .select("id,question,reply,created_at")
    .order("created_at", { ascending: false });
  if (customer) query = query.eq("user_id", customer);
  const { data, error } = await query;
  if (error) throw error;
  return data;
}
export async function saveRequestFns(text: string, id?: string) {
  const table = supabase.from("support_requests");
  const query = id
    ? table.update({ reply: text }).eq("id", id)
    : table.insert({ question: text });
  const { error } = await query.select("id").single();
  if (error) throw error;
}
