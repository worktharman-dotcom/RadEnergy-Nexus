/**
 * Klaviyo — private API key from environment only (server-side).
 * Never expose KLAVIYO_API_KEY to clients or logs.
 */

export interface KlaviyoCredentials {
  apiKey: string;
}

export function isKlaviyoConfigured(): boolean {
  return Boolean(process.env.KLAVIYO_API_KEY?.trim());
}

export function loadKlaviyoCredentials(): KlaviyoCredentials | null {
  const apiKey = process.env.KLAVIYO_API_KEY?.trim();
  if (!apiKey) {
    return null;
  }
  return { apiKey };
}
