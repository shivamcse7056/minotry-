import type { Permission, UserRole } from "@/constants";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  permissions: Permission[];
  isActive: boolean;
  wishlist?: string[];
  lastLoginAt: string | null;
  createdAt: string;
}

export interface AuthResponseData {
  accessToken: string;
  accessTokenExpiresAt: number;
  user: User;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export interface ActiveSession {
  id: string;
  deviceName: string;
  ipAddress: string;
  lastUsedAt: string;
  createdAt: string;
  expiresAt: string;
  isCurrent: boolean;
}

export type AuthStatus = "idle" | "bootstrapping" | "authenticated" | "unauthenticated";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: "primary" | "neutral" | "emphasis";
}
