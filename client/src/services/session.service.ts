import { API_ENDPOINTS } from "@/constants";
import type { ActiveSession } from "@/types/auth.types";
import { apiRequest } from "./apiClient";

export const sessionService = {
  async listSessions() {
    const res = await apiRequest<{ sessions: ActiveSession[] }>(
      API_ENDPOINTS.SESSIONS.LIST,
      { method: "GET" }
    );
    return res.data.sessions;
  },

  async revokeSession(sessionId: string) {
    const res = await apiRequest<{ id: string }>(
      API_ENDPOINTS.SESSIONS.REVOKE(sessionId),
      { method: "DELETE" }
    );
    return res.data;
  },
};
