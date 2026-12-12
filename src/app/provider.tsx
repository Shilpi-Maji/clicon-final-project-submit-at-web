import { ThemeProvider } from "@/components/theme-provider";
import StoreSession from "@/components/StoreSession";
import { Toaster } from "sonner";

const Providers = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        disableTransitionOnChange
      >
        <Toaster position="top-right" richColors closeButton />
        <StoreSession>{children}</StoreSession>
      </ThemeProvider>
    </div>
  );
};

export default Providers;
