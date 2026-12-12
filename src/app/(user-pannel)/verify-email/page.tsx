"use client";

import { Action } from "@/components/Action";
import { Breadcrumb } from "@/components/Breadcrumb";
import useAuthStore from "@/store/useAuthStore";

export default function Page() {
  const user = useAuthStore((state) => state.user);
  return (
    <main>
      <Breadcrumb items={["User Account", "Verify Your Email Address"]} />
      <section className="mx-auto my-12 w-[calc(100%-2rem)] max-w-[424px] space-y-4 rounded-sm border border-[#e4e7e9] dark:border-border p-6 text-center shadow-sm sm:p-8">
        <h1 className="text-xl font-semibold">
          {user ? "Email verified" : "Verify Your Email Address"}
        </h1>
        <p className="text-sm text-[#475156] dark:text-muted-foreground">
          {user
            ? "Your account is ready."
            : "Open the confirmation link from your email, then sign in."}
        </p>
        <Action href={user ? "/account" : "/sign-in"} className="w-full">
          {user ? "Go to your account" : "Back to sign in"}
        </Action>
      </section>
    </main>
  );
}
