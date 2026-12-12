import Link from "next/link";
import RegisterForm from "@/components/RegisterForm";
import { Breadcrumb } from "@/components/Breadcrumb";

export default function Page() {
  return (
    <main>
      <Breadcrumb items={["User Account", "Sign Up"]} />
      <div className="px-4 py-12 sm:py-16">
        <section className="mx-auto w-full max-w-[424px] overflow-hidden rounded-sm border border-[#e4e7e9] dark:border-border bg-white dark:bg-card shadow-sm">
          <nav
            aria-label="Account access"
            className="grid grid-cols-2 border-b border-[#e4e7e9] dark:border-border text-center text-base font-semibold"
          >
            <Link
              href="/sign-in"
              className="border-b-2 border-transparent p-4 text-[#5f6c72] dark:text-muted-foreground"
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              aria-current="page"
              className="border-b-2 border-[#fa8232] p-4"
            >
              Sign Up
            </Link>
          </nav>
          <div className="space-y-4 p-6 sm:p-8">
            <h1 className="text-center text-xl font-semibold">Sign Up</h1>
            <RegisterForm />
          </div>
        </section>
      </div>
    </main>
  );
}
