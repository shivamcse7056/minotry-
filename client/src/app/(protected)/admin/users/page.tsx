"use client";

import React, { useCallback, useMemo, useState } from "react";
import { Shield } from "lucide-react";
import { RoleGate } from "@/components/auth/RoleGate";
import { Alert, Badge, Card, Skeleton } from "@/components/ui";
import {
  ALL_ROLES,
  ROLE_LABELS,
  ROLES,
  type UserRole,
} from "@/constants";
import { useAuth } from "@/hooks/useAuth";
import {
  useUpdateUserRoleMutation,
  useUsersQuery,
} from "@/queries/user.queries";
import { cn } from "@/utils/cn";
import { extractErrorMessage } from "@/utils/error";
import { formatRelativeTime, getUserInitials } from "@/utils/format";

export default function AdminUsersPage() {
  const { user: currentUser } = useAuth();
  const { data: users, isLoading, isError, error } = useUsersQuery();
  const updateRoleMutation = useUpdateUserRoleMutation();
  const [roleFilter, setRoleFilter] = useState<UserRole | "all">("all");

  // Derived role counts via useMemo
  const roleCounts = useMemo(() => {
    const counts: Record<UserRole | "all", number> = {
      all: users?.length ?? 0,
      admin: 0,
      manager: 0,
      staff: 0,
      viewer: 0,
    };
    if (!users) return counts;
    for (const u of users) {
      counts[u.role] += 1;
    }
    return counts;
  }, [users]);

  const filteredUsers = useMemo(() => {
    if (!users) return [];
    if (roleFilter === "all") return users;
    return users.filter((u) => u.role === roleFilter);
  }, [users, roleFilter]);

  const handleRoleChange = useCallback(
    (userId: string, role: UserRole) => {
      updateRoleMutation.mutate({ userId, role });
    },
    [updateRoleMutation]
  );

  return (
    <RoleGate
      roles={[ROLES.ADMIN]}
      fallback={
        <Alert variant="emphasis" title="Admin access required">
          Your current role does not include user and role management
          permissions.
        </Alert>
      }
    >
      <div className="space-y-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-primary">
            <Shield className="h-4.5 w-4.5" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              RBAC Administration
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-ink">
            Team &amp; Roles
          </h1>
          <p className="text-sm text-ink/65">
            Role updates apply optimistically in the UI and roll back
            automatically if rejected by the server.
          </p>
        </div>

        {/* Role filter chips */}
        <div className="flex flex-wrap gap-2">
          {(["all", ...ALL_ROLES] as const).map((filterKey) => {
            const active = roleFilter === filterKey;
            const label = filterKey === "all" ? "All" : ROLE_LABELS[filterKey];
            return (
              <button
                key={filterKey}
                type="button"
                onClick={() => setRoleFilter(filterKey)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer border",
                  active
                    ? "bg-primary text-surface border-primary"
                    : "bg-surface text-ink/75 border-ink/15 hover:border-primary/40"
                )}
              >
                <span>{label}</span>
                <span
                  className={cn(
                    "font-mono text-[11px]",
                    active ? "text-surface/85" : "text-ink/45"
                  )}
                >
                  {roleCounts[filterKey]}
                </span>
              </button>
            );
          })}
        </div>

        {isError && (
          <Alert variant="emphasis">{extractErrorMessage(error)}</Alert>
        )}

        {isLoading ? (
          <div className="space-y-3">
            <Skeleton className="h-20 w-full" />
            <Skeleton className="h-20 w-full" />
          </div>
        ) : filteredUsers.length === 0 ? (
          <Card subtle className="text-center py-10">
            <p className="text-sm text-ink/60">No team members in this role.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {filteredUsers.map((member) => {
              const isSelf = currentUser?.id === member.id;
              return (
                <Card
                  key={member.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary font-bold text-sm border border-primary/20">
                      {getUserInitials(member.name)}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-ink truncate">
                          {member.name}
                        </p>
                        {isSelf && <Badge variant="primary">You</Badge>}
                      </div>
                      <p className="text-xs text-ink/60 truncate">
                        {member.email} · Active{" "}
                        {formatRelativeTime(member.lastLoginAt)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 self-start sm:self-center">
                    <label
                      htmlFor={`role-${member.id}`}
                      className="sr-only"
                    >
                      Role for {member.name}
                    </label>
                    <select
                      id={`role-${member.id}`}
                      value={member.role}
                      disabled={isSelf}
                      onChange={(e) =>
                        handleRoleChange(member.id, e.target.value as UserRole)
                      }
                      className="min-h-[40px] rounded-xl border border-ink/15 bg-surface px-3.5 text-sm font-medium text-ink cursor-pointer hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {ALL_ROLES.map((r) => (
                        <option key={r} value={r}>
                          {ROLE_LABELS[r]}
                        </option>
                      ))}
                    </select>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </RoleGate>
  );
}
