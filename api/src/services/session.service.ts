import { ERROR_CODES, HTTP_STATUS, MESSAGES } from "../constants";
import { refreshTokenRepository } from "../repositories/refreshToken.repository";
import type { SessionDTO } from "../types/auth.types";
import { AppError } from "../utils/AppError";
import { hashToken } from "../utils/crypto";

export const sessionService = {
  async listActiveSessions(
    userId: string,
    rawCurrentRefreshToken?: string
  ): Promise<SessionDTO[]> {
    const currentHash = rawCurrentRefreshToken
      ? hashToken(rawCurrentRefreshToken)
      : null;

    const sessions = await refreshTokenRepository.listActiveForUser(userId);

    return sessions.map((session) => ({
      id: session._id.toString(),
      deviceName: session.deviceName,
      ipAddress: session.ipAddress,
      lastUsedAt: session.lastUsedAt.toISOString(),
      createdAt: session.createdAt.toISOString(),
      expiresAt: session.expiresAt.toISOString(),
      isCurrent: currentHash !== null && session.tokenHash === currentHash,
    }));
  },

  async revokeSession(userId: string, sessionId: string): Promise<{ id: string }> {
    const session = await refreshTokenRepository.findActiveByIdForUser(
      sessionId,
      userId
    );
    if (!session) {
      throw new AppError(
        MESSAGES.SESSION_NOT_FOUND,
        HTTP_STATUS.NOT_FOUND,
        ERROR_CODES.SESSION_NOT_FOUND
      );
    }

    await refreshTokenRepository.revokeByHash(session.tokenHash);
    return { id: sessionId };
  },
};
