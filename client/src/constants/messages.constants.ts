export const UI_MESSAGES = {
  APP_NAME: "Mintory",
  APP_TAGLINE: "Inventory Management System",
  LOGIN: {
    TITLE: "Welcome back",
    SUBTITLE: "Sign in to manage your stock, warehouses, and team.",
    SUBMIT: "Sign in",
    SUBMITTING: "Signing in...",
    NO_ACCOUNT: "New to Mintory?",
    REGISTER_LINK: "Create an account",
    FORGOT_LINK: "Forgot password?",
  },
  REGISTER: {
    TITLE: "Create your account",
    SUBTITLE: "Set up secure access to your inventory workspace.",
    SUBMIT: "Create account",
    SUBMITTING: "Creating account...",
    HAVE_ACCOUNT: "Already have an account?",
    LOGIN_LINK: "Sign in",
    FIRST_USER_HINT: "The first account registered in a fresh database receives Admin access.",
  },
  FORGOT: {
    TITLE: "Reset your password",
    SUBTITLE: "Enter your account email and we will send recovery guidance.",
    SUBMIT: "Send reset instructions",
    SUCCESS: "If an account matches that email, password reset instructions have been queued.",
    BACK_TO_LOGIN: "Back to sign in",
  },
  SESSION_EXPIRY: {
    REFRESH_EXPIRED: "Your 15-day session expired. Please sign in again.",
    TOKEN_REUSED: "We signed you out to protect your account after unusual session activity.",
    PASSWORD_CHANGED: "Your password was updated. Please sign in with your new password.",
  },
  ERRORS: {
    GENERIC: "Something went wrong. Please try again.",
    NETWORK: "Cannot reach the Mintory API server. Make sure the backend is running.",
    OFFLINE_HINT: "Check that the backend is listening on port 5000.",
  },
} as const;
