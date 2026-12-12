import { create } from "zustand";
import { getRequestsFns } from "@/service/helper/support.function";
import { getErrorMessage } from "@/service/helper/global.helper";

interface State {
  rows: { id: string; question: string; reply: string | null }[];
  owner: string;
  error: string;
  load: (owner: string, staff: boolean) => Promise<void>;
}
export const useSupportStore = create<State>((set, get) => ({
  owner: "",
  rows: [],
  error: "",
  load: async (owner, staff) => {
    set({ owner, rows: [], error: "" });
    try {
      const rows = await getRequestsFns(staff ? undefined : owner);
      if (get().owner === owner) set({ rows });
    } catch (error) {
      if (get().owner === owner) set({ error: getErrorMessage(error) });
    }
  },
}));
