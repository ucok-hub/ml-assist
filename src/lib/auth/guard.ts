import "server-only";
import { redirect } from "next/navigation";
import { getSession } from "./session";
import type { Role, SessionUser } from "@/lib/types";

/** Wajib login. Redirect ke /login bila tidak. */
export async function requireUser(): Promise<SessionUser> {
  const user = await getSession();
  if (!user) redirect("/login");
  return user;
}

/**
 * Wajib login DAN punya salah satu role yang diizinkan.
 * Inilah lapis kedua RBAC (selain middleware) — ditegakkan di server,
 * jadi tak bisa di-bypass dari klien.
 */
export async function requireRole(...allowed: Role[]): Promise<SessionUser> {
  const user = await requireUser();
  if (!allowed.includes(user.role)) redirect("/unauthorized");
  return user;
}
