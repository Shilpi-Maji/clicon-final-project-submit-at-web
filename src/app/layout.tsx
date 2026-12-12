import type { Metadata } from "next";
import "./globals.css";
import Provider from "./provider";

export const metadata: Metadata = {
  title: { default: "Clicon", template: "%s | Clicon" },
  description: "Explore electronics and accessories at Clicon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html suppressHydrationWarning lang="en" className="min-h-full antialiased">
      <body className="group flex min-h-screen flex-col font-[Arial,sans-serif] bg-background text-foreground">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
