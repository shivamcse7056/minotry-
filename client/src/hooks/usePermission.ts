"use client";

import { useCallback, useMemo } from "react";
import type { Permission, UserRole } from "@/constants";
import { useAppSelector } from "@/store/hooks";
import {
  selectUserPermissions,
  selectUserRole,
} from "@/store/selectors/auth.selectors";

export function usePermission() {
  const role = useAppSelector(selectUserRole);
  const permissions = useAppSelector(selectUserPermissions);

  const permissionSet = useMemo(() => new Set<Permission>(permissions), [permissions]);

  const hasRole = useCallback(
    (...allowed: UserRole[]) => (role ? allowed.includes(role) : false),
    [role]
  );

  const hasPermission = useCallback(
    (...required: Permission[]) =>
      required.every((perm) => permissionSet.has(perm)),
    [permissionSet]
  );

  return useMemo(
    () => ({ role, permissions, hasRole, hasPermission }),
    [role, permissions, hasRole, hasPermission]
  );
}
