"use client";
import { toast } from "sonner";
import { getErrorMessage } from "@/service/helper/global.helper";
import ProductDialog from "@/components/ProductDialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import useAuthStore from "@/store/useAuthStore";
import useProductStore from "@/store/useProductStore";

import { Delete, Edit } from "lucide-react";
import { useEffect } from "react";

const Products = () => {
  const role = useAuthStore((state) => state.user?.role);
  const {
    isLoading,
    isError,
    openProductDialog,
    fetchAdminProductsList,
    adminProducts,
    statusUpdate,
    deleteProduct,
  } = useProductStore();

  useEffect(() => {
    fetchAdminProductsList();
  }, [fetchAdminProductsList]);
  return (
    <div className="[contain-inline-size]">
      <div className="space-y-6 p-4 sm:p-6">
        {/* Page Header */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Product Management
            </h1>

            <p className="mt-1 text-sm text-muted-foreground">
              Add and manage your product categories.
            </p>
          </div>

          <Button onClick={() => openProductDialog()}>Add Product</Button>
          <ProductDialog />
        </div>

        {/* Product Table */}
        <div className="overflow-hidden rounded-xl border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead>Created At</TableHead>
                <TableHead>User ID</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    <span role="status">Loading products...</span>
                  </TableCell>
                </TableRow>
              ) : isError ? (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-24 text-center text-destructive"
                  >
                    <span role="alert">{isError}</span>
                  </TableCell>
                </TableRow>
              ) : adminProducts?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center">
                    No products found.
                  </TableCell>
                </TableRow>
              ) : (
                adminProducts?.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar size="lg">
                          <AvatarImage
                            src={product.image || undefined}
                            alt=""
                          />
                          <AvatarFallback>—</AvatarFallback>
                        </Avatar>

                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-xs text-muted-foreground">
                            ID {product.id}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>{product.category ?? "—"}</TableCell>
                    <TableCell className="text-right">
                      {product.price ?? "—"}
                    </TableCell>
                    {/* <TableCell>
                      {product.isPublished ? "Published" : "Unpublished"}
                    </TableCell> */}

                    <TableCell>{product.created_at ?? "—"}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div>
                          <p className="font-medium">
                            {product.creater?.name ?? "Clicon"}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            Email {product.creater?.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    <TableCell>
                      <div>
                        {role === "admin" && (
                          <Switch
                            checked={product.isPublished}
                            className="peer"
                            onCheckedChange={() =>
                              statusUpdate({
                                id: product.id,
                                isPublished: product.isPublished,
                              })
                            }
                          />
                        )}
                        <Button
                          aria-label="Edit product"
                          disabled={role !== "admin" && product.isPublished}
                          onClick={() => openProductDialog(product)}
                        >
                          <Edit />
                        </Button>
                        <Button
                          aria-label="Delete product"
                          disabled={role !== "admin" && product.isPublished}
                          onClick={async () => {
                            if (!window.confirm("Delete this product?")) return;
                            try {
                              await deleteProduct(product.id);
                            } catch (error) {
                              toast.error(getErrorMessage(error));
                            }
                          }}
                        >
                          <Delete />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default Products;
