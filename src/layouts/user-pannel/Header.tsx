"use client";
import { ModeToggle } from "@/components/mode-toggle";
import Link from "next/link";
import {
  ChevronDown,
  CircleHelp,
  Headphones,
  Heart,
  LayoutDashboard,
  MapPin,
  Phone,
  Search,
  ShoppingCart,
  UserRound,
} from "lucide-react";
import { Action } from "@/components/Action";
import { container } from "@/lib/classes";
import AuthDialog from "@/components/AuthDialog";
import useAuthStore from "@/store/useAuthStore";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { FormEvent } from "react";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { categoryLink } from "@/data";
import { useCatalog } from "@/store/useCatalogStore";
import { useSearch, useShopping } from "@/store/useShoppingStore";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      href="/"
      className="inline-flex shrink-0 items-center gap-3 text-2xl font-bold tracking-tight sm:text-[32px]"
    >
      <span
        aria-hidden
        className={`relative grid size-9 place-items-center rounded-full ${footer ? "bg-[#fa8232]" : "bg-white"}`}
      >
        <span
          className={`size-4 rounded-full border-[4px] ${footer ? "border-[#191c1f]" : "border-[#1b6392]"}`}
        />
      </span>
      CLICON
    </Link>
  );
}

export default function Header() {
  const { user, openAuthDialog, userLogout } = useAuthStore();
  const categories = useCatalog((state) => state.categories);
  const discount = useCatalog((state) =>
    state.products.reduce((largest, product) => {
      if (!product.old_price || product.stock === 0) return largest;
      return Math.max(
        largest,
        Math.floor(100 * (1 - product.price / product.old_price)),
      );
    }, 0),
  );
  const cartCount = useShopping((state) =>
    Object.values(state.cart).reduce((sum, quantity) => sum + quantity, 0),
  );
  const wishlistCount = useShopping((state) => state.wishlist.length);
  const search = useSearch((state) => state.search);
  const setSearch = useSearch((state) => state.setSearch);
  const router = useRouter();
  const canAccessDashboard = user?.role === "admin" || user?.role === "vendor";

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = search.trim();
    router.push(
      query ? `/products?q=${encodeURIComponent(query)}` : "/products",
    );
  }

  async function handleLogout() {
    const response = await userLogout();
    if (response.success) {
      toast.success(response.message);
      router.push("/");
      router.refresh();
    } else {
      toast.error(response.message);
    }
  }

  return (
    <header>
      <div className="hidden bg-[#191c1f] text-white group-has-[#store-home]:block">
        <div
          className={`${container} flex flex-wrap items-center justify-between gap-3 py-2.5`}
        >
          <p className="flex items-center gap-2 text-lg font-bold">
            <span className="-rotate-3 bg-[#f3de6d] px-2 py-1 text-[#191c1f]">
              Black
            </span>{" "}
            Friday
          </p>
          <p className="hidden items-center gap-2 text-sm sm:flex">
            {discount > 0 ? (
              <>
                Up to{" "}
                <strong className="text-3xl text-[#efd33d]">{discount}%</strong>{" "}
                OFF
              </>
            ) : (
              "Explore electronics and accessories"
            )}
          </p>
          <Action
            href="/products"
            className="h-9 bg-[#efd33d] text-xs hover:bg-[#f3de6d]"
          >
            Shop now
          </Action>
        </div>
      </div>
      <div className="bg-[#1b6392] text-white">
        <div className="border-b border-white/20">
          <div
            className={`${container} flex flex-wrap items-center justify-between gap-2 py-2.5 text-sm`}
          >
            <p>Welcome to Clicon online eCommerce store.</p>
            <ModeToggle />
          </div>
        </div>
        <div
          className={`${container} grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-4 py-4 md:grid-cols-[1fr_minmax(260px,650px)_1fr] md:py-5`}
        >
          <Brand />
          <form
            onSubmit={submitSearch}
            className="relative col-span-2 row-start-2 md:col-span-1 md:col-start-2 md:row-start-1"
          >
            <Input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              aria-label="Search for products"
              placeholder="Search for anything..."
              className="h-11 w-full rounded-sm bg-white dark:bg-card pr-12 pl-4 text-sm text-[#191c1f] placeholder:text-[#68767c]"
            />
            <Button
              type="submit"
              variant="ghost"
              aria-label="Search"
              className="absolute top-1/2 right-1 -translate-y-1/2 text-[#191c1f]"
            >
              <Search size={20} aria-hidden />
            </Button>
          </form>
          <nav
            aria-label="Shopping shortcuts"
            className="flex items-center justify-end gap-4 sm:gap-5"
          >
            <Link
              href="/cart"
              className="relative"
              aria-label={`Shopping cart, ${cartCount} items`}
            >
              <ShoppingCart size={24} aria-hidden />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full bg-white dark:bg-card px-0.5 text-[10px] font-bold text-[#1b6392]">
                  {cartCount}
                </span>
              )}
            </Link>
            <Link
              href="/wishlist"
              className="relative"
              aria-label={`Wishlist, ${wishlistCount} items`}
            >
              <Heart size={24} aria-hidden />
              {wishlistCount > 0 && (
                <span className="absolute -top-2 -right-2 grid min-w-4 place-items-center rounded-full bg-white dark:bg-card px-0.5 text-[10px] font-bold text-[#1b6392]">
                  {wishlistCount}
                </span>
              )}
            </Link>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 rounded-sm px-2 py-2 text-sm font-semibold text-white hover:bg-white/10">
                  <UserRound size={20} aria-hidden /> Account
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => router.push("/account")}>
                    My account
                  </DropdownMenuItem>
                  {canAccessDashboard && (
                    <DropdownMenuItem
                      onClick={() => router.push("/admin/dashboard")}
                    >
                      Admin dashboard
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={handleLogout}>
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                variant="ghost"
                onClick={openAuthDialog}
                className="gap-2 rounded-sm px-2 font-semibold text-white hover:bg-white/10 hover:text-white"
              >
                <UserRound size={20} aria-hidden /> Sign In
              </Button>
            )}
            <AuthDialog />
          </nav>
        </div>
      </div>
      <div className="border-b border-[#e4e7e9] dark:border-border">
        <nav
          aria-label="Main navigation"
          className={`${container} flex items-center gap-4 overflow-x-auto py-3 text-sm whitespace-nowrap text-[#5f6c72] dark:text-muted-foreground sm:gap-7`}
        >
          <DropdownMenu>
            <DropdownMenuTrigger className="flex items-center gap-2 rounded-sm bg-[#f2f4f5] dark:bg-muted px-4 py-2.5 font-semibold text-[#191c1f]">
              All Category <ChevronDown size={16} aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              <DropdownMenuItem onClick={() => router.push("/products")}>
                All products
              </DropdownMenuItem>
              {categories.map(({ id, name }) => (
                <DropdownMenuItem
                  key={id}
                  onClick={() => router.push(categoryLink(id))}
                >
                  {name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Link
            className="flex items-center gap-1.5 hover:underline"
            href="/track-order"
          >
            <MapPin size={18} aria-hidden /> Track Order
          </Link>
          <Link
            className="flex items-center gap-1.5 hover:underline"
            href="/compare"
          >
            <span aria-hidden className="text-lg">
              ⇄
            </span>{" "}
            Compare
          </Link>
          <Link
            className="flex items-center gap-1.5 hover:underline"
            href="/contact"
          >
            <Headphones size={18} aria-hidden /> Customer Support
          </Link>
          <Link
            className="flex items-center gap-1.5 hover:underline"
            href="/faq"
          >
            <CircleHelp size={18} aria-hidden /> Need Help
          </Link>
          {canAccessDashboard && (
            <Link
              href="/admin/dashboard"
              className="flex items-center gap-1.5 hover:underline"
            >
              <LayoutDashboard size={18} aria-hidden /> Admin Dashboard
            </Link>
          )}
          <span className="ml-auto hidden items-center gap-2 text-[#191c1f] lg:flex">
            <Phone size={18} aria-hidden /> +1 (202) 555-0148
          </span>
        </nav>
      </div>
    </header>
  );
}
