import crypto from "crypto";
import { cookies } from "next/headers";

const SESSION_COOKIE_NAME = "portfolio_admin_session";
const SESSION_DURATION_MS = 8 * 60 * 60 * 1000; // 8 hours
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const MAX_ATTEMPTS = 10;

// In-memory rate limiter
interface RateLimitEntry {
  attempts: number;
  blockedUntil: number;
  startedAt: number;
}
const rateLimitMap = new Map<string, RateLimitEntry>();

function getSecretKey(): string {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("CRITICAL SECURITY ERROR: SESSION_SECRET of at least 32 characters is required in production");
    }
    return "dev_local_only_session_fallback_secret_key_8f3d6c7b9a1e4f2";
  }
  return secret;
}

/**
 * Hash password securely using Node.js crypto scrypt + cryptographic salt
 * (OWASP recommended password hashing algorithm)
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = crypto.scryptSync(password, salt, 64);
  return `scrypt$${salt}$${derivedKey.toString("hex")}`;
}

/**
 * Verify a candidate password against a stored scrypt or bcrypt hash
 */
export function verifyPassword(password: string, storedHash: string): boolean {
  if (!password || password.length > 256 || !storedHash.startsWith("scrypt$")) return false;
  const [,salt,expectedHashHex] = storedHash.split("$");
  if (!salt || !/^[0-9a-f]{128}$/i.test(expectedHashHex || "")) return false;
  const derived = crypto.scryptSync(password,salt,64);
  return crypto.timingSafeEqual(derived,Buffer.from(expectedHashHex,"hex"));
}

// One configured administrator. The environment is authoritative;
// never load credentials from a repository file in production.
export function getAdminCredentials(): { username: string; passwordHash: string } {
  const username = (process.env.ADMIN_USERNAME || "plpanjali05").trim();
  const storedHash = process.env.ADMIN_PASSWORD_HASH || "";
  const password = process.env.ADMIN_PASSWORD || "";
  if (storedHash.startsWith("scrypt$")) return {username,passwordHash:storedHash};
  return {username,passwordHash:password ? hashPassword(password) : ""};
}

/**
 * Check and record login rate limiting
 */
export function checkRateLimit(identifier: string): { allowed: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const entry = rateLimitMap.get(identifier);

  if (!entry) {
    return { allowed: true };
  }

  if (entry.blockedUntil > now) {
    const remaining = Math.ceil((entry.blockedUntil - now) / 1000);
    return { allowed: false, retryAfterSeconds: remaining };
  }

  // Keep failures within a bounded rolling window.
  if (now - entry.startedAt >= RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.delete(identifier);
    return { allowed: true };
  }

  return { allowed: true };
}

export function recordFailedAttempt(identifier: string): { blocked: boolean; retryAfterSeconds?: number } {
  const now = Date.now();
  const previous = rateLimitMap.get(identifier);
  const entry = previous && now - previous.startedAt < RATE_LIMIT_WINDOW_MS ? previous : { attempts: 0, blockedUntil: 0, startedAt: now };

  entry.attempts += 1;
  if (entry.attempts >= MAX_ATTEMPTS) {
    entry.blockedUntil = now + RATE_LIMIT_WINDOW_MS;
    rateLimitMap.set(identifier, entry);
    return { blocked: true, retryAfterSeconds: Math.ceil(RATE_LIMIT_WINDOW_MS / 1000) };
  }

  rateLimitMap.set(identifier, entry);
  return { blocked: false };
}

export function clearRateLimit(identifier: string): void {
  rateLimitMap.delete(identifier);
}

/**
 * Create a cryptographically signed session token
 */
export function createSessionToken(username: string): string {
  const payload = {
    username,
    createdAt: Date.now(),
    expiresAt: Date.now() + SESSION_DURATION_MS,
    nonce: crypto.randomBytes(16).toString("hex"),
  };

  const payloadBase64 = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", getSecretKey())
    .update(payloadBase64)
    .digest("base64url");

  return `${payloadBase64}.${signature}`;
}

/**
 * Verify a session token
 */
export function verifySessionToken(token: string): { valid: boolean; username?: string } {
  if (!token || typeof token !== "string") return { valid: false };

  const parts = token.split(".");
  if (parts.length !== 2) return { valid: false };

  const [payloadBase64, providedSig] = parts;

  const expectedSig = crypto
    .createHmac("sha256", getSecretKey())
    .update(payloadBase64)
    .digest("base64url");

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return { valid: false };
  }

  try {
    const jsonStr = Buffer.from(payloadBase64, "base64url").toString("utf-8");
    const payload = JSON.parse(jsonStr);

    if (typeof payload.username !== "string" || !Number.isFinite(payload.expiresAt) || !Number.isFinite(payload.createdAt) || payload.expiresAt - payload.createdAt > SESSION_DURATION_MS || payload.createdAt > Date.now() + 60000 || Date.now() >= payload.expiresAt) {
      return { valid: false };
    }

    return { valid: true, username: payload.username };
  } catch {
    return { valid: false };
  }
}

/**
 * Server-side helper to verify the current admin request session from cookies
 */
export async function getAuthenticatedAdmin(): Promise<{ authenticated: boolean; username?: string }> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    if (!token) return { authenticated: false };

    const result = verifySessionToken(token);
    if (!result.valid || !result.username) {
      return { authenticated: false };
    }

    const credentials = getAdminCredentials();
    if (result.username !== credentials.username) {
      return { authenticated: false };
    }

    return { authenticated: true, username: result.username };
  } catch {
    return { authenticated: false };
  }
}

export { SESSION_COOKIE_NAME, SESSION_DURATION_MS };
