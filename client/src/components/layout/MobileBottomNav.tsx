"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePermission } from "@/hooks/usePermission";
import { cn } from "@/utils/cn";
import { NAV_ITEMS } from "./Sidebar";

export const MobileBottomNav = React.memo(function MobileBottomNav() {
  const pathname = usePathname();
  const { hasRole } = usePermission();

  const visibleItems = useMemo(
    () =>
      NAV_ITEMS.filter(
        (item) => !item.roles || item.roles.length === 0 || hasRole(...item.roles)
      ),
    [hasRole]
  );

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 flex lg:hidden border-t border-ink/10 bg-surface/95 backdrop-blur-md safe-pb"
    >
      <div
        className="grid w-full px-2 pt-1.5"
        style={{
          gridTemplateColumns: `repeat(${visibleItems.length}, minmax(0, 1fr))`,
        }}
      >
        {visibleItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          const shortLabel = label.split(" ")[0];
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 rounded-xl py-2 text-[11px] font-semibold transition-colors",
                isActive ? "text-primary" : "text-ink/55 hover:text-ink"
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-11 items-center justify-center rounded-full transition-colors",
                  isActive && "bg-primary/12"
                )}
              >
                <Icon className="h-4.5 w-4.5" />
              </span>
              <span className="truncate">{shortLabel}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
});
