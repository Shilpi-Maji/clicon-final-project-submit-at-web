import { supabase } from "@/lib/supabaseClient";

export interface OrderItem {
  id: string;
  title: string;
  price: number;
  quantity: number;
}

export interface ShippingAddress {
  name: string;
  email: string;
  phone: string;
  street: string;
  city: string;
  region: string;
  postal_code: string;
  country: string;
  notes: string;
}

export interface Order {
  id: string;
  user_id: string;
  items: OrderItem[];
  shipping: ShippingAddress;
  total: number;
  status: "placed" | "packing" | "shipped" | "delivered";
  created_at: string;
}

export const orderStatuses: Record<Order["status"], string> = {
  placed: "Order placed",
  packing: "Packing",
  shipped: "Shipped",
  delivered: "Delivered",
};

const columns = "id, user_id, items, shipping, total, status, created_at";

export async function getOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(columns)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Order[];
}

export async function submitOrder(
  order: Omit<Order, "created_at" | "status">,
): Promise<Order> {
  const { data, error } = await supabase
    .rpc("place_order", {
      order_id: order.id,
      requested_items: order.items.map(({ id, quantity }) => ({
        id,
        quantity,
      })),
      address: order.shipping,
    })
    .single<Order>();
  if (error) throw error;
  if (!data) throw new Error("Order could not be saved.");
  return data;
}

export function orderLink(id: string) {
  return `/account/orders/details?id=${encodeURIComponent(id)}`;
}

export async function getAdminOrdersFns() {
  const { data, error } = await supabase
    .from("orders")
    .select(columns)
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Order[];
}

export async function updateOrderStatusFns(
  id: string,
  status: Order["status"],
) {
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", id)
    .select("id")
    .single();
  if (error) throw error;
}
