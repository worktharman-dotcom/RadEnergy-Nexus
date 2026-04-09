/**
 * Gorgias — credentials from environment only (server-side).
 * Typical REST base: https://{subdomain}.gorgias.com/api/
 */

export interface GorgiasCredentials {
  subdomain: string;
  email: string;
  apiKey: string;
}

export function isGorgiasConfigured(): boolean {
  return Boolean(
    process.env.GORGIAS_SUBDOMAIN?.trim() &&
      process.env.GORGIAS_EMAIL?.trim() &&
      process.env.GORGIAS_API_KEY?.trim(),
  );
}

export function loadGorgiasCredentials(): GorgiasCredentials | null {
  const subdomain = process.env.GORGIAS_SUBDOMAIN?.trim();
  const email = process.env.GORGIAS_EMAIL?.trim();
  const apiKey = process.env.GORGIAS_API_KEY?.trim();
  if (!subdomain || !email || !apiKey) {
    return null;
  }
  return { subdomain, email, apiKey };
}
