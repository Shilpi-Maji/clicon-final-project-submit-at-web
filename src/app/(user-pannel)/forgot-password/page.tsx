"use client";

import Link from "next/link";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Input } from "@/components/ui/input";
import { blueLink } from "@/lib/classes";
import { supabase } from "@/lib/supabaseClient";
import useAuthStore from "@/store/useAuthStore";

export default function Page() {
  const saving = useAuthStore((state) => state.isLoading);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (useAuthStore.getState().isLoading) return;
    useAuthStore.setState({ isLoading: true });
    const email = String(new FormData(event.currentTarget).get("email")).trim();
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin,
      });
      if (error) toast.error(error.message);
      else
        toast.success(
          "If an account exists for that address, a reset link is on its way.",
        );
    } finally {
      useAuthStore.setState({ isLoading: false });
    }
  }

  return (
    <main>
      <Breadcrumb items={["User Account", "Forgot Password"]} />
      <section className="mx-auto my-12 w-[calc(100%-2rem)] max-w-[424px] space-y-4 rounded-sm border border-[#e4e7e9] dark:border-border p-6 shadow-sm sm:p-8">
        <h1 className="text-center text-xl font-semibold">Forgot Password</h1>
        <p className="text-center text-sm text-[#475156] dark:text-muted-foreground">
          Enter your account email to receive a password reset link.
        </p>
        <form onSubmit={submit} className="space-y-4">
          <label className="grid gap-2 text-sm font-medium">
            Email address
            <Input
              name="email"
              type="email"
              autoComplete="email"
              required
              className="h-11"
            />
          </label>
          <Action type="submit" disabled={saving} className="w-full">
            {saving ? "Sending…" : "Send reset link"}
          </Action>
        </form>
        <Link href="/sign-in" className={blueLink}>
          Back to sign in
        </Link>
      </section>
    </main>
  );
}
