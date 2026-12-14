const vercelProd = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL; // set by Vercel at build, no protocol
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelProd ? `https://${vercelProd}` : 'http://localhost:3000')
).replace(/\/$/, '');
