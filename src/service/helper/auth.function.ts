import { supabase } from "@/lib/supabaseClient";
import type {
  AuthResponse,
  LoginPayload,
  RegisterPayload,
} from "@/types/interface/auth.interface";
import { getErrorMessage } from "./global.helper";
import { getUserProfile } from "./user.function";

export async function registerUserFns(
  data: RegisterPayload,
): Promise<AuthResponse> {
  try {
    const { data: auth, error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { name: data.name.trim(), phone: data.phone.trim() },
        emailRedirectTo: window.location.origin,
      },
    });
    if (error) throw error;
    if (!auth.session || !auth.user) {
      return {
        success: true,
        message: "Check your email to confirm your account.",
      };
    }
    const user = await getUserProfile(auth.user);
    return { success: true, message: "Account created.", data: { user } };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function loginUserFns(data: LoginPayload): Promise<AuthResponse> {
  try {
    const { data: auth, error } = await supabase.auth.signInWithPassword(data);
    if (error) throw error;
    const user = await getUserProfile(auth.user);
    setRouteCookies(user.role);
    return { success: true, message: "Signed in.", data: { user } };
  } catch (error) {
    return { success: false, message: getErrorMessage(error) };
  }
}

export async function logoutUserFns(): Promise<AuthResponse> {
  const { error } = await supabase.auth.signOut();
  if (!error) setRouteCookies(null);
  return error
    ? { success: false, message: error.message }
    : { success: true, message: "Signed out." };
}

export function setRouteCookies(role: string | null) {
  const lifetime = role ? 604800 : 0;
  const options = `Path=/; Max-Age=${lifetime}; SameSite=Lax${location.protocol === "https:" ? "; Secure" : ""}`;
  document.cookie = `role=${role ?? ""}; ${options}`;
  document.cookie = `token=${role ? "signed-in" : ""}; ${options}`;
}
