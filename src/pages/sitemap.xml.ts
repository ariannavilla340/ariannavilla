import type { APIRoute } from 'astro';
import { projects } from '../data/projects';

// Se completa con direcciones reales cuando existe la variable SITE_URL.
export const GET: APIRoute = ({ site }) => {
  const paths = ['/', '/sobre-mi/', '/proyectos/', ...projects.filter((p) => p.published).map((p) => `/proyectos/${p.slug}/`)];
  const urls = site ? paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n') : '';
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
