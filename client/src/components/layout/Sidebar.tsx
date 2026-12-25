"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Boxes,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Shield,
  Smartphone,
} from "lucide-react";
import { ROLES, ROUTES, UI_MESSAGES, type UserRole } from "@/constants";
import { usePermission } from "@/hooks/usePermission";
import { cn } from "@/utils/cn";

export interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  roles?: UserRole[];
}

export const NAV_ITEMS: NavItem[] = [
  { href: ROUTES.DASHBOARD, label: "Dashboard", icon: LayoutDashboard },
  { href: ROUTES.SESSIONS, label: "Active Sessions", icon: Smartphone },
  { href: ROUTES.SETTINGS, label: "Account Settings", icon: Settings },
  {
    href: ROUTES.ADMIN_USERS,
    label: "Team & Roles",
    icon: Shield,
    roles: [ROLES.ADMIN],
  },
];

export const Sidebar = React.memo(function Sidebar({
  collapsed,
  onToggleCollapse,
}: {
  collapsed: boolean;
  onToggleCollapse: () => void;
}) {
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
    <aside
      className={cn(
        "hidden lg:flex flex-col border-r border-ink/10 bg-surface transition-[width] duration-200 shrink-0",
        collapsed ? "w-[78px]" : "w-[252px]"
      )}
    >
      <div className="flex h-16 items-center justify-between px-4 border-b border-ink/10">
        <Link
          href={ROUTES.DASHBOARD}
          className="flex items-center gap-2.5 overflow-hidden"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-surface shadow-sm shadow-primary/20">
            <Boxes className="h-5 w-5" />
          </span>
          {!collapsed && (
            <span className="text-lg font-bold tracking-tight text-ink truncate">
              {UI_MESSAGES.APP_NAME}
            </span>
          )}
        </Link>
      </div>

      <nav aria-label="Primary navigation" className="flex-1 p-3 space-y-1.5">
        {visibleItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              title={collapsed ? label : undefined}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary text-surface shadow-sm shadow-primary/20"
                  : "text-ink/70 hover:bg-ink/5 hover:text-ink",
                collapsed && "justify-center px-0"
              )}
            >
              <Icon className="h-4.5 w-4.5 shrink-0" />
              {!collapsed && <span className="truncate">{label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-ink/10">
        <button
          type="button"
          onClick={onToggleCollapse}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-ink/60 hover:bg-ink/5 hover:text-ink transition-colors cursor-pointer",
            collapsed && "justify-center px-0"
          )}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <>
              <PanelLeftClose className="h-4 w-4" />
              <span>Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
});
