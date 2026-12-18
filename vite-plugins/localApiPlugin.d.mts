import type { Plugin } from "vite";

export interface ILocalApiPluginOptions {
  clerkSecretKey?: string;
}

export function localApiPlugin(options?: ILocalApiPluginOptions): Plugin;
