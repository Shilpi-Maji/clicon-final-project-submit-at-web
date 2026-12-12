import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { createServerClient } from "@supabase/ssr";

export async function requireAccount(roles?: string[]) {
  const jar = await cookies();
  const client = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: { getAll: () => jar.getAll(), setAll: () => {} },
    },
  );
  const { data } = await client.auth.getUser();
  if (!data.user) redirect("/sign-in");
  if (roles) {
    const { data: profile } = await client
      .from("users")
      .select("role")
      .eq("auth_user_id", data.user.id)
      .single();
    if (!profile || !roles.includes(profile.role)) redirect("/");
  }
  return { client, user: data.user };
}
