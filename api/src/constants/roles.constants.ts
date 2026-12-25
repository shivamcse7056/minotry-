export const ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  STAFF: "staff",
  VIEWER: "viewer",
} as const;

export type UserRole = (typeof ROLES)[keyof typeof ROLES];

export const ALL_ROLES: readonly UserRole[] = [
  ROLES.ADMIN,
  ROLES.MANAGER,
  ROLES.STAFF,
  ROLES.VIEWER,
] as const;

export const PERMISSIONS = {
  INVENTORY_READ: "inventory:read",
  INVENTORY_WRITE: "inventory:write",
  INVENTORY_DELETE: "inventory:delete",
  REPORTS_READ: "reports:read",
  USERS_MANAGE: "users:manage",
  SESSIONS_MANAGE: "sessions:manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const ROLE_PERMISSIONS: Readonly<Record<UserRole, readonly Permission[]>> = {
  [ROLES.ADMIN]: [
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_WRITE,
    PERMISSIONS.INVENTORY_DELETE,
    PERMISSIONS.REPORTS_READ,
    PERMISSIONS.USERS_MANAGE,
    PERMISSIONS.SESSIONS_MANAGE,
  ],
  [ROLES.MANAGER]: [
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_WRITE,
    PERMISSIONS.INVENTORY_DELETE,
    PERMISSIONS.REPORTS_READ,
    PERMISSIONS.SESSIONS_MANAGE,
  ],
  [ROLES.STAFF]: [
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.INVENTORY_WRITE,
    PERMISSIONS.SESSIONS_MANAGE,
  ],
  [ROLES.VIEWER]: [
    PERMISSIONS.INVENTORY_READ,
    PERMISSIONS.REPORTS_READ,
    PERMISSIONS.SESSIONS_MANAGE,
  ],
};
