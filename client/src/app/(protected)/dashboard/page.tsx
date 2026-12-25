"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  KeyRound,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Users,
} from "lucide-react";
import { Badge, Button, Card } from "@/components/ui";
import {
  AUTH_CLIENT_CONSTANTS,
  ROLE_DESCRIPTIONS,
  ROLE_LABELS,
  ROLES,
  ROUTES,
} from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import { usePermission } from "@/hooks/usePermission";
import { useSessionsQuery } from "@/queries/session.queries";
import { formatRelativeTime } from "@/utils/format";

export default function DashboardPage() {
  const { user, refreshTokenNow } = useAuth();
  const { hasRole, permissions } = usePermission();
  const { data: sessions } = useSessionsQuery();

  const stats = useMemo(
    () => [
      {
        label: "Access Token TTL",
        value: AUTH_CLIENT_CONSTANTS.ACCESS_TOKEN_TTL_LABEL,
        note: "Stored in Redux memory only",
        icon: Clock,
      },
      {
        label: "Refresh Token TTL",
        value: AUTH_CLIENT_CONSTANTS.REFRESH_TOKEN_TTL_LABEL,
        note: "HttpOnly rotating cookie",
        icon: RefreshCw,
      },
      {
        label: "Active Devices",
        value: sessions ? String(sessions.length) : "—",
        note: "SHA-256 hashed in MongoDB",
        icon: Smartphone,
      },
    ],
    [sessions]
  );

  return (
    <div className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            Authentication Ready
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Hello, {user?.name ?? "there"}
          </h1>
          <p className="text-sm text-ink/65">
            {user ? ROLE_DESCRIPTIONS[user.role] : "Your workspace is ready."}
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={() => void refreshTokenNow()}
          leftIcon={<RefreshCw className="h-4 w-4" />}
          className="self-start sm:self-auto"
        >
          Rotate access token
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        {stats.map(({ label, value, note, icon: Icon }) => (
          <Card key={label} className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink/55">
                {label}
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-4.5 w-4.5" />
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold font-mono tracking-tight text-ink">
                {value}
              </p>
              <p className="text-xs text-ink/55 mt-1">{note}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <h2 className="text-base font-bold text-ink">
                Your Role &amp; Permissions
              </h2>
            </div>
            {user && <Badge variant="solid">{ROLE_LABELS[user.role]}</Badge>}
          </div>

          <div className="flex flex-wrap gap-2">
            {permissions.map((perm) => (
              <Badge key={perm} variant="outline" className="font-mono">
                {perm}
              </Badge>
            ))}
          </div>

          <p className="text-xs text-ink/55">
            Last sign-in: {formatRelativeTime(user?.lastLoginAt ?? null)}
          </p>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center gap-2.5">
            <KeyRound className="h-5 w-5 text-primary" />
            <h2 className="text-base font-bold text-ink">Quick Actions</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href={ROUTES.SESSIONS}
              className="group flex items-center justify-between rounded-xl border border-ink/12 p-3.5 hover:border-primary/40 hover:bg-primary/[0.04] transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Active Sessions</p>
                <p className="text-xs text-ink/55">Revoke devices</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-ink/40 group-hover:text-primary transition-colors" />
            </Link>

            <Link
              href={ROUTES.SETTINGS}
              className="group flex items-center justify-between rounded-xl border border-ink/12 p-3.5 hover:border-primary/40 hover:bg-primary/[0.04] transition-colors"
            >
              <div>
                <p className="text-sm font-semibold text-ink">Account Settings</p>
                <p className="text-xs text-ink/55">Profile &amp; password</p>
              </div>
              <ArrowUpRight className="h-4 w-4 text-ink/40 group-hover:text-primary transition-colors" />
            </Link>

            {hasRole(ROLES.ADMIN) && (
              <Link
                href={ROUTES.ADMIN_USERS}
                className="group flex items-center justify-between rounded-xl border border-primary/25 bg-primary/[0.05] p-3.5 hover:bg-primary/[0.09] transition-colors sm:col-span-2"
              >
                <div className="flex items-center gap-2.5">
                  <Users className="h-4.5 w-4.5 text-primary" />
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      Team &amp; Role Management
                    </p>
                    <p className="text-xs text-ink/60">
                      Assign Admin, Manager, Staff, or Viewer access optimistically
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-primary" />
              </Link>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
