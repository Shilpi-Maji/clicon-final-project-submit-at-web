import { getErrorMessage } from "./global.helper";
import type { User as AuthUser } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabaseClient";
import type { User } from "@/types/interface/auth.interface";

const profileColumns = "auth_user_id, name, email, phone, role, address";

export async function getUserProfile(user: AuthUser): Promise<User> {
  const { data, error } = await supabase
    .from("users")
    .select(profileColumns)
    .eq("auth_user_id", user.id)
    .maybeSingle();

  if (error) throw error;
  if (data)
    return {
      ...data,
      name: data.name ?? user.email?.split("@")[0] ?? "Customer",
      email: data.email ?? user.email ?? "",
      role: data.role ?? "user",
    };

  throw new Error("Profile missing. Run the Supabase setup SQL.");
}

export async function updateUserProfile(
  id: string,
  fields: { name: string; phone: string },
) {
  const { data, error } = await supabase
    .from("users")
    .update(fields)
    .eq("auth_user_id", id)
    .select(profileColumns)
    .single();
  if (error) throw error;
  return data as User;
}

export const getUserListFns = async () => {
  try {
    const { data: users, error: userError } = await supabase
      .from("users")
      .select("*")
      .neq("role", "admin");
    if (userError) throw userError;

    return {
      success: true,
      message: "Fetched user List",
      data: users,
    };
  } catch (error) {
    return {
      success: false,

      message: getErrorMessage(error),
    };
  }
};

export const updateRoleFns = async ({
  id,
  role,
}: {
  id: string;
  role: string;
}) => {
  try {
    const { data: usersUpdate, error: userUpdateError } = await supabase
      .from("users")
      .update({
        role: role,
      })
      .eq("id", id)
      .select("id")
      .single();
    if (userUpdateError) throw userUpdateError;
    return {
      success: true,
      message: "Role Updated Successfully!!",
      data: usersUpdate,
    };
  } catch (error) {
    return {
      success: false,

      message: getErrorMessage(error),
    };
  }
};

export async function saveAddressFns(
  id: string,
  address: NonNullable<User["address"]>,
) {
  const { data, error } = await supabase
    .from("users")
    .update({ address })
    .eq("auth_user_id", id)
    .select(profileColumns)
    .single();
  if (error) throw error;
  return data as User;
}
