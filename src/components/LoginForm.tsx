"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { blueLink } from "@/lib/classes";
import { loginSchema } from "@/service/validation/login.validation";
import useAuthStore from "@/store/useAuthStore";
import type { LoginPayload } from "@/types/interface/auth.interface";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
const inputClass =
  "h-11 w-full rounded-md border border-[#c8cdd0] pl-10 pr-3 font-normal focus:border-[#b95924] focus:outline-none focus:ring-2 focus:ring-[#fa8232]/30 aria-invalid:border-red-600";

const fieldIconClass =
  "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#5f6c72] dark:text-muted-foreground";
export default function LoginForm() {
  const { showLoginPassword, toggleLoginPassword, isLoading, userLogin } =
    useAuthStore();
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginPayload>({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });
  const onSubmit = async (data: LoginPayload) => {
    try {
      const response = await userLogin(data);

      if (response.success) {
        toast.success(response.message);

        const role = response.data?.user?.role;

        if (role === "admin" || role === "vendor") {
          router.push("/admin/dashboard");
        } else if (window.location.pathname === "/sign-in") {
          router.push("/account");
        }

        router.refresh();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast.error("Something went wrong");
    }
  };
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label className="grid gap-2 text-sm font-medium">
          Email address
          <span className="relative">
            <Mail className={fieldIconClass} aria-hidden="true" />
            <Input
              type="email"
              autoComplete="email"
              required
              {...register("email")}
              aria-invalid={!!errors.email}
              className={inputClass}
            />
          </span>
        </label>
        {errors.email && (
          <p role="alert" className="text-sm text-red-600">
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="relative">
          <label className="grid gap-2 text-sm font-medium">
            Password
            <span className="relative">
              <LockKeyhole className={fieldIconClass} aria-hidden="true" />
              <Input
                type={showLoginPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                {...register("password")}
                aria-invalid={!!errors.password}
                className={`${inputClass} pr-11`}
              />
            </span>
          </label>

          <button
            type="button"
            aria-label={showLoginPassword ? "Hide password" : "Show password"}
            onClick={toggleLoginPassword}
            className="absolute right-0 bottom-0 grid h-11 w-11 place-items-center rounded-md text-[#5f6c72] dark:text-muted-foreground hover:text-[#191c1f] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#b95924]"
          >
            {showLoginPassword ? (
              <EyeOff className="size-4" aria-hidden="true" />
            ) : (
              <Eye className="size-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {errors.password && (
          <p role="alert" className="text-sm text-red-600">
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="text-right">
        <Link
          href="/forgot-password"
          className={blueLink}
          onNavigate={() => useAuthStore.getState().setAuthDialogOpen(false)}
        >
          Forgot password?
        </Link>
      </div>

      <Button
        type="submit"
        disabled={isLoading}
        className="h-11 w-full rounded-sm bg-[#fa8232] font-bold text-[#191c1f] hover:bg-[#ef7524]"
      >
        {isLoading ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
            Validating…
          </>
        ) : (
          <>
            Sign in
            <ArrowRight className="size-4" aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
