const PRODUCTION = "https://mesothing.vercel.app";
const env = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
// A localhost value copied from .env.example must never reach search engines
export const SITE_URL = env && !/localhost|127\.0\.0\.1/.test(env) ? env : PRODUCTION;
