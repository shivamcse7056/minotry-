import dotenv from "dotenv";
import path from "path";
import { z } from "zod";
import { AUTH_CONSTANTS } from "../constants";

dotenv.config({ path: path.resolve(process.cwd(), "api/.env") });
dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().positive().default(5000),
  MONGO_URI: z.string().min(1).default("mongodb://127.0.0.1:27017/mintory"),
  JWT_ACCESS_SECRET: z
    .string()
    .min(16, "JWT_ACCESS_SECRET must be at least 16 characters")
    .default("dev-only-access-secret-change-in-production-32"),
  JWT_REFRESH_SECRET: z
    .string()
    .min(16, "JWT_REFRESH_SECRET must be at least 16 characters")
    .default("dev-only-refresh-secret-change-in-production-32"),
  ACCESS_TOKEN_TTL: z.string().default(AUTH_CONSTANTS.ACCESS_TOKEN_TTL),
  REFRESH_TOKEN_TTL: z.string().default(AUTH_CONSTANTS.REFRESH_TOKEN_TTL),
  CORS_ORIGIN: z.string().default("http://localhost:3000"),
  COOKIE_SECURE: z
    .enum(["true", "false"])
    .optional()
    .transform((v) => v === "true"),
  COOKIE_DOMAIN: z.string().optional(),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("Invalid backend environment configuration:", parsed.error.flatten().fieldErrors);
  process.exit(1);
}

const data = parsed.data;

if (data.NODE_ENV === "production") {
  if (
    data.JWT_ACCESS_SECRET.includes("dev-only") ||
    data.JWT_REFRESH_SECRET.includes("dev-only")
  ) {
    console.error("FATAL: Refusing to start production server with default JWT secrets.");
    process.exit(1);
  }
  if (data.JWT_ACCESS_SECRET === data.JWT_REFRESH_SECRET) {
    console.error("FATAL: JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be distinct.");
    process.exit(1);
  }
}

export const env = {
  ...data,
  isProd: data.NODE_ENV === "production",
  cookieSecure: data.COOKIE_SECURE ?? data.NODE_ENV === "production",
  corsOrigins: data.CORS_ORIGIN.split(",")
    .map((o) => o.trim())
    .filter(Boolean),
} as const;
