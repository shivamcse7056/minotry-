"use client";

import React, { useCallback, useEffect } from "react";
import Link from "next/link";
import { Boxes, Heart, LogIn, UserPlus, X } from "lucide-react";
import { Button } from "@/components/ui";
import { ROUTES, STOREFRONT_CONSTANTS, UI_MESSAGES } from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setMobileDrawerOpen } from "@/store/slices/ui.slice";
import { selectMobileDrawerOpen } from "@/store/selectors/ui.selectors";

export function MobileMenuDrawer() {
  const dispatch = useAppDispatch();
  const open = useAppSelector(selectMobileDrawerOpen);
  const { isAuthenticated, user } = useAuth();
  const { wishlistCount } = useCart();

  const close = useCallback(() => {
    dispatch(setMobileDrawerOpen(false));
  }, [dispatch]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
    >
      <div
        className="fixed inset-0 bg-ink/45 backdrop-blur-[2px]"
        onClick={close}
        aria-hidden="true"
      />
      <div className="relative z-10 flex h-full w-[82%] max-w-xs flex-col bg-surface shadow-2xl shadow-ink/25">
        <div className="flex h-16 items-center justify-between border-b border-ink/10 px-5">
          <Link href={ROUTES.HOME} onClick={close} className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-surface">
              <Boxes className="h-4.5 w-4.5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-ink">
              {UI_MESSAGES.APP_NAME}
            </span>
          </Link>
          <button
            type="button"
            onClick={close}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-ink/60 hover:bg-ink/5 hover:text-ink cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {STOREFRONT_CONSTANTS.NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={close}
              className="flex items-center rounded-xl px-4 py-3 text-[15px] font-semibold text-ink/85 hover:bg-primary/10 hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#featured"
            onClick={close}
            className="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold text-ink/85 hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <span className="flex items-center gap-2.5">
              <Heart className="h-4 w-4" /> Wishlist
            </span>
            <span className="font-mono text-xs text-ink/50">{wishlistCount}</span>
          </Link>

          {isAuthenticated && (
            <div className="pt-4 mt-4 border-t border-ink/10 space-y-1">
              <p className="px-4 pb-1 text-[11px] font-semibold uppercase tracking-wider text-ink/45">
                {user?.name}
              </p>
              <Link
                href={ROUTES.DASHBOARD}
                onClick={close}
                className="flex rounded-xl px-4 py-2.5 text-sm font-medium text-ink/80 hover:bg-ink/5"
              >
                Dashboard
              </Link>
              <Link
                href={ROUTES.SESSIONS}
                onClick={close}
                className="flex rounded-xl px-4 py-2.5 text-sm font-medium text-ink/80 hover:bg-ink/5"
              >
                Active Sessions
              </Link>
              <Link
                href={ROUTES.SETTINGS}
                onClick={close}
                className="flex rounded-xl px-4 py-2.5 text-sm font-medium text-ink/80 hover:bg-ink/5"
              >
                Settings
              </Link>
            </div>
          )}
        </nav>

        {!isAuthenticated && (
          <div className="border-t border-ink/10 p-4 space-y-2.5 safe-pb">
            <Link href={ROUTES.LOGIN} onClick={close} className="block">
              <Button
                fullWidth
                variant="outline"
                leftIcon={<LogIn className="h-4 w-4" />}
              >
                Sign in
              </Button>
            </Link>
            <Link href={ROUTES.REGISTER} onClick={close} className="block">
              <Button
                fullWidth
                variant="primary"
                leftIcon={<UserPlus className="h-4 w-4" />}
              >
                Create account
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
