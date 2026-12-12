import { requireAccount } from "@/service/helper/server-auth.function";

export default async function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAccount();
  return children;
}
