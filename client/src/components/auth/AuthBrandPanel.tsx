"use client";

import React from "react";
import { Boxes, Clock, RefreshCw, ShieldCheck } from "lucide-react";
import { AUTH_CLIENT_CONSTANTS, UI_MESSAGES } from "@/constants";

const HIGHLIGHTS = [
  {
    icon: Clock,
    title: `${AUTH_CLIENT_CONSTANTS.ACCESS_TOKEN_TTL_LABEL} access token`,
    description: "Kept strictly in Redux memory — never exposed in localStorage.",
  },
  {
    icon: RefreshCw,
    title: `${AUTH_CLIENT_CONSTANTS.REFRESH_TOKEN_TTL_LABEL} refresh rotation`,
    description: "HttpOnly cookie silently renews access with single-flight locking.",
  },
  {
    icon: ShieldCheck,
    title: "Reuse detection & RBAC",
    description: "Revoked token replay locks the session family and protects stock data.",
  },
];

export const AuthBrandPanel = React.memo(function AuthBrandPanel() {
  return (
    <aside className="relative hidden lg:flex lg:w-[46%] xl:w-[44%] flex-col justify-between bg-primary text-surface p-10 xl:p-14 overflow-hidden">
      {/* Subtle geometric accent strictly derived from SURFACE/INK opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[40px] border-surface/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 bottom-12 h-64 w-64 rounded-full bg-ink/[0.12]"
      />

      <div className="relative z-10 flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface/15 backdrop-blur-sm border border-surface/20">
          <Boxes className="h-6 w-6 text-surface" strokeWidth={2} />
        </div>
        <div>
          <p className="text-xl font-bold tracking-tight leading-none">
            {UI_MESSAGES.APP_NAME}
          </p>
          <p className="text-xs text-surface/75 mt-1">
            {UI_MESSAGES.APP_TAGLINE}
          </p>
        </div>
      </div>

      <div className="relative z-10 max-w-md space-y-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/15 px-3 py-1 text-xs font-medium tracking-wide text-surface/95 border border-surface/20">
            Two-Token Security Architecture
          </span>
          <h2 className="mt-5 text-3xl xl:text-[38px] font-bold tracking-tight leading-[1.12]">
            Control every SKU, warehouse, and team role with confidence.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-surface/80">
            Fast, seamless inventory access powered by rotating sessions,
            optimistic updates, and fine-grained role authorization.
          </p>
        </div>

        <ul className="space-y-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="flex items-start gap-3.5 rounded-2xl bg-ink/[0.14] border border-surface/12 p-4"
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface/15 text-surface">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-surface">{title}</p>
                <p className="text-xs leading-relaxed text-surface/75 mt-0.5">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 flex items-center justify-between text-xs text-surface/65 border-t border-surface/15 pt-6">
        <span>© {new Date().getFullYear()} {UI_MESSAGES.APP_NAME}</span>
        <span className="font-mono">JWT · RBAC · ROTATION</span>
      </div>
    </aside>
  );
});
