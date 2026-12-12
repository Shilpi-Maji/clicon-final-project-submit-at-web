"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import { toast } from "sonner";
import { supabase } from "@/lib/supabaseClient";
import { setRouteCookies } from "@/service/helper/auth.function";
import { getUserProfile } from "@/service/helper/user.function";
import { getErrorMessage } from "@/service/helper/global.helper";
import useAuthStore from "@/store/useAuthStore";
import useOrdersStore from "@/store/useOrdersStore";
import { useCatalog } from "@/store/useCatalogStore";
import { useShopping } from "@/store/useShoppingStore";

export default function Provider({ children }: { children: ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    void useShopping.persist.rehydrate();
  }, []);

  const path = usePathname();
  useEffect(() => {
    if (!path.startsWith("/admin")) void useCatalog.getState().load();
  }, [path]);

  useEffect(() => {
    let revision = 0;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY") {
        revision += 1;
        useAuthStore.setState({ user: null, recovery: true, ready: true });
        router.replace("/reset-password");
        return;
      }
      if (event === "TOKEN_REFRESHED" || event === "USER_UPDATED") return;
      const request = ++revision;
      if (!session) {
        setRouteCookies(null);
        useOrdersStore.getState().clear();
        useAuthStore.setState({ user: null, ready: true, recovery: false });
        return;
      }

      window.setTimeout(async () => {
        if (
          request !== revision ||
          useAuthStore.getState().isLoading ||
          useAuthStore.getState().recovery
        )
          return;
        try {
          const user = await getUserProfile(session.user);
          if (request === revision) {
            setRouteCookies(user.role);
            useAuthStore.setState({ user, ready: true });
          }
        } catch (error) {
          if (request !== revision) return;
          useAuthStore.setState({ user: null, ready: true });
          toast.error(getErrorMessage(error));
        }
      }, 0);
    });
    return () => {
      revision += 1;
      subscription.unsubscribe();
    };
  }, [router]);

  return children;
}
