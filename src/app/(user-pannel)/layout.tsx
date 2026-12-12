import type { Metadata } from "next";
import Header from "@/layouts/user-pannel/Header";
import Footer from "@/layouts/user-pannel/Footer";

export const metadata: Metadata = {
  title: "Clicon",
  description: "Clicon electronics marketplace",
};

export default function UserLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
