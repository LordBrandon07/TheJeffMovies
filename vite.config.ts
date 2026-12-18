import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";

import { localApiPlugin } from "./vite-plugins/localApiPlugin.mjs";

export default defineConfig({
  plugins: [react(), tsconfigPaths(), localApiPlugin()],
  server: {
    open: true,
    port: 3000,
  },
});
