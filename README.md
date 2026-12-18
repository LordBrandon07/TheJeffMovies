# TheJeffMovies

Plataforma personal para descubrir películas y series, marcarlas como vistas, calificarlas del 1 al 10 de forma independiente por perfil y construir tu propio ranking.

## Stack tecnológico

- React 19 + TypeScript (modo estricto)
- Vite 7
- `react-router-dom`
- `styled-components` v6
- `lucide-react`
- ESLint 9 + Prettier
- TMDB API v3 (solo metadatos, imágenes, reparto y tráilers; las calificaciones pertenecen 100% a los perfiles locales de TheJeffMovies)

## Configuración de TMDB

1. Crea una cuenta gratuita en [The Movie Database (TMDB)](https://www.themoviedb.org/settings/api) y genera un **API Read Access Token** (o una **API Key v3**).
2. Copia `.env.example` a `.env` en la raíz de `TheJeffMovies`:

```env
VITE_TMDB_API_READ_ACCESS_TOKEN=tu_token_aqui
```

> Nota: Las variables con prefijo `VITE_` se incluyen en el bundle del navegador. Son adecuadas para uso personal y desarrollo local; para un despliegue público con secretos privados, mueve las peticiones detrás de un proxy o backend propio.

## Scripts disponibles

```bash
npm.cmd run dev           # Inicia el servidor de desarrollo en http://localhost:3000
npm.cmd run build         # Verifica tipos (tsc -b) y genera el build en dist/
npm.cmd run lint          # Ejecuta ESLint
npm.cmd run format        # Formatea los archivos con Prettier
npm.cmd run format:check  # Verifica el formato con Prettier
npm.cmd run preview       # Previsualiza el build de producción
```

## Funcionalidades principales

- **Perfiles locales independientes:** crea, edita, elimina y cambia de perfil; cada uno conserva su propio historial, notas (1–10) y comentarios en `localStorage` (`thejeffmovies:v1`).
- **Buscador dinámico con debounce:** busca películas y series en TMDB con filtro por tipo (`Todos`, `Películas`, `Series`).
- **Descubrimiento:** tendencias, películas populares, series populares, próximos estrenos y recomendaciones.
- **Ficha de detalle:** póster, fondo, sinopsis, fecha de estreno, géneros, duración o temporadas/episodios, reparto, dirección, tráiler de YouTube y acciones del perfil activo.
- **Mi colección y Mi ranking:** vistas filtradas (todas, películas, series, pendientes de calificar, todavía no vistas) y ranking ordenado de mejor a peor o de peor a mejor.
