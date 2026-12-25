import bcrypt from "bcryptjs";
import {
  AUTH_CONSTANTS,
  ERROR_CODES,
  HTTP_STATUS,
  MESSAGES,
  ROLES,
} from "../constants";
import { toSafeUserDTO } from "../models/user.model";
import { refreshTokenRepository } from "../repositories/refreshToken.repository";
import { userRepository } from "../repositories/user.repository";
import type { AuthResultDTO, SafeUserDTO } from "../types/auth.types";
import type { LoginInput, RegisterInput } from "../validators/auth.validator";
import { AppError } from "../utils/AppError";
import { hashToken } from "../utils/crypto";
import { tokenService } from "./token.service";

interface RequestMeta {
  deviceName: string;
  ipAddress: string;
}

export const authService = {
  async register(
    input: RegisterInput,
    meta: RequestMeta
  ): Promise<{ auth: AuthResultDTO; refreshToken: string }> {
    const existing = await userRepository.findByEmail(input.email);
    if (existing) {
      throw new AppError(
        MESSAGES.EMAIL_IN_USE,
        HTTP_STATUS.CONFLICT,
        ERROR_CODES.EMAIL_ALREADY_EXISTS
      );
    }

    const hashedPassword = await bcrypt.hash(
      input.password,
      AUTH_CONSTANTS.BCRYPT_SALT_ROUNDS
    );

    // First registered user becomes admin so an initial workspace owner exists immediately
    const userCount = await userRepository.countAll();
    const role = userCount === 0 ? ROLES.ADMIN : AUTH_CONSTANTS.DEFAULT_SIGNUP_ROLE;

    const user = await userRepository.create({
      name: input.name,
      email: input.email,
      password: hashedPassword,
      role,
    });

    const tokens = tokenService.issueTokenPair(user);

    await refreshTokenRepository.create({
      userId: user._id.toString(),
      tokenHash: tokens.refreshTokenHash,
      tokenFamily: tokens.tokenFamily,
      deviceName: meta.deviceName,
      ipAddress: meta.ipAddress,
      expiresAt: tokens.refreshExpiresAt,
    });

    return {
      auth: {
        accessToken: tokens.accessToken,
        accessTokenExpiresAt: tokens.accessTokenExpiresAt,
        user: toSafeUserDTO(user),
      },
      refreshToken: tokens.refreshToken,
    };
  },

  async login(
    input: LoginInput,
    meta: RequestMeta
  ): Promise<{ auth: AuthResultDTO; refreshToken: string }> {
    const user = await userRepository.findByEmail(input.email, true);
    if (!user) {
      throw new AppError(
        MESSAGES.INVALID_CREDENTIALS,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.INVALID_CREDENTIALS
      );
    }

    if (!user.isActive) {
      throw new AppError(
        MESSAGES.ACCOUNT_DISABLED,
        HTTP_STATUS.FORBIDDEN,
        ERROR_CODES.ACCOUNT_DISABLED
      );
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.password);
    if (!isPasswordValid) {
      throw new AppError(
        MESSAGES.INVALID_CREDENTIALS,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.INVALID_CREDENTIALS
      );
    }

    await userRepository.updateLastLogin(user._id.toString());
    user.lastLoginAt = new Date();

    const tokens = tokenService.issueTokenPair(user);

    await refreshTokenRepository.create({
      userId: user._id.toString(),
      tokenHash: tokens.refreshTokenHash,
      tokenFamily: tokens.tokenFamily,
      deviceName: meta.deviceName,
      ipAddress: meta.ipAddress,
      expiresAt: tokens.refreshExpiresAt,
    });

    return {
      auth: {
        accessToken: tokens.accessToken,
        accessTokenExpiresAt: tokens.accessTokenExpiresAt,
        user: toSafeUserDTO(user),
      },
      refreshToken: tokens.refreshToken,
    };
  },

  async refresh(
    rawRefreshToken: string | undefined,
    meta: RequestMeta
  ): Promise<{ auth: AuthResultDTO; refreshToken: string }> {
    if (!rawRefreshToken) {
      throw new AppError(
        MESSAGES.REFRESH_MISSING,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.REFRESH_MISSING
      );
    }

    const payload = tokenService.verifyRefreshToken(rawRefreshToken);
    const incomingHash = hashToken(rawRefreshToken);
    const storedToken = await refreshTokenRepository.findByHash(incomingHash);

    // Token missing from DB -> treat as invalid/revoked
    if (!storedToken) {
      await refreshTokenRepository.revokeFamily(payload.family);
      throw new AppError(
        MESSAGES.TOKEN_REUSED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.TOKEN_REUSED
      );
    }

    // Reuse detection: revoked refresh token presented again -> revoke whole family
    if (storedToken.isRevoked) {
      await refreshTokenRepository.revokeFamily(storedToken.tokenFamily);
      throw new AppError(
        MESSAGES.TOKEN_REUSED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.TOKEN_REUSED
      );
    }

    if (storedToken.expiresAt.getTime() <= Date.now()) {
      await refreshTokenRepository.revokeByHash(incomingHash);
      throw new AppError(
        MESSAGES.REFRESH_EXPIRED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.REFRESH_EXPIRED
      );
    }

    const user = await userRepository.findById(storedToken.userId.toString());
    if (!user || !user.isActive) {
      await refreshTokenRepository.revokeFamily(storedToken.tokenFamily);
      throw new AppError(
        MESSAGES.ACCOUNT_DISABLED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.ACCOUNT_DISABLED
      );
    }

    // Rotate refresh token within the same token family
    const rotated = tokenService.issueTokenPair(user, storedToken.tokenFamily);
    await refreshTokenRepository.revokeByHash(incomingHash, rotated.refreshTokenHash);

    await refreshTokenRepository.create({
      userId: user._id.toString(),
      tokenHash: rotated.refreshTokenHash,
      tokenFamily: rotated.tokenFamily,
      deviceName: meta.deviceName,
      ipAddress: meta.ipAddress,
      expiresAt: rotated.refreshExpiresAt,
    });

    return {
      auth: {
        accessToken: rotated.accessToken,
        accessTokenExpiresAt: rotated.accessTokenExpiresAt,
        user: toSafeUserDTO(user),
      },
      refreshToken: rotated.refreshToken,
    };
  },

  async logout(rawRefreshToken: string | undefined): Promise<void> {
    if (!rawRefreshToken) return;
    await refreshTokenRepository.revokeByHash(hashToken(rawRefreshToken));
  },

  async logoutAll(userId: string): Promise<void> {
    await refreshTokenRepository.revokeAllForUser(userId);
  },

  async getMe(userId: string): Promise<SafeUserDTO> {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError(
        MESSAGES.USER_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.USER_NOT_FOUND
      );
    }
    return toSafeUserDTO(user);
  },
};
