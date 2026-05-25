import { NextResponse, type NextRequest } from "next/server";
import { jwtVerify } from "jose";
import type { SessionUser } from "@/lib/types";

const COOKIE_NAME = "lumina_session";

function getSecret() {
  const secret =
    process.env.AUTH_SECRET ?? "lumina-mvp-demo-secret-change-me-in-prod";
  return new TextEncoder().encode(secret);
}

/** Rute yang hanya boleh diakses owner (privacy / RBAC). */
const OWNER_ONLY = ["/app/history", "/app/dashboard"];

async function readSession(req: NextRequest): Promise<SessionUser | null> {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return (payload.user as SessionUser) ?? null;
  } catch {
    return null;
  }
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const session = await readSession(req);

  // Semua /app/* butuh login.
  if (!session) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  // Lapis RBAC pertama: area owner-only.
  const isOwnerOnly = OWNER_ONLY.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
  if (isOwnerOnly && session.role !== "owner") {
    const url = req.nextUrl.clone();
    url.pathname = "/unauthorized";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Lindungi seluruh area aplikasi.
  matcher: ["/app/:path*"],
};
