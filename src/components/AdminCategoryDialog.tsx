"use client";

import { Plus, Loader2, ImagePlus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import useCategoryStore from "@/store/useCategoryStore";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";

import { CategoryPayload } from "@/types/interface/category.interface";
import { categorySchema } from "@/service/validation/category.validation";

import { toast } from "sonner";

const AdminCategoryDialog = () => {
  const {
    categoryDialog,
    openCategoryDialog,
    closeCategoryDialog,
    addCategory,
    isLoading,
    isSubmitting,
  } = useCategoryStore();

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<CategoryPayload>({
    resolver: yupResolver(categorySchema),
    defaultValues: {
      name: "",
    },
  });

  const onSubmit = async (data: CategoryPayload) => {
    const response = await addCategory(data);

    if (response.success) {
      toast.success(response.message);
      reset();
    } else {
      toast.error(response.message);
    }
  };

  return (
    <Dialog
      open={categoryDialog}
      onOpenChange={(open) => {
        if (open) {
          openCategoryDialog();
        } else if (!isSubmitting) {
          closeCategoryDialog();
          reset();
        }
      }}
    >
      <DialogTrigger
        render={
          <Button
            type="button"
            className="bg-emerald-600 text-white hover:bg-emerald-700"
          />
        }
      >
        <Plus aria-hidden="true" />
        Add Category
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Category</DialogTitle>

          <DialogDescription>
            Use a short name, such as Electronics.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="category-name">Category name</Label>

            <Input
              id="category-name"
              placeholder="Enter category name"
              disabled={isSubmitting}
              {...register("name")}
            />

            {errors.name && (
              <p className="text-xs text-red-500">{errors.name.message}</p>
            )}
          </div>


          {/* Image Upload */}
          <div className="space-y-2">
            <Label htmlFor="category-image">Category image (optional)</Label>

            <Input
              id="category-image"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              disabled={isSubmitting}
              onChange={(event) =>
                setValue("image", event.target.files?.[0], {
                  shouldValidate: true,
                })
              }
            />

            {errors.image && (
              <p className="text-xs text-red-500">{errors.image.message}</p>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              disabled={isSubmitting}
              onClick={() => {
                closeCategoryDialog();
                reset();
              }}
            >
              Close
            </Button>

            <Button
              type="submit"
              disabled={isLoading || isSubmitting}
              className="bg-emerald-600 text-white hover:bg-emerald-700"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Category"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AdminCategoryDialog;
