"use client";

import React, { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { toggleSidebar } from "@/store/slices/ui.slice";
import { selectSidebarCollapsed } from "@/store/selectors/ui.selectors";
import { MobileBottomNav } from "./MobileBottomNav";
import { Sidebar } from "./Sidebar";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { TopBar } from "./TopBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const collapsed = useAppSelector(selectSidebarCollapsed);

  const handleToggleCollapse = useCallback(() => {
    dispatch(toggleSidebar());
  }, [dispatch]);

  return (
    <div className="min-h-dvh flex flex-col bg-surface text-ink">
      <SiteHeader />

      <div className="flex flex-1 min-w-0">
        <Sidebar collapsed={collapsed} onToggleCollapse={handleToggleCollapse} />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 pb-24 lg:pb-12 max-w-6xl w-full mx-auto min-w-0">
          <TopBar />
          {children}
        </main>
      </div>

      <div className="hidden lg:block">
        <SiteFooter />
      </div>

      <MobileBottomNav />
    </div>
  );
}
