import { UserModel, type IUser } from "../models/user.model";
import type { UserRole } from "../constants";

export const userRepository = {
  findByEmail(email: string, includePassword = false): Promise<IUser | null> {
    const query = UserModel.findOne({ email: email.toLowerCase().trim() });
    if (includePassword) {
      query.select("+password");
    }
    return query.exec();
  },

  findById(id: string, includePassword = false): Promise<IUser | null> {
    const query = UserModel.findById(id);
    if (includePassword) {
      query.select("+password");
    }
    return query.exec();
  },

  create(data: {
    name: string;
    email: string;
    password: string;
    role: UserRole;
  }): Promise<IUser> {
    return UserModel.create({
      ...data,
      email: data.email.toLowerCase().trim(),
      lastLoginAt: new Date(),
    });
  },

  updateLastLogin(id: string): Promise<IUser | null> {
    return UserModel.findByIdAndUpdate(
      id,
      { $set: { lastLoginAt: new Date() } },
      { new: true }
    ).exec();
  },

  updateProfile(id: string, data: { name: string }): Promise<IUser | null> {
    return UserModel.findByIdAndUpdate(
      id,
      { $set: { name: data.name.trim() } },
      { new: true, runValidators: true }
    ).exec();
  },

  updatePassword(id: string, hashedPassword: string): Promise<IUser | null> {
    return UserModel.findByIdAndUpdate(
      id,
      { $set: { password: hashedPassword, passwordChangedAt: new Date() } },
      { new: true }
    ).exec();
  },

  updateRole(id: string, role: UserRole): Promise<IUser | null> {
    return UserModel.findByIdAndUpdate(
      id,
      { $set: { role } },
      { new: true, runValidators: true }
    ).exec();
  },

  listAll(): Promise<IUser[]> {
    return UserModel.find().sort({ createdAt: -1 }).exec();
  },

  countAll(): Promise<number> {
    return UserModel.countDocuments().exec();
  },

  addToWishlist(id: string, productId: string): Promise<IUser | null> {
    return UserModel.findByIdAndUpdate(
      id,
      { $addToSet: { wishlist: productId.trim() } },
      { new: true }
    ).exec();
  },

  removeFromWishlist(id: string, productId: string): Promise<IUser | null> {
    return UserModel.findByIdAndUpdate(
      id,
      { $pull: { wishlist: productId.trim() } },
      { new: true }
    ).exec();
  },
};
