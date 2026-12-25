import type { UserRole, Permission } from "../constants";

export interface AccessTokenPayload {
  sub: string;
  email: string;
  role: UserRole;
  type: "access";
  iat?: number;
  exp?: number;
}

export interface RefreshTokenPayload {
  sub: string;
  jti: string;
  family: string;
  type: "refresh";
  iat?: number;
  exp?: number;
}

export interface SafeUserDTO {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: readonly Permission[];
  isActive: boolean;
  wishlist: string[];
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AuthResultDTO {
  accessToken: string;
  accessTokenExpiresAt: number;
  user: SafeUserDTO;
}

export interface SessionDTO {
  id: string;
  deviceName: string;
  ipAddress: string;
  lastUsedAt: string;
  createdAt: string;
  expiresAt: string;
  isCurrent: boolean;
}
