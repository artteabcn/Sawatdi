// PBKDF2 through Web Crypto. 100 000 is the most Cloudflare Workers allows.
const ITERATIONS = 100_000;

const toHex = (bytes: Uint8Array): string => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

async function derive(password: string, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, key, 256);
  return toHex(new Uint8Array(bits));
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `pbkdf2:${ITERATIONS}:${toHex(salt)}:${await derive(password, salt, ITERATIONS)}`;
}

export async function sha256Hex(value: string): Promise<string> {
  return toHex(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))));
}

export async function verifyPassword(password: string, stored: string): Promise<{ ok: boolean; outdated: boolean }> {
  const [scheme, a, b, c] = stored.split(':');
  if (scheme === 'pbkdf2' && a && b && c) {
    const salt = new Uint8Array((b.match(/../g) ?? []).map((h) => parseInt(h, 16)));
    return { ok: (await derive(password, salt, Number(a))) === c, outdated: false };
  }
  // Accounts created before salted hashes: accept once, then re-hash.
  if (scheme === 'sha256' && a) return { ok: (await sha256Hex(password)) === a, outdated: true };
  return { ok: false, outdated: false };
}
