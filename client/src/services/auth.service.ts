import { API_ENDPOINTS } from "@/constants";
import type {
  AuthResponseData,
  LoginPayload,
  RegisterPayload,
  User,
} from "@/types/auth.types";
import { apiRequest, performSilentRefresh } from "./apiClient";

export const authService = {
  async register(payload: RegisterPayload) {
    const res = await apiRequest<AuthResponseData>(API_ENDPOINTS.AUTH.REGISTER, {
      method: "POST",
      body: JSON.stringify(payload),
      skipAuth: true,
    });
    return res.data;
  },

  async login(payload: LoginPayload) {
    const res = await apiRequest<AuthResponseData>(API_ENDPOINTS.AUTH.LOGIN, {
      method: "POST",
      body: JSON.stringify(payload),
      skipAuth: true,
    });
    return res.data;
  },

  refresh() {
    return performSilentRefresh();
  },

  async logout() {
    const res = await apiRequest<null>(API_ENDPOINTS.AUTH.LOGOUT, {
      method: "POST",
      skipAuth: true,
    });
    return res;
  },

  async logoutAll() {
    const res = await apiRequest<null>(API_ENDPOINTS.AUTH.LOGOUT_ALL, {
      method: "POST",
    });
    return res;
  },

  async getMe() {
    const res = await apiRequest<{ user: User }>(API_ENDPOINTS.AUTH.ME, {
      method: "GET",
    });
    return res.data.user;
  },
};
