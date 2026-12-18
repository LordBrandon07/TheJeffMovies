const auth = {
  brandTagline:
    "Tu plataforma personal de cine y series. Descubre, califica con precisión decimal y construye rankings junto a la comunidad.",
  signInTitle: "Bienvenido de nuevo",
  signInSubtitle: "Inicia sesión para acceder a tu colección y tus rankings.",
  signUpTitle: "Crea tu cuenta",
  signUpSubtitle:
    "Regístrate para guardar tus películas vistas, calificaciones y comentarios.",
  loadingSession: "Verificando tu sesión...",
  signOut: "Cerrar sesión",
  setupTitle: "Configura Clerk para activar la autenticación",
  setupDescription:
    "Para proteger TheJeffMovies con inicio de sesión y registro real, agrega tus claves de Clerk en el archivo .env.",
  setupStep1:
    "1. Crea una aplicación en dashboard.clerk.com y copia tus claves de API.",
  setupStep2: "2. Añade VITE_CLERK_PUBLISHABLE_KEY en .env para el frontend.",
  setupStep3:
    "3. Añade CLERK_SECRET_KEY en .env (sin prefijo VITE_) para verificar tokens en el servidor.",
  setupStep4: "4. Reinicia el servidor de Vite (npm.cmd run dev).",
};

export { auth };
