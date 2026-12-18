import { environment } from "@config/environment";

import { TmdbError } from "./errors";

type TmdbImageSize = "w185" | "w342" | "w500" | "w780" | "w1280" | "original";

interface ICacheEntry<T> {
  data: T;
  expiresAt: number;
}

interface ITmdbFetchOptions {
  signal?: AbortSignal;
  ttlMs?: number;
  skipLanguage?: boolean;
}

const DEFAULT_CACHE_TTL_MS = 5 * 60 * 1000;
const responseCache = new Map<string, ICacheEntry<object>>();

function hasTmdbCredentials(): boolean {
  return Boolean(
    environment.TMDB_API_READ_ACCESS_TOKEN.trim() ||
    environment.TMDB_API_KEY.trim(),
  );
}

function buildImageUrl(
  path: string | null,
  size: TmdbImageSize = "w500",
): string | null {
  if (!path) {
    return null;
  }
  const baseUrl = environment.TMDB_IMAGE_BASE_URL.replace(/\/+$/, "");
  return `${baseUrl}/${size}${path}`;
}

async function tmdbFetch<T extends object>(
  endpoint: string,
  params: Record<string, string | number | undefined> = {},
  options: ITmdbFetchOptions = {},
): Promise<T> {
  if (!hasTmdbCredentials()) {
    throw new TmdbError(
      "MISSING_CREDENTIALS",
      "Falta configurar VITE_TMDB_API_READ_ACCESS_TOKEN o VITE_TMDB_API_KEY en .env",
    );
  }

  const baseUrl = environment.TMDB_API_BASE_URL.replace(/\/+$/, "");
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = new URL(`${baseUrl}${cleanEndpoint}`);

  if (!options.skipLanguage && !params.language) {
    url.searchParams.set("language", environment.TMDB_LANGUAGE);
  }

  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== "") {
      url.searchParams.set(key, String(value));
    }
  }

  const token = environment.TMDB_API_READ_ACCESS_TOKEN.trim();
  const apiKey = environment.TMDB_API_KEY.trim();

  if (!token && apiKey) {
    url.searchParams.set("api_key", apiKey);
  }

  const cacheKey = url.toString();
  const ttlMs = options.ttlMs ?? DEFAULT_CACHE_TTL_MS;
  const cached = responseCache.get(cacheKey);

  if (cached && cached.expiresAt > Date.now()) {
    return cached.data as T;
  }

  const controller = new AbortController();
  let timedOut = false;

  const timeoutId = window.setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, environment.FETCH_TIMEOUT);

  const handleExternalAbort = () => {
    controller.abort();
  };

  if (options.signal) {
    if (options.signal.aborted) {
      window.clearTimeout(timeoutId);
      throw new DOMException("Aborted", "AbortError");
    }
    options.signal.addEventListener("abort", handleExternalAbort, {
      once: true,
    });
  }

  try {
    const headers: Record<string, string> = {
      Accept: "application/json",
    };

    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(url.toString(), {
      method: "GET",
      headers,
      signal: controller.signal,
    });

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) {
        throw new TmdbError("UNAUTHORIZED", "Token o API key inválida", 401);
      }
      if (response.status === 404) {
        throw new TmdbError("NOT_FOUND", "Contenido no encontrado", 404);
      }
      if (response.status === 429) {
        throw new TmdbError(
          "RATE_LIMITED",
          "Límite de peticiones alcanzado",
          429,
        );
      }
      throw new TmdbError(
        "HTTP_ERROR",
        `Error HTTP ${response.status} al consultar TMDB`,
        response.status,
      );
    }

    const data = (await response.json()) as T;
    if (ttlMs > 0) {
      responseCache.set(cacheKey, {
        data,
        expiresAt: Date.now() + ttlMs,
      });
    }
    return data;
  } catch (error) {
    if (error instanceof TmdbError) {
      throw error;
    }
    if (error instanceof DOMException && error.name === "AbortError") {
      if (timedOut) {
        throw new TmdbError("TIMEOUT", "La petición superó el tiempo límite");
      }
      throw error;
    }
    throw new TmdbError("NETWORK", "Error de red al conectar con TMDB");
  } finally {
    window.clearTimeout(timeoutId);
    options.signal?.removeEventListener("abort", handleExternalAbort);
  }
}

export { buildImageUrl, hasTmdbCredentials, tmdbFetch };
export type { TmdbImageSize };
