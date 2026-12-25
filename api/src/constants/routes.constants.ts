export const API_ROUTES = {
  PREFIX: "/api/v1",
  HEALTH: "/health",
  AUTH: {
    BASE: "/auth",
    REGISTER: "/register",
    LOGIN: "/login",
    REFRESH: "/refresh",
    LOGOUT: "/logout",
    LOGOUT_ALL: "/logout-all",
    ME: "/me",
  },
  SESSIONS: {
    BASE: "/sessions",
    BY_ID: "/:id",
  },
  USERS: {
    BASE: "/users",
    ME: "/me",
    PASSWORD: "/me/password",
    ROLE: "/:id/role",
  },
} as const;
