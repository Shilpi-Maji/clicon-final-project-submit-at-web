import * as yup from "yup";

export const productSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Full name is required")
    .min(3, "Name must contain at least 3 characters")
    .max(50, "Name cannot exceed 50 characters"),
  category: yup.string().trim().required("categoryis required"),
  price: yup
    .string()
    .required("Price is required")
    .test(
      "price",
      "Enter a positive price with up to two decimals",
      (value) => /^\d+(\.\d{1,2})?$/.test(value ?? "") && Number(value) > 0,
    ),
  description: yup.string().trim().max(2000).defined(),
  tags: yup.string().trim().max(200).optional(),
  stock: yup
    .number()
    .typeError("Enter a stock quantity")
    .integer()
    .min(0)
    .required(),
  imageurl: yup
    .mixed<File>()
    .optional()
    .test(
      "image",
      "Use a PNG, JPG or WebP up to 5 MB",
      (file) =>
        !file ||
        (file.size <= 5242880 &&
          ["image/jpeg", "image/png", "image/webp"].includes(file.type)),
    ),
});

export type ProductPayloadType = yup.InferType<typeof productSchema>;
