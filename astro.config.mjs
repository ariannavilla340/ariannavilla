import { defineConfig } from 'astro/config';

// Cuando tengas tu dominio, cargalo en la variable de entorno SITE_URL
// (en Vercel/Netlify) para que las etiquetas de SEO usen la URL real.
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  output: 'static',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
