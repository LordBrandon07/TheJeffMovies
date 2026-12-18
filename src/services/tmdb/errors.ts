import { labels } from "@i18n/labels";

type TmdbErrorCode =
  | "MISSING_CREDENTIALS"
  | "UNAUTHORIZED"
  | "NOT_FOUND"
  | "RATE_LIMITED"
  | "TIMEOUT"
  | "NETWORK"
  | "HTTP_ERROR";

class TmdbError extends Error {
  public readonly code: TmdbErrorCode;
  public readonly status?: number;

  constructor(code: TmdbErrorCode, message: string, status?: number) {
    super(message);
    this.name = "TmdbError";
    this.code = code;
    this.status = status;
  }
}

function getTmdbErrorMessage(error: unknown): string {
  if (error instanceof TmdbError) {
    switch (error.code) {
      case "MISSING_CREDENTIALS":
        return labels.errors.apiNotConfiguredDescription;
      case "UNAUTHORIZED":
        return labels.errors.unauthorized;
      case "NOT_FOUND":
        return labels.errors.notFound;
      case "RATE_LIMITED":
        return labels.errors.rateLimited;
      case "TIMEOUT":
        return labels.errors.timeout;
      case "NETWORK":
        return labels.errors.network;
      default:
        return error.message || labels.errors.genericErrorTitle;
    }
  }
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return labels.errors.genericErrorTitle;
}

export { TmdbError, getTmdbErrorMessage };
export type { TmdbErrorCode };
