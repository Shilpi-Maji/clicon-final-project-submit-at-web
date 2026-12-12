"use client";

import { useEffect } from "react";
import { Loader2, FolderOpen, CalendarDays } from "lucide-react";

import AdminCategoryDialog from "@/components/AdminCategoryDialog";
import useCategoryStore from "@/store/useCategoryStore";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";

const Category = () => {
  const { categories, isLoading, isError, fetchCategoryList } =
    useCategoryStore();

  useEffect(() => {
    fetchCategoryList();
  }, [fetchCategoryList]);

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {/* Page Header */}

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Category Management
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Add and manage your product categories.
          </p>
        </div>

        <AdminCategoryDialog />
      </div>

      {/* Category Section Header */}

      <div className="flex items-center justify-between border-b pb-4">
        <div>
          <h2 className="text-lg font-semibold">All Categories</h2>

          <p className="text-sm text-muted-foreground">
            View your product categories.
          </p>
        </div>

        <div className="rounded-lg bg-muted px-4 py-2 text-sm">
          Total Categories:{" "}
          <span className="font-semibold">{categories.length}</span>
        </div>
      </div>

      {/* Loading State */}

      {isLoading ? (
        <div className="flex min-h-60 flex-col items-center justify-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />

          <p className="text-sm text-muted-foreground">Loading categories...</p>
        </div>
      ) : isError && categories.length === 0 ? (
        /* Error State */

        <div className="flex min-h-60 items-center justify-center rounded-xl border">
          <p className="text-sm text-red-500">{isError}</p>
        </div>
      ) : categories.length === 0 ? (
        /* Empty State */

        <div className="flex min-h-60 flex-col items-center justify-center gap-3 rounded-xl border border-dashed">
          <div className="rounded-full bg-muted p-4">
            <FolderOpen className="h-10 w-10 text-muted-foreground" />
          </div>

          <h3 className="text-lg font-semibold">No categories found</h3>

          <p className="text-sm text-muted-foreground">
            Add your first category to get started.
          </p>
        </div>
      ) : (
        /* Category Card Grid */

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => (
            <Card
              key={category.id}
              className="group gap-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:shadow-lg"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-600 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    <FolderOpen className="h-6 w-6" />
                  </div>

                  <span className="text-xs font-medium text-muted-foreground">
                    #{index + 1}
                  </span>
                </div>
              </CardHeader>

              <CardContent>
                <CardTitle className="break-words text-lg font-semibold capitalize">
                  {category.name}
                </CardTitle>

                <p className="mt-1 text-sm text-muted-foreground">
                  Product Category
                </p>
              </CardContent>

              <CardFooter className="border-t pt-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <CalendarDays className="h-4 w-4" />

                  <span>
                    Created:{" "}
                    {new Date(category.created_at).toLocaleDateString("en-IN")}
                  </span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Category;
