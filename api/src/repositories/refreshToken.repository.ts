import mongoose from "mongoose";
import { RefreshTokenModel, type IRefreshToken } from "../models/refreshToken.model";

export const refreshTokenRepository = {
  create(data: {
    userId: string;
    tokenHash: string;
    tokenFamily: string;
    deviceName: string;
    ipAddress: string;
    expiresAt: Date;
  }): Promise<IRefreshToken> {
    return RefreshTokenModel.create({
      ...data,
      userId: new mongoose.Types.ObjectId(data.userId),
      lastUsedAt: new Date(),
    });
  },

  findByHash(tokenHash: string): Promise<IRefreshToken | null> {
    return RefreshTokenModel.findOne({ tokenHash }).exec();
  },

  findActiveByIdForUser(id: string, userId: string): Promise<IRefreshToken | null> {
    if (!mongoose.isValidObjectId(id)) return Promise.resolve(null);
    return RefreshTokenModel.findOne({
      _id: id,
      userId,
      isRevoked: false,
      expiresAt: { $gt: new Date() },
    }).exec();
  },

  revokeByHash(tokenHash: string, replacedByTokenHash?: string): Promise<IRefreshToken | null> {
    return RefreshTokenModel.findOneAndUpdate(
      { tokenHash },
      {
        $set: {
          isRevoked: true,
          revokedAt: new Date(),
          lastUsedAt: new Date(),
          ...(replacedByTokenHash ? { replacedByTokenHash } : {}),
        },
      },
      { new: true }
    ).exec();
  },

  revokeFamily(tokenFamily: string): Promise<unknown> {
    return RefreshTokenModel.updateMany(
      { tokenFamily, isRevoked: false },
      { $set: { isRevoked: true, revokedAt: new Date() } }
    ).exec();
  },

  revokeAllForUser(userId: string, exceptTokenHash?: string): Promise<unknown> {
    const filter: Record<string, unknown> = { userId, isRevoked: false };
    if (exceptTokenHash) {
      filter.tokenHash = { $ne: exceptTokenHash };
    }
    return RefreshTokenModel.updateMany(filter, {
      $set: { isRevoked: true, revokedAt: new Date() },
    }).exec();
  },

  listActiveForUser(userId: string): Promise<IRefreshToken[]> {
    return RefreshTokenModel.find({
      userId,
      isRevoked: false,
      expiresAt: { $gt: new Date() },
    })
      .sort({ lastUsedAt: -1 })
      .exec();
  },
};
