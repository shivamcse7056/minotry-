import bcrypt from "bcryptjs";
import {
  AUTH_CONSTANTS,
  ERROR_CODES,
  HTTP_STATUS,
  MESSAGES,
  ROLES,
  type UserRole,
} from "../constants";
import { toSafeUserDTO } from "../models/user.model";
import { refreshTokenRepository } from "../repositories/refreshToken.repository";
import { userRepository } from "../repositories/user.repository";
import type { SafeUserDTO } from "../types/auth.types";
import { AppError } from "../utils/AppError";
import { hashToken } from "../utils/crypto";

export const userService = {
  async updateProfile(userId: string, name: string): Promise<SafeUserDTO> {
    const updated = await userRepository.updateProfile(userId, { name });
    if (!updated) {
      throw new AppError(
        MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.USER_NOT_FOUND
      );
    }
    return toSafeUserDTO(updated);
  },

  async changePassword(
    userId: string,
    currentPassword: string,
    newPassword: string,
    currentRefreshToken?: string
  ): Promise<void> {
    const user = await userRepository.findById(userId, true);
    if (!user) {
      throw new AppError(
        MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.USER_NOT_FOUND
      );
    }

    const matches = await bcrypt.compare(currentPassword, user.password);
    if (!matches) {
      throw new AppError(
        MESSAGES.CURRENT_PASSWORD_WRONG,
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.PASSWORD_MISMATCH
      );
    }

    const hashed = await bcrypt.hash(
      newPassword,
      AUTH_CONSTANTS.BCRYPT_SALT_ROUNDS
    );
    await userRepository.updatePassword(userId, hashed);

    // Revoke all other active sessions for safety
    const exceptHash = currentRefreshToken
      ? hashToken(currentRefreshToken)
      : undefined;
    await refreshTokenRepository.revokeAllForUser(userId, exceptHash);
  },

  async listUsers(): Promise<SafeUserDTO[]> {
    const users = await userRepository.listAll();
    return users.map(toSafeUserDTO);
  },

  async updateRole(
    actorUserId: string,
    targetUserId: string,
    newRole: UserRole
  ): Promise<SafeUserDTO> {
    if (actorUserId === targetUserId && newRole !== ROLES.ADMIN) {
      throw new AppError(
        MESSAGES.CANNOT_DEMOTE_SELF,
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.FORBIDDEN
      );
    }

    const updated = await userRepository.updateRole(targetUserId, newRole);
    if (!updated) {
      throw new AppError(
        MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.USER_NOT_FOUND
      );
    }
    return toSafeUserDTO(updated);
  },

  async getWishlist(userId: string): Promise<string[]> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError(
        MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.USER_NOT_FOUND
      );
    }
    return Array.isArray(user.wishlist) ? user.wishlist : [];
  },

  async addToWishlist(userId: string, productId: string): Promise<string[]> {
    const updated = await userRepository.addToWishlist(userId, productId);
    if (!updated) {
      throw new AppError(
        MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.USER_NOT_FOUND
      );
    }
    return Array.isArray(updated.wishlist) ? updated.wishlist : [];
  },

  async removeFromWishlist(userId: string, productId: string): Promise<string[]> {
    const updated = await userRepository.removeFromWishlist(userId, productId);
    if (!updated) {
      throw new AppError(
        MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.USER_NOT_FOUND
      );
    }
    return Array.isArray(updated.wishlist) ? updated.wishlist : [];
  },
};
