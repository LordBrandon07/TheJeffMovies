const environment = {
  APP_NAME: (import.meta.env.VITE_APP_NAME as string) ?? "TheJeffMovies",
  CLERK_PUBLISHABLE_KEY:
    (import.meta.env.VITE_CLERK_PUBLISHABLE_KEY as string) ?? "",
  TMDB_API_READ_ACCESS_TOKEN:
    (import.meta.env.VITE_TMDB_API_READ_ACCESS_TOKEN as string) ?? "",
  TMDB_API_KEY: (import.meta.env.VITE_TMDB_API_KEY as string) ?? "",
  TMDB_LANGUAGE: (import.meta.env.VITE_TMDB_LANGUAGE as string) || "es-MX",
  TMDB_API_BASE_URL:
    (import.meta.env.VITE_TMDB_API_BASE_URL as string) ||
    "https://api.themoviedb.org/3",
  TMDB_IMAGE_BASE_URL:
    (import.meta.env.VITE_TMDB_IMAGE_BASE_URL as string) ||
    "https://image.tmdb.org/t/p",
  FETCH_TIMEOUT: Number(import.meta.env.VITE_FETCH_TIMEOUT ?? 15000),
};

export { environment };
