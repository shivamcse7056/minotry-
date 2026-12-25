import { API_ENDPOINTS, type UserRole } from "@/constants";
import type { User } from "@/types/auth.types";
import { apiRequest } from "./apiClient";

export const userService = {
  async updateProfile(name: string) {
    const res = await apiRequest<{ user: User }>(
      API_ENDPOINTS.USERS.UPDATE_PROFILE,
      {
        method: "PATCH",
        body: JSON.stringify({ name }),
      }
    );
    return res.data.user;
  },

  async changePassword(payload: { currentPassword: string; newPassword: string }) {
    const res = await apiRequest<null>(API_ENDPOINTS.USERS.CHANGE_PASSWORD, {
      method: "PATCH",
      body: JSON.stringify(payload),
    });
    return res;
  },

  async listUsers() {
    const res = await apiRequest<{ users: User[] }>(API_ENDPOINTS.USERS.LIST, {
      method: "GET",
    });
    return res.data.users;
  },

  async updateRole(userId: string, role: UserRole) {
    const res = await apiRequest<{ user: User }>(
      API_ENDPOINTS.USERS.UPDATE_ROLE(userId),
      {
        method: "PATCH",
        body: JSON.stringify({ role }),
      }
    );
    return res.data.user;
  },

  async getWishlist() {
    const res = await apiRequest<{ wishlist: string[] }>(
      API_ENDPOINTS.USERS.WISHLIST,
      { method: "GET" }
    );
    return res.data.wishlist;
  },

  async addToWishlist(productId: string) {
    const res = await apiRequest<{ wishlist: string[] }>(
      API_ENDPOINTS.USERS.WISHLIST,
      {
        method: "POST",
        body: JSON.stringify({ productId }),
      }
    );
    return res.data.wishlist;
  },

  async removeFromWishlist(productId: string) {
    const res = await apiRequest<{ wishlist: string[] }>(
      API_ENDPOINTS.USERS.WISHLIST_ITEM(productId),
      { method: "DELETE" }
    );
    return res.data.wishlist;
  },
};
