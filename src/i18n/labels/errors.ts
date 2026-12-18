const errors = {
  apiNotConfiguredTitle: "Conecta la API gratuita de TMDB",
  apiNotConfiguredDescription:
    "Para mostrar películas, series, pósteres y reparto reales de TMDB, crea un archivo .env en la raíz de TheJeffMovies con tu clave o token de lectura.",
  apiSetupStep1:
    "1. Crea una cuenta gratuita en themoviedb.org y genera tu API Read Access Token (o API Key v3).",
  apiSetupStep2:
    "2. Copia .env.example a .env y pega tu valor en VITE_TMDB_API_READ_ACCESS_TOKEN (o VITE_TMDB_API_KEY).",
  apiSetupStep3: "3. Reinicia el servidor de Vite (npm.cmd run dev).",
  apiSetupNote:
    "Mientras tanto, ya puedes crear perfiles locales y navegar por la estructura de TheJeffMovies.",
  genericErrorTitle: "Ocurrió un problema al consultar TMDB",
  unauthorized:
    "Las credenciales de TMDB fueron rechazadas. Revisa tu token o API key en el archivo .env.",
  notFound: "No pudimos encontrar el contenido solicitado.",
  rateLimited:
    "Se superó temporalmente el límite de peticiones de TMDB. Espera unos segundos y reintenta.",
  timeout:
    "La petición tardó demasiado en responder. Verifica tu conexión e inténtalo de nuevo.",
  network:
    "No se pudo conectar con TMDB. Revisa tu conexión a internet e inténtalo nuevamente.",
};

export { errors };
