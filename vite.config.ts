import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

import { localApiPlugin } from "./vite-plugins/localApiPlugin.mjs";

declare const process: {
  cwd(): string;
  env: Record<string, string | undefined>;
};

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const clerkSecretKey =
    env.CLERK_SECRET_KEY || process.env.CLERK_SECRET_KEY || "";
  const databaseUrl = env.DATABASE_URL || process.env.DATABASE_URL || "";

  return {
    plugins: [
      react(),
      tsconfigPaths(),
      localApiPlugin({ clerkSecretKey, databaseUrl }),
    ],
    server: {
      open: true,
      port: 3000,
    },
  };
});
