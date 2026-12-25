import jwt, { type SignOptions } from "jsonwebtoken";
import { AUTH_CONSTANTS, ERROR_CODES, HTTP_STATUS, MESSAGES } from "../constants";
import { env } from "../config/env.config";
import type { IUser } from "../models/user.model";
import type { AccessTokenPayload, RefreshTokenPayload } from "../types/auth.types";
import { AppError } from "../utils/AppError";
import { generateUuid, hashToken } from "../utils/crypto";

export interface IssuedTokens {
  accessToken: string;
  accessTokenExpiresAt: number;
  refreshToken: string;
  refreshTokenHash: string;
  refreshExpiresAt: Date;
  tokenFamily: string;
}

export const tokenService = {
  signAccessToken(user: IUser): { token: string; expiresAt: number } {
    const payload: AccessTokenPayload = {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
      type: "access",
    };

    const options: SignOptions = {
      expiresIn: env.ACCESS_TOKEN_TTL as SignOptions["expiresIn"],
    };

    const token = jwt.sign(payload, env.JWT_ACCESS_SECRET, options);
    const decoded = jwt.decode(token) as { exp?: number } | null;
    const expiresAt = decoded?.exp
      ? decoded.exp * 1000
      : Date.now() + AUTH_CONSTANTS.ACCESS_TOKEN_TTL_MS;

    return { token, expiresAt };
  },

  signRefreshToken(
    userId: string,
    tokenFamily?: string
  ): { token: string; hash: string; family: string; expiresAt: Date } {
    const family = tokenFamily ?? generateUuid();
    const payload: RefreshTokenPayload = {
      sub: userId,
      jti: generateUuid(),
      family,
      type: "refresh",
    };

    const options: SignOptions = {
      expiresIn: env.REFRESH_TOKEN_TTL as SignOptions["expiresIn"],
    };

    const token = jwt.sign(payload, env.JWT_REFRESH_SECRET, options);
    const decoded = jwt.decode(token) as { exp?: number } | null;
    const expiresAt = new Date(
      decoded?.exp ? decoded.exp * 1000 : Date.now() + AUTH_CONSTANTS.REFRESH_TOKEN_TTL_MS
    );

    return {
      token,
      hash: hashToken(token),
      family,
      expiresAt,
    };
  },

  issueTokenPair(user: IUser, tokenFamily?: string): IssuedTokens {
    const access = this.signAccessToken(user);
    const refresh = this.signRefreshToken(user._id.toString(), tokenFamily);

    return {
      accessToken: access.token,
      accessTokenExpiresAt: access.expiresAt,
      refreshToken: refresh.token,
      refreshTokenHash: refresh.hash,
      refreshExpiresAt: refresh.expiresAt,
      tokenFamily: refresh.family,
    };
  },

  verifyAccessToken(token: string): AccessTokenPayload {
    try {
      const payload = jwt.verify(token, env.JWT_ACCESS_SECRET) as AccessTokenPayload;
      if (payload.type !== "access" || !payload.sub) {
        throw new AppError(
          MESSAGES.TOKEN_INVALID,
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.TOKEN_INVALID
        );
      }
      return payload;
    } catch (error) {
      if (error instanceof AppError) throw error;
      if (error instanceof jwt.TokenExpiredError) {
        throw new AppError(
          MESSAGES.TOKEN_EXPIRED,
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.TOKEN_EXPIRED
        );
      }
      throw new AppError(
        MESSAGES.TOKEN_INVALID,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.TOKEN_INVALID
      );
    }
  },

  verifyRefreshToken(token: string): RefreshTokenPayload {
    try {
      const payload = jwt.verify(token, env.JWT_REFRESH_SECRET) as RefreshTokenPayload;
      if (payload.type !== "refresh" || !payload.sub || !payload.family) {
        throw new AppError(
          MESSAGES.REFRESH_EXPIRED,
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.REFRESH_INVALID
        );
      }
      return payload;
    } catch (error) {
      if (error instanceof AppError) throw error;
      if (error instanceof jwt.TokenExpiredError) {
        throw new AppError(
          MESSAGES.REFRESH_EXPIRED,
          HTTP_STATUS.UNAUTHORIZED,
          ERROR_CODES.REFRESH_EXPIRED
        );
      }
      throw new AppError(
        MESSAGES.REFRESH_EXPIRED,
        HTTP_STATUS.UNAUTHORIZED,
        ERROR_CODES.REFRESH_INVALID
      );
    }
  },
};
