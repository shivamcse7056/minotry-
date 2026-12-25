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

export const ROLE_LABELS: Readonly<Record<UserRole, string>> = {
  [ROLES.ADMIN]: "Admin",
  [ROLES.MANAGER]: "Manager",
  [ROLES.STAFF]: "Staff",
  [ROLES.VIEWER]: "Viewer",
};

export const ROLE_DESCRIPTIONS: Readonly<Record<UserRole, string>> = {
  [ROLES.ADMIN]: "Full access including user & role management",
  [ROLES.MANAGER]: "Manage inventory, stock levels, and reports",
  [ROLES.STAFF]: "View inventory and update stock quantities",
  [ROLES.VIEWER]: "Read-only access to inventory and reports",
};

export const PERMISSIONS = {
  INVENTORY_READ: "inventory:read",
  INVENTORY_WRITE: "inventory:write",
  INVENTORY_DELETE: "inventory:delete",
  REPORTS_READ: "reports:read",
  USERS_MANAGE: "users:manage",
  SESSIONS_MANAGE: "sessions:manage",
} as const;

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export const AUTH_CLIENT_CONSTANTS = {
  SESSION_HINT_COOKIE: "mintory_logged_in",
  ACCESS_TOKEN_TTL_LABEL: "15 min",
  REFRESH_TOKEN_TTL_LABEL: "15 days",
  // Proactively refresh 60 seconds before the 15m access token expires
  PROACTIVE_REFRESH_BUFFER_MS: 60 * 1000,
  ERROR_CODES: {
    TOKEN_EXPIRED: "TOKEN_EXPIRED",
    TOKEN_MISSING: "TOKEN_MISSING",
    TOKEN_INVALID: "TOKEN_INVALID",
    REFRESH_EXPIRED: "REFRESH_EXPIRED",
    REFRESH_MISSING: "REFRESH_MISSING",
    REFRESH_INVALID: "REFRESH_INVALID",
    TOKEN_REUSED: "TOKEN_REUSED",
    PASSWORD_CHANGED: "PASSWORD_CHANGED",
  },
} as const;
