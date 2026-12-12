export interface User {
  auth_user_id: string;
  name: string;
  email: string;
  phone: string | null;
  role: string;
  address?: Partial<
    Record<"street" | "city" | "region" | "country" | "postal_code", string>
  >;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data?: { user: User };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload extends LoginPayload {
  name: string;
  phone: string;
  confirmPassword: string;
}
