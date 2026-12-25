"use client";

import React from "react";
import type { Permission, UserRole } from "@/constants";
import { usePermission } from "@/hooks/usePermission";

export interface RoleGateProps {
  roles?: UserRole[];
  permissions?: Permission[];
  fallback?: React.ReactNode;
  children: React.ReactNode;
}

export function RoleGate({
  roles,
  permissions,
  fallback = null,
  children,
}: RoleGateProps) {
  const { hasRole, hasPermission } = usePermission();

  const roleOk = !roles || roles.length === 0 || hasRole(...roles);
  const permOk =
    !permissions || permissions.length === 0 || hasPermission(...permissions);

  if (!roleOk || !permOk) return <>{fallback}</>;
  return <>{children}</>;
}
