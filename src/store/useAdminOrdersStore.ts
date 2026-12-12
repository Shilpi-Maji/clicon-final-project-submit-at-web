import { create } from "zustand";
import {
  getAdminOrdersFns,
  updateOrderStatusFns,
  type Order,
} from "@/service/helper/order.function";
import { getErrorMessage } from "@/service/helper/global.helper";

interface State {
  orders: Order[];
  busy: boolean;
  error: string;
  load: () => Promise<void>;
  update: (id: string, status: Order["status"]) => Promise<void>;
}
export const useAdminOrdersStore = create<State>((set, get) => ({
  orders: [],
  busy: true,
  error: "",
  load: async () => {
    set({ busy: true, error: "", orders: [] });
    try {
      set({ orders: await getAdminOrdersFns() });
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ busy: false });
    }
  },
  update: async (id, status) => {
    if (get().busy) return;
    set({ busy: true, error: "" });
    try {
      await updateOrderStatusFns(id, status);
      set((state) => ({
        orders: state.orders.map((order) =>
          order.id === id ? { ...order, status } : order,
        ),
      }));
    } catch (error) {
      set({ error: getErrorMessage(error) });
    } finally {
      set({ busy: false });
    }
  },
}));
