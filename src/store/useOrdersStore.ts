import { create } from "zustand";
import {
  getOrders,
  submitOrder,
  type Order,
} from "@/service/helper/order.function";
import { getErrorMessage } from "@/service/helper/global.helper";

interface OrdersState {
  orders: Order[];
  owner: string | null;
  error: string | null;
  status: "idle" | "loading" | "ready" | "error";
  submitting: boolean;
  pendingId: string | null;
  load: (owner: string) => Promise<void>;
  clear: () => void;
  place: (
    order: Omit<Order, "id" | "created_at" | "status">,
  ) => Promise<Order | null>;
}

const useOrdersStore = create<OrdersState>((set, get) => ({
  orders: [],
  owner: null,
  error: null,
  status: "idle",
  submitting: false,
  pendingId: null,
  load: async (owner) => {
    if (get().owner === owner && get().status === "loading") return;
    set((state) => ({
      owner,
      status: "loading",
      error: null,
      orders: state.owner === owner ? state.orders : [],
    }));
    try {
      const orders = await getOrders(owner);
      if (get().owner === owner) set({ orders, status: "ready" });
    } catch (error) {
      if (get().owner === owner)
        set({ status: "error", error: getErrorMessage(error) });
    }
  },
  clear: () =>
    set({
      orders: [],
      owner: null,
      error: null,
      status: "idle",
      submitting: false,
      pendingId: null,
    }),
  place: async (order) => {
    const current = get();
    if (current.submitting) return null;
    const id =
      current.owner === order.user_id && current.pendingId
        ? current.pendingId
        : crypto.randomUUID();
    set({ submitting: true, pendingId: id, owner: order.user_id });
    try {
      const saved = await submitOrder({ ...order, id });
      if (get().owner !== order.user_id) return null;
      set((state) => ({
        orders: [saved, ...state.orders.filter((item) => item.id !== saved.id)],
        pendingId: null,
      }));
      return saved;
    } finally {
      if (get().owner === order.user_id) set({ submitting: false });
    }
  },
}));

export default useOrdersStore;
