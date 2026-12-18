import { createApiHandler } from "../server/apiHandler.mjs";

export function localApiPlugin(options = {}) {
  const middleware = createApiHandler(options);
  return {
    name: "thejeffmovies-local-api",
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}
