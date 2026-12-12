import { create } from "zustand";
import {
  loginUserFns,
  logoutUserFns,
  registerUserFns,
} from "@/service/helper/auth.function";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
} from "@/types/interface/auth.interface";

interface AuthState {
  user: User | null;
  ready: boolean;
  recovery: boolean;
  isLoading: boolean;
  authDialog: boolean;
  authMode: "login" | "register";
  showLoginPassword: boolean;
  showRegisterPassword: boolean;
  showConfirmPassword: boolean;
  openAuthDialog: () => void;
  closeAuthDialog: () => void;
  setAuthDialogOpen: (open: boolean) => void;
  changeAuthMode: (mode: AuthState["authMode"]) => void;
  toggleLoginPassword: () => void;
  toggleRegisterPassword: () => void;
  toggleConfirmPassword: () => void;
  userRegister: (data: RegisterPayload) => Promise<AuthResponse>;
  userLogin: (data: LoginPayload) => Promise<AuthResponse>;
  userLogout: () => Promise<AuthResponse>;
}

const useAuthStore = create<AuthState>((set) => ({
  user: null,
  ready: false,
  recovery: false,
  isLoading: false,
  authDialog: false,
  authMode: "login",
  showLoginPassword: false,
  showRegisterPassword: false,
  showConfirmPassword: false,
  openAuthDialog: () => set({ authDialog: true }),
  closeAuthDialog: () => set({ authDialog: false, authMode: "login" }),
  setAuthDialogOpen: (authDialog) => set({ authDialog }),
  changeAuthMode: (authMode) => set({ authMode }),
  toggleLoginPassword: () =>
    set((state) => ({ showLoginPassword: !state.showLoginPassword })),
  toggleRegisterPassword: () =>
    set((state) => ({ showRegisterPassword: !state.showRegisterPassword })),
  toggleConfirmPassword: () =>
    set((state) => ({ showConfirmPassword: !state.showConfirmPassword })),
  userRegister: async (data) => {
    set({ isLoading: true });
    try {
      const result = await registerUserFns(data);
      if (result.success)
        set({
          user: result.data?.user ?? null,
          ready: true,
          authMode: "login",
          authDialog: false,
        });
      return result;
    } finally {
      set({ isLoading: false });
    }
  },
  userLogin: async (data) => {
    set({ isLoading: true });
    try {
      const result = await loginUserFns(data);
      if (result.success)
        set({
          user: result.data?.user ?? null,
          ready: true,
          authDialog: false,
          recovery: false,
        });
      return result;
    } finally {
      set({ isLoading: false });
    }
  },
  userLogout: async () => {
    const result = await logoutUserFns();
    if (result.success) set({ user: null, recovery: false });
    return result;
  },
}));

export default useAuthStore;
