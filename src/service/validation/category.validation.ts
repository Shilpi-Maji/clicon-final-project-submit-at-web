import * as yup from "yup";

export const categorySchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Category name is required")
    .max(50, "Category name cannot exceed 50 characters"),
  
  image: yup
    .mixed<File>()
    .optional()
    .test(
      "category-image",
      "Choose a PNG, JPG or WebP image up to 5 MB.",
      (file) => {
        if (!file) return true;

        const allowedTypes = ["image/png", "image/jpeg", "image/webp"];
        return allowedTypes.includes(file.type) && file.size <= 5 * 1024 * 1024;
      },
    ),
});
