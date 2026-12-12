"use client";

import { useRouter } from "next/navigation";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabaseClient";
import useAuthStore from "@/store/useAuthStore";

export default function Page() {
  const { recovery, ready, isLoading, userLogout } = useAuthStore();
  const router = useRouter();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (useAuthStore.getState().isLoading || !recovery) return;
    const fields = new FormData(event.currentTarget);
    const password = String(fields.get("password"));
    if (password !== fields.get("confirm"))
      return toast.error("Passwords must match.");
    useAuthStore.setState({ isLoading: true });
    try {
      const { error } = await supabase.auth.updateUser({ password });
      if (error) return toast.error(error.message);
      await userLogout();
      toast.success("Password updated. Sign in with your new password.");
      router.replace("/sign-in");
    } finally {
      useAuthStore.setState({ isLoading: false });
    }
  }

  return (
    <main>
      <Breadcrumb items={["User Account", "Reset Password"]} />
      <section className="mx-auto my-12 w-[calc(100%-2rem)] max-w-[424px] space-y-4 rounded-sm border border-[#e4e7e9] dark:border-border p-6 shadow-sm sm:p-8">
        <h1 className="text-center text-xl font-semibold">Reset Password</h1>
        {!ready ? (
          <p role="status">Checking your reset link…</p>
        ) : recovery ? (
          <form onSubmit={submit} className="space-y-4">
            <label className="grid gap-2 text-sm font-medium">
              New password
              <Input
                name="password"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                className="h-11"
              />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Confirm password
              <Input
                name="confirm"
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                className="h-11"
              />
            </label>
            <Action type="submit" disabled={isLoading} className="w-full">
              {isLoading ? "Saving…" : "Update password"}
            </Action>
          </form>
        ) : (
          <>
            <p className="text-sm text-[#475156] dark:text-muted-foreground">
              Open the reset link from your email in the browser where you
              requested it.
            </p>
            <Action href="/forgot-password" className="w-full">
              Request a reset link
            </Action>
          </>
        )}
      </section>
    </main>
  );
}
