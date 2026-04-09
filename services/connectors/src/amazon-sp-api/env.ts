/**
 * Amazon Selling Partner API — load credentials from process.env ONLY (server-side).
 * Never log secret values. Never return this object from HTTP handlers.
 */

export interface AmazonSpApiCredentials {
  clientId: string;
  clientSecret: string;
  refreshToken: string;
  /** e.g. na, eu, fe — used to select SP-API endpoint host */
  awsRegion?: string;
}

export function isAmazonSpApiConfigured(): boolean {
  return Boolean(
    process.env.AMAZON_SP_API_CLIENT_ID &&
      process.env.AMAZON_SP_API_CLIENT_SECRET &&
      process.env.AMAZON_SP_API_REFRESH_TOKEN,
  );
}

/**
 * @returns credentials if all required vars are set; otherwise null (caller returns 503, not secrets).
 */
export function loadAmazonSpApiCredentials(): AmazonSpApiCredentials | null {
  const clientId = process.env.AMAZON_SP_API_CLIENT_ID?.trim();
  const clientSecret = process.env.AMAZON_SP_API_CLIENT_SECRET?.trim();
  const refreshToken = process.env.AMAZON_SP_API_REFRESH_TOKEN?.trim();
  if (!clientId || !clientSecret || !refreshToken) {
    return null;
  }
  return {
    clientId,
    clientSecret,
    refreshToken,
    awsRegion: process.env.AMAZON_SP_API_AWS_REGION?.trim(),
  };
}
