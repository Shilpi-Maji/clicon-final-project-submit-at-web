"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  Phone,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { registerSchema } from "@/service/validation/register.validation";
import useAuthStore from "@/store/useAuthStore";
import type { RegisterPayload } from "@/types/interface/auth.interface";
import { toast } from "sonner";
const labelClass = "grid gap-2 text-sm font-medium";
const inputClass =
  "h-11 w-full rounded-md border border-[#c8cdd0] pl-10 pr-3 font-normal focus:border-[#b95924] focus:outline-none focus:ring-2 focus:ring-[#fa8232]/30 aria-invalid:border-red-600";
const iconClass =
  "pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-[#5f6c72] dark:text-muted-foreground";
const eyeClass =
  "absolute right-0 bottom-0 grid h-11 w-11 place-items-center rounded-md text-[#5f6c72] dark:text-muted-foreground hover:text-[#191c1f] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#b95924]";
const errorClass = "text-sm text-red-600";

export default function RegisterForm() {
  const router = useRouter();
  const {
    showRegisterPassword,
    showConfirmPassword,
    toggleRegisterPassword,
    toggleConfirmPassword,
    isLoading,
    userRegister,
  } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterPayload>({
    resolver: yupResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: RegisterPayload) => {
    const response = await userRegister(data);
    if (response.success) {
      toast.success(response.message);
      router.push(response.data ? "/account" : "/verify-email");
      router.refresh();
    } else {
      toast.error(response.message);
    }
  };
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <label className={labelClass}>
          Full name
          <span className="relative">
            <UserRound className={iconClass} aria-hidden />
            <Input
              type="text"
              autoComplete="name"
              required
              {...register("name")}
              aria-invalid={!!errors.name}
              className={inputClass}
            />
          </span>
        </label>
        {errors.name && (
          <p role="alert" className={errorClass}>
            {errors.name.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className={labelClass}>
          Email address
          <span className="relative">
            <Mail className={iconClass} aria-hidden />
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
          <p role="alert" className={errorClass}>
            {errors.email.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label className={labelClass}>
          Phone number
          <span className="relative">
            <Phone className={iconClass} aria-hidden />
            <Input
              type="tel"
              autoComplete="tel"
              required
              {...register("phone")}
              aria-invalid={!!errors.phone}
              className={inputClass}
            />
          </span>
        </label>
        {errors.phone && (
          <p role="alert" className={errorClass}>
            {errors.phone.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="relative">
          <label className={labelClass}>
            Password
            <span className="relative">
              <LockKeyhole className={iconClass} aria-hidden />
              <Input
                type={showRegisterPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                {...register("password")}
                aria-invalid={!!errors.password}
                className={`${inputClass} pr-11`}
              />
            </span>
          </label>
          <button
            type="button"
            aria-label={
              showRegisterPassword ? "Hide password" : "Show password"
            }
            onClick={toggleRegisterPassword}
            className={eyeClass}
          >
            {showRegisterPassword ? (
              <EyeOff className="size-4" aria-hidden />
            ) : (
              <Eye className="size-4" aria-hidden />
            )}
          </button>
        </div>
        {errors.password && (
          <p role="alert" className={errorClass}>
            {errors.password.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <div className="relative">
          <label className={labelClass}>
            Confirm password
            <span className="relative">
              <LockKeyhole className={iconClass} aria-hidden />
              <Input
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                required
                {...register("confirmPassword")}
                aria-invalid={!!errors.confirmPassword}
                className={`${inputClass} pr-11`}
              />
            </span>
          </label>
          <button
            type="button"
            aria-label={
              showConfirmPassword
                ? "Hide confirmation password"
                : "Show confirmation password"
            }
            onClick={toggleConfirmPassword}
            className={eyeClass}
          >
            {showConfirmPassword ? (
              <EyeOff className="size-4" aria-hidden />
            ) : (
              <Eye className="size-4" aria-hidden />
            )}
          </button>
        </div>
        {errors.confirmPassword && (
          <p role="alert" className={errorClass}>
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        disabled={isLoading || isSubmitting}
        className="h-11 w-full rounded-sm bg-[#fa8232] font-bold text-[#191c1f] hover:bg-[#ef7524]"
      >
        {isLoading ? (
          <>
            <Loader2 className="size-4 animate-spin" aria-hidden />
            Validating…
          </>
        ) : (
          <>
            Sign up
            <ArrowRight className="size-4" aria-hidden />
          </>
        )}
      </Button>
    </form>
  );
}
