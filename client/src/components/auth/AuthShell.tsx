"use client";

import React from "react";
import Link from "next/link";
import { Boxes } from "lucide-react";
import { BackButton } from "@/components/ui";
import { ROUTES, UI_MESSAGES } from "@/constants";
import { AuthBrandPanel } from "./AuthBrandPanel";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh w-full flex flex-col lg:flex-row bg-surface">
      <AuthBrandPanel />

      <main className="flex-1 flex flex-col justify-between px-5 py-6 sm:px-8 sm:py-10 lg:px-14 xl:px-20">
        {/* Compact brand header for mobile & tablet */}
        <header className="flex lg:hidden items-center justify-between">
          <Link href={ROUTES.HOME} className="inline-flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-surface shadow-sm shadow-primary/25">
              <Boxes className="h-5 w-5" />
            </span>
            <span className="text-lg font-bold tracking-tight text-ink">
              {UI_MESSAGES.APP_NAME}
            </span>
          </Link>
          <span className="font-mono text-[11px] font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
            15m / 15d Auth
          </span>
        </header>

        <div className="hidden lg:flex items-center pt-1">
          <BackButton fallbackHref={ROUTES.HOME} />
        </div>

        <div className="flex lg:hidden items-center pt-4">
          <BackButton fallbackHref={ROUTES.HOME} />
        </div>

        <div className="flex-1 flex items-center justify-center py-6 sm:py-10">
          <div className="w-full max-w-[430px]">{children}</div>
        </div>

        <footer className="text-center lg:text-left text-xs text-ink/50 safe-pb">
          Protected with two-token JWT rotation &amp; HttpOnly secure sessions.
        </footer>
      </main>
    </div>
  );
}
