import { createApp } from "./app";
import { connectDatabase, disconnectDatabase } from "./config/db.config";
import { env } from "./config/env.config";

async function bootstrap(): Promise<void> {
  await connectDatabase();

  const app = createApp();
  const server = app.listen(env.PORT, () => {
    console.log(
      `[api] Mintory API listening on http://localhost:${env.PORT}/api/v1 (${env.NODE_ENV})`
    );
  });

  const shutdown = async (signal: string) => {
    console.log(`[api] Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

bootstrap().catch((error) => {
  console.error("[api] Failed to start server:", error);
  process.exit(1);
});
