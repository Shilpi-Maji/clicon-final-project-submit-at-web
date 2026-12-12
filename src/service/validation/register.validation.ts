import * as yup from "yup";

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Full name is required.")
    .min(3, "Enter at least 3 characters.")
    .max(50, "Enter no more than 50 characters."),
  email: yup
    .string()
    .trim()
    .required("Email address is required.")
    .email("Enter a valid email address."),
  phone: yup
    .string()
    .trim()
    .required("Phone number is required.")
    .matches(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  password: yup
    .string()
    .required("Password is required.")
    .min(8, "Use at least 8 characters.")
    .matches(/[A-Z]/, "Add an uppercase letter.")
    .matches(/[a-z]/, "Add a lowercase letter.")
    .matches(/[0-9]/, "Add a number.")
    .matches(/[^A-Za-z0-9\s]/, "Add a special character."),
  confirmPassword: yup
    .string()
    .required("Confirm your password.")
    .oneOf([yup.ref("password")], "Passwords must match."),
});
