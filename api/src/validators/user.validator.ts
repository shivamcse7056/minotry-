import { z } from "zod";
import { ALL_ROLES, type UserRole } from "../constants";

export const updateProfileSchema = z.object({
  body: z.object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(80, "Name must be at most 80 characters"),
  }),
});

export const changePasswordSchema = z.object({
  body: z.object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(8, "New password must be at least 8 characters")
      .max(72, "New password must be at most 72 characters")
      .regex(/[A-Z]/, "Password must include at least one uppercase letter")
      .regex(/[a-z]/, "Password must include at least one lowercase letter")
      .regex(/[0-9]/, "Password must include at least one number"),
  }),
});

export const updateRoleSchema = z.object({
  params: z.object({
    id: z.string().min(1, "User ID is required"),
  }),
  body: z.object({
    role: z.enum(ALL_ROLES as [UserRole, ...UserRole[]]),
  }),
});

export const sessionIdParamSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Session ID is required"),
  }),
});

export const addWishlistSchema = z.object({
  body: z.object({
    productId: z
      .string()
      .trim()
      .min(1, "Product ID is required")
      .max(64, "Product ID is too long"),
  }),
});

export const wishlistParamSchema = z.object({
  params: z.object({
    productId: z
      .string()
      .trim()
      .min(1, "Product ID is required")
      .max(64, "Product ID is too long"),
  }),
});

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>["body"];
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>["body"];
export type UpdateRoleInput = z.infer<typeof updateRoleSchema>["body"];
export type AddWishlistInput = z.infer<typeof addWishlistSchema>["body"];
