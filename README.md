# TheJeffMovies

Plataforma personal y colaborativa de cine y series con estética minimalista inspirada en **TIDAL** (conservando pósteres verticales `2:3`), autenticación real con **Clerk**, calificaciones decimales (1.00–10.00), promedios y comentarios globales.

## Variables de entorno (`.env`)

Copia `.env.example` a `.env` en la raíz de `TheJeffMovies` y completa:

```env
# Clerk (https://dashboard.clerk.com)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...   # Solo servidor, NUNCA uses prefijo VITE_

# TMDB (https://www.themoviedb.org/settings/api)
VITE_TMDB_API_READ_ACCESS_TOKEN=...
```

## Scripts disponibles

```bash
npm.cmd run dev           # Inicia el servidor de desarrollo + API segura en http://localhost:3000
npm.cmd run build         # Verifica tipos (tsc -b) y genera el build en dist/
npm.cmd run lint          # Ejecuta ESLint
npm.cmd run format        # Formatea los archivos con Prettier
npm.cmd run format:check  # Verifica el formato con Prettier
npm.cmd run preview       # Previsualiza el build de producción
```

## Características principales

- **Diseño inspirado en TIDAL:** modo oscuro (`#000000` / `#0d0d0d` / acento cian `#00ffff`), modo claro coherente y modo automático, manteniendo pósteres verticales `2:3` y carruseles horizontales en la página principal.
- **Autenticación con Clerk (Frontend + Backend):** registro e inicio de sesión en español, rutas protegidas, cierre de sesión y verificación de JWT (`verifyToken` de `@clerk/backend`) en todos los endpoints `/api/*`.
- **Perfil único 1:1 con Clerk:** cada cuenta autenticada tiene un único perfil vinculado a `user.id`, con edición de nombre visible, foto personalizada o los 4 avatares predeterminados (`src/assets/avatars`).
- **Buscador global en el header + buscador destacado en inicio:** ambos reutilizan `useMediaSearch` con debounce, filtros `Todos / Películas / Series` y navegación por teclado.
- **Calificaciones decimales globales y comentarios compartidos:** notas de `1.00` a `10.00` (máx. 2 decimales), promedio global calculado desde valoraciones individuales, estado automático de _Ya vista_ y edición/eliminación exclusiva del autor.
