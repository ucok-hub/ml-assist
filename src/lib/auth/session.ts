import "server-only";
import { cookies } from "next/headers";
import { SignJWT, jwtVerify } from "jose";
import type { SessionUser } from "@/lib/types";

const COOKIE_NAME = "lumina_session";
const MAX_AGE = 60 * 60 * 8; // 8 jam

/**
 * Secret untuk menandatangani sesi. Di produksi WAJIB di-set via env
 * AUTH_SECRET. Untuk MVP/demo ada fallback agar langsung jalan.
 */
function getSecret() {
  const secret =
    process.env.AUTH_SECRET ?? "lumina-mvp-demo-secret-change-me-in-prod";
  return new TextEncoder().encode(secret);
}

export async function createSession(user: SessionUser) {
  const token = await new SignJWT({ user })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(getSecret());

  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}

/** Baca & verifikasi sesi dari cookie. null jika tak ada / invalid. */
export async function getSession(): Promise<SessionUser | null> {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return (payload.user as SessionUser) ?? null;
  } catch {
    return null;
  }
}

export { COOKIE_NAME, getSecret };
