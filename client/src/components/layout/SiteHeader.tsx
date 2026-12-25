"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Boxes,
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  Search,
  Settings,
  Shield,
  ShoppingBag,
  Smartphone,
  X,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";
import {
  ROLE_LABELS,
  ROLES,
  ROUTES,
  STOREFRONT_CONSTANTS,
  UI_MESSAGES,
} from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { usePermission } from "@/hooks/usePermission";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  dismissAnnouncement,
  setSearchQuery,
} from "@/store/slices/cart.slice";
import { setMobileDrawerOpen } from "@/store/slices/ui.slice";
import {
  selectAnnouncementDismissed,
  selectSearchQuery,
} from "@/store/selectors/cart.selectors";
import { CartDrawer } from "./CartDrawer";
import { MobileMenuDrawer } from "./MobileMenuDrawer";

export function SiteHeader() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, initials, isAuthenticated, logout } = useAuth();
  const { hasRole } = usePermission();
  const { count, wishlistCount, openDrawer } = useCart();

  const searchQuery = useAppSelector(selectSearchQuery);
  const announcementDismissed = useAppSelector(selectAnnouncementDismissed);

  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const handleSearchChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      dispatch(setSearchQuery(event.target.value));
    },
    [dispatch]
  );

  const handleSearchSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      setSearchOpen(false);
      const q = searchQuery.trim();
      router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products");
    },
    [router, searchQuery]
  );

  const handleLogout = useCallback(async () => {
    setAccountMenuOpen(false);
    try {
      await logout();
    } finally {
      router.replace(ROUTES.LOGIN);
    }
  }, [logout, router]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setAccountMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-ink/10 bg-surface/95 backdrop-blur-md">
        {/* Dismissible top promo announcement bar */}
        {!announcementDismissed && (
          <div className="bg-ink text-surface text-xs">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
              <p className="truncate flex-1 text-center font-medium">
                {STOREFRONT_CONSTANTS.ANNOUNCEMENT_BAR.TEXT}
              </p>
              <button
                type="button"
                onClick={() => dispatch(dismissAnnouncement())}
                aria-label="Dismiss announcement"
                className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-surface/65 hover:text-surface cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Main navigation bar */}
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          {/* Left: Mobile menu + Brand */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => dispatch(setMobileDrawerOpen(true))}
              aria-label="Open menu"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-xl text-ink/75 hover:bg-ink/5 hover:text-ink cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              href={ROUTES.HOME}
              className="flex items-center gap-2.5 shrink-0"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-surface shadow-sm shadow-primary/20">
                <Boxes className="h-5 w-5" />
              </span>
              <span className="text-lg font-bold tracking-tight text-ink">
                {UI_MESSAGES.APP_NAME}
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav Links */}
          <nav
            aria-label="Storefront navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {STOREFRONT_CONSTANTS.NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-ink/75 hover:bg-ink/5 hover:text-primary transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {isAuthenticated && (
              <Link
                href={ROUTES.DASHBOARD}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
              >
                Dashboard
              </Link>
            )}
          </nav>

          {/* Right: Search, Wishlist, Cart, Auth */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Desktop inline search */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden xl:flex items-center relative w-56"
            >
              <Search className="pointer-events-none absolute left-3 h-4 w-4 text-ink/40" />
              <input
                type="search"
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search products..."
                aria-label="Search products"
                className="h-10 w-full rounded-full border border-ink/12 bg-ink/[0.03] pl-9 pr-3 text-sm text-ink placeholder:text-ink/40 focus:border-primary focus:bg-surface transition-colors"
              />
            </form>

            {/* Tablet/Mobile search toggle */}
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Toggle search"
              className="flex xl:hidden h-10 w-10 items-center justify-center rounded-xl text-ink/75 hover:bg-ink/5 hover:text-ink cursor-pointer"
            >
              <Search className="h-5 w-5" />
            </button>

            {/* Wishlist indicator */}
            <Link
              href="/#featured"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative hidden sm:flex h-10 w-10 items-center justify-center rounded-xl text-ink/75 hover:bg-ink/5 hover:text-primary transition-colors"
            >
              <Heart className="h-5 w-5" />
              {wishlistCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-ink px-1 text-[10px] font-bold font-mono text-surface">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart button */}
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping bag (${count} items)`}
              className="relative flex h-10 w-10 items-center justify-center rounded-xl text-ink/80 hover:bg-ink/5 hover:text-primary transition-colors cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute right-1 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold font-mono text-surface">
                  {count}
                </span>
              )}
            </button>

            {/* Auth-aware action */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setAccountMenuOpen((prev) => !prev)}
                  aria-expanded={accountMenuOpen}
                  aria-label="Open account menu"
                  className="flex h-10 items-center gap-2 rounded-full border border-ink/12 bg-surface pl-1.5 pr-2.5 hover:border-primary/40 transition-colors cursor-pointer"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-surface text-xs font-bold">
                    {initials}
                  </span>
                  <span className="hidden md:inline text-xs font-semibold text-ink max-w-[96px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                  <ChevronDown className="hidden md:inline h-3.5 w-3.5 text-ink/50" />
                </button>

                {accountMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-ink/12 bg-surface p-2 shadow-xl shadow-ink/12 z-50">
                    <div className="px-3 py-2.5 border-b border-ink/10 mb-1">
                      <p className="text-sm font-bold text-ink truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-ink/55 truncate">
                        {user.email}
                      </p>
                      <Badge variant="primary" className="mt-1.5">
                        {ROLE_LABELS[user.role]}
                      </Badge>
                    </div>

                    <Link
                      href={ROUTES.DASHBOARD}
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink/80 hover:bg-ink/5 hover:text-primary"
                    >
                      <Boxes className="h-4 w-4" /> Dashboard
                    </Link>
                    <Link
                      href={ROUTES.SESSIONS}
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink/80 hover:bg-ink/5 hover:text-primary"
                    >
                      <Smartphone className="h-4 w-4" /> Active Sessions
                    </Link>
                    <Link
                      href={ROUTES.SETTINGS}
                      onClick={() => setAccountMenuOpen(false)}
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink/80 hover:bg-ink/5 hover:text-primary"
                    >
                      <Settings className="h-4 w-4" /> Settings
                    </Link>
                    {hasRole(ROLES.ADMIN) && (
                      <Link
                        href={ROUTES.ADMIN_USERS}
                        onClick={() => setAccountMenuOpen(false)}
                        className="flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink/80 hover:bg-ink/5 hover:text-primary"
                      >
                        <Shield className="h-4 w-4" /> Team &amp; Roles
                      </Link>
                    )}

                    <div className="mt-1 border-t border-ink/10 pt-1">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium text-ink/80 hover:bg-ink/5 hover:text-ink cursor-pointer"
                      >
                        <LogOut className="h-4 w-4" /> Sign out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2 pl-1">
                <Link href={ROUTES.LOGIN}>
                  <Button variant="ghost" size="sm">
                    Sign in
                  </Button>
                </Link>
                <Link href={ROUTES.REGISTER}>
                  <Button variant="primary" size="sm">
                    Join free
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Expandable mobile/tablet search bar */}
        {searchOpen && (
          <div className="xl:hidden border-t border-ink/10 bg-surface px-4 py-3 sm:px-6">
            <form onSubmit={handleSearchSubmit} className="relative flex gap-2">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/40" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={handleSearchChange}
                placeholder="Search SKU, gear, headphones, bottles..."
                className="h-11 flex-1 rounded-xl border border-ink/15 bg-surface pl-10 pr-4 text-base text-ink placeholder:text-ink/40 focus:border-primary"
              />
              <Button type="submit" size="sm" className="h-11">
                Find
              </Button>
            </form>
          </div>
        )}
      </header>

      <MobileMenuDrawer />
      <CartDrawer />
    </>
  );
}
