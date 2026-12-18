import type { Plugin } from "vite";

export interface ILocalApiPluginOptions {
  clerkSecretKey?: string;
  databaseUrl?: string;
}

export function localApiPlugin(options?: ILocalApiPluginOptions): Plugin;
