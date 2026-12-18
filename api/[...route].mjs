import { createApiHandler } from "../server/apiHandler.mjs";

const handleApiRequest = createApiHandler();

export default async function handler(req, res) {
  return handleApiRequest(req, res);
}
