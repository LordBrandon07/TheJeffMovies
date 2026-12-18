# TheJeffMovies

Plataforma personal y colaborativa de cine y series con estética minimalista inspirada en **TIDAL** (pósteres verticales `2:3`), autenticación real con **Clerk**, lista personal **Ver próximamente**, calificaciones decimales (1.00–10.00), promedios y comentarios globales sobre **Neon PostgreSQL (`us-east-1`)** y **Vercel**.

## Variables de entorno (`.env`)

Copia `.env.example` a `.env` en la raíz de `TheJeffMovies` (y agrega las mismas variables en Vercel → _Settings → Environment Variables_):

```env
# Clerk (https://dashboard.clerk.com)
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...       # Solo backend (NUNCA VITE_)

# Neon PostgreSQL — región us-east-1 (https://console.neon.tech)
DATABASE_URL=postgresql://...sslmode=require   # Solo backend (NUNCA VITE_)

# TMDB (https://www.themoviedb.org/settings/api)
VITE_TMDB_API_READ_ACCESS_TOKEN=...
```

> El esquema SQL se encuentra en [`db/schema.sql`](./db/schema.sql) y el backend lo ejecuta de forma idempotente en el primer request contra Neon.

## Despliegue en Vercel + Neon (`us-east-1`)

1. Crea un proyecto en [Neon](https://console.neon.tech) seleccionando la región **`AWS US East (N. Virginia) — us-east-1`**.
2. Copia la **Connection string (Pooled)** y agrégala como `DATABASE_URL` en `.env` (local) y en Vercel.
3. Sube el repositorio a GitHub e impórtalo en [Vercel](https://vercel.com) (plan Hobby para uso personal).
4. Configura las variables de entorno en Vercel: `VITE_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `DATABASE_URL` y `VITE_TMDB_API_READ_ACCESS_TOKEN`.
5. Despliega: `vercel.json` fija la región **`iad1` (`us-east-1`)** junto a Neon y enruta `/api/*` a la función serverless `api/[...route].mjs`.

## Scripts disponibles

```bash
npm.cmd run dev           # Desarrollo local (usa Neon si DATABASE_URL está definido)
npm.cmd run build         # Verifica tipos (tsc -b) y genera el build en dist/
npm.cmd run lint          # Ejecuta ESLint
npm.cmd run format        # Formatea los archivos con Prettier
npm.cmd run format:check  # Verifica el formato con Prettier
npm.cmd run preview       # Previsualiza el build de producción
```
