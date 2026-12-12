import { requireAccount } from "@/service/helper/server-auth.function";

export default async function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAccount(["admin", "vendor"]);
  return children;
}
