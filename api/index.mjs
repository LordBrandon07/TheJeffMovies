import { createApiHandler } from "../server/apiHandler.mjs";

const handleApiRequest = createApiHandler();

function normalizeRequestUrl(rawUrl) {
  const parsedUrl = new URL(rawUrl || "/api/", "http://localhost");
  const routePath = parsedUrl.searchParams.get("__path");

  if (routePath === null) {
    return rawUrl || "/api/";
  }

  parsedUrl.searchParams.delete("__path");
  const cleanPath = routePath.replace(/^\/+/, "");
  const remainingQuery = parsedUrl.searchParams.toString();

  return `/api/${cleanPath}${remainingQuery ? `?${remainingQuery}` : ""}`;
}

export default async function handler(req, res) {
  req.url = normalizeRequestUrl(req.url);
  return handleApiRequest(req, res);
}
