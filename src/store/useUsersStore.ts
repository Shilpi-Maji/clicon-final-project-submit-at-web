import { getUserListFns, updateRoleFns } from "@/service/helper/user.function";
import useAuthStore from "./useAuthStore";
import { updateUserProfile } from "@/service/helper/user.function";
import { UserState } from "@/types/interface/user.interface";
import { toast } from "sonner";
import { create } from "zustand";

const useUsersStore = create<UserState>((set, get) => ({
  isLoading: false,
  isError: null,
  users: [],
  saving: false,
  saveProfile: async (fields) => {
    const user = useAuthStore.getState().user;
    if (!user || get().saving) return false;
    set({ saving: true });
    try {
      const updated = await updateUserProfile(user.auth_user_id, fields);
      if (useAuthStore.getState().user?.auth_user_id === user.auth_user_id) {
        useAuthStore.setState({ user: updated });
      }
      return true;
    } finally {
      set({ saving: false });
    }
  },
  fetchUserList: async () => {
    set({ isLoading: true, isError: null });
    const response = await getUserListFns();
    if (response.success) {
      set({ isLoading: false, isError: null, users: response.data ?? [] });
    } else {
      set({ isLoading: false, isError: response.message });
    }
    return response;
  },
  roleUpdate: async ({ id, role }: { id: string; role: string }) => {
    const response = await updateRoleFns({ id, role });

    if (response.success) {
      toast.success(response.message);
      set((state) => ({
        users: state.users.map((user) =>
          user.id === id ? { ...user, role } : user,
        ),
        isLoading: false,
        isError: null,
      }));
    } else {
      toast.error(response.message);
      set({ isLoading: false });
    }
    return response;
  },
}));
export default useUsersStore;
