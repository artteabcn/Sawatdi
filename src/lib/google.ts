import { z } from 'zod';
import type { GoogleProfile } from './accounts.js';

export interface GoogleConfig {
  clientId: string;
  clientSecret: string;
  tokenUrl: string;
  adminEmail: string;
}

/** Null until the site owner has added the Google credentials. */
export function googleConfig(env: Record<string, unknown> | undefined): GoogleConfig | null {
  const read = (key: string): string => (typeof env?.[key] === 'string' ? (env[key] as string) : '');
  const clientId = read('GOOGLE_CLIENT_ID');
  const clientSecret = read('GOOGLE_CLIENT_SECRET');
  if (!clientId || !clientSecret) return null;
  return { clientId, clientSecret, adminEmail: read('ADMIN_EMAIL'), tokenUrl: read('GOOGLE_TOKEN_URL') || 'https://oauth2.googleapis.com/token' };
}

export const callbackUrl = (requestUrl: string): string => new URL('/api/auth/google-callback', requestUrl).toString();

const Claims = z.object({
  iss: z.enum(['https://accounts.google.com', 'accounts.google.com']),
  aud: z.string(),
  exp: z.number(),
  sub: z.string().min(1),
  email: z.string().email(),
  email_verified: z.literal(true),
  name: z.string().default('')
});

/**
 * Swap the one-time code for the person's verified profile. The ID token comes
 * straight from Google over TLS, so its claims are checked but not its signature.
 */
export async function exchangeCode(config: GoogleConfig, code: string, redirectUri: string): Promise<GoogleProfile> {
  const response = await fetch(config.tokenUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ code, client_id: config.clientId, client_secret: config.clientSecret, redirect_uri: redirectUri, grant_type: 'authorization_code' })
  });
  if (!response.ok) throw new Error(`token exchange failed: ${response.status}`);
  const { id_token: idToken } = (await response.json()) as { id_token?: string };
  const payload = idToken?.split('.')[1];
  if (!payload) throw new Error('no id token');
  const bytes = Uint8Array.from(atob(payload.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  const claims = Claims.parse(JSON.parse(new TextDecoder().decode(bytes)));
  if (claims.aud !== config.clientId || claims.exp * 1000 < Date.now()) throw new Error('id token not for this app');
  return { sub: claims.sub, email: claims.email, name: claims.name };
}
