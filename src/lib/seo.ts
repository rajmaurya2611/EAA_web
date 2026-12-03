export const SITE_URL = (
  (import.meta.env.VITE_SITE_URL as string | undefined) || "https://www.engineersataktu.in"
).replace(/\/+$/, "");

export const SITE_NAME = "Engineers at AKTU";

export const DEFAULT_OG_IMAGE = `${SITE_URL}/app_logo.png`;
