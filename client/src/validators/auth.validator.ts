import { z } from "zod";
import { VALIDATION_RULES } from "@/constants";

export const loginFormSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const registerFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(VALIDATION_RULES.NAME_MIN, `Name must be at least ${VALIDATION_RULES.NAME_MIN} characters`)
      .max(VALIDATION_RULES.NAME_MAX, `Name must be under ${VALIDATION_RULES.NAME_MAX} characters`),
    email: z.string().trim().email("Enter a valid email address"),
    password: z
      .string()
      .min(
        VALIDATION_RULES.PASSWORD_MIN,
        `Use at least ${VALIDATION_RULES.PASSWORD_MIN} characters`
      )
      .max(VALIDATION_RULES.PASSWORD_MAX)
      .regex(/[A-Z]/, "Add at least one uppercase letter")
      .regex(/[a-z]/, "Add at least one lowercase letter")
      .regex(/[0-9]/, "Add at least one number"),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

export const updateProfileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(VALIDATION_RULES.NAME_MIN, `Name must be at least ${VALIDATION_RULES.NAME_MIN} characters`)
    .max(VALIDATION_RULES.NAME_MAX),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Current password is required"),
    newPassword: z
      .string()
      .min(
        VALIDATION_RULES.PASSWORD_MIN,
        `Use at least ${VALIDATION_RULES.PASSWORD_MIN} characters`
      )
      .max(VALIDATION_RULES.PASSWORD_MAX)
      .regex(/[A-Z]/, "Add at least one uppercase letter")
      .regex(/[a-z]/, "Add at least one lowercase letter")
      .regex(/[0-9]/, "Add at least one number"),
    confirmPassword: z.string().min(1, "Confirm your new password"),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "New passwords do not match",
    path: ["confirmPassword"],
  });
