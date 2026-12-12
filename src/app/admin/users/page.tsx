"use client";

import { SupportRequests } from "@/components/SupportRequests";
import useUsersStore from "@/store/useUsersStore";
import { useEffect } from "react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2 } from "lucide-react";

const Users = () => {
  const { isLoading, isError, users, fetchUserList, roleUpdate } =
    useUsersStore();

  useEffect(() => {
    fetchUserList();
  }, [fetchUserList]);

  return (
    <div className="space-y-6 p-4 sm:p-6">
      {isError && <p role="alert">{isError}</p>}
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            User Management
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage users, view account details, and update user roles.
          </p>
        </div>
      </div>

      {/* User Table Card */}
      <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
        {/* Table Header */}
        <div className="flex flex-col gap-2 border-b p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold text-foreground">All Users</h2>
            <p className="text-sm text-muted-foreground">
              View and manage registered users.
            </p>
          </div>

          <div className="text-sm text-muted-foreground">
            Total Users:{" "}
            <span className="font-semibold text-foreground">
              {users?.length ?? 0}
            </span>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50 hover:bg-muted/50">
                <TableHead className="min-w-40 font-semibold">User</TableHead>
                <TableHead className="min-w-52 font-semibold">
                  Email Address
                </TableHead>
                <TableHead className="min-w-32 font-semibold">Phone</TableHead>
                <TableHead className="min-w-32 font-semibold">Role</TableHead>
              </TableRow>
            </TableHeader>

            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-40 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Loader2 className="h-7 w-7 animate-spin text-primary" />
                      <span className="text-sm text-muted-foreground">
                        Loading users...
                      </span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : users?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="h-40 text-center">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <p className="font-medium">No users found</p>
                      <p className="text-sm text-muted-foreground">
                        Registered users will appear here.
                      </p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                users?.map((user) => (
                  <TableRow
                    key={user.id}
                    className="transition-colors hover:bg-muted/30"
                  >
                    {/* User Details */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold uppercase text-primary">
                          {user.name?.charAt(0) || "U"}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-medium text-foreground">
                            {user.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            ID: {user.auth_user_id?.slice(0, 8)}...
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Email */}
                    <TableCell className="text-sm text-muted-foreground">
                      {user.email}
                    </TableCell>

                    {/* Phone */}
                    <TableCell className="text-sm text-muted-foreground">
                      {user.phone}
                    </TableCell>

                    {/* Role */}
                    <TableCell>
                      <select
                        className="h-9 w-full max-w-32 rounded-lg border border-input bg-background px-3 text-sm font-medium capitalize shadow-sm outline-none transition-colors hover:bg-muted focus:ring-2 focus:ring-ring"
                        value={user.role}
                        onChange={(e) =>
                          roleUpdate({
                            id: user.id,
                            role: e.target.value,
                          })
                        }
                      >
                        <option value="user">User</option>
                        <option value="vendor">Vendor</option>
                      </select>
                    </TableCell>

                    {/* Actions */}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      <SupportRequests staff />
    </div>
  );
};

export default Users;
