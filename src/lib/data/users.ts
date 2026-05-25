import type { User } from "@/lib/types";

/**
 * Akun demo (MVP, tanpa database).
 * Password disimpan sebagai bcrypt hash — verifikasi tetap "real".
 *   owner@medialab.demo / owner123   → role: owner
 *   cs@medialab.demo    / cs123       → role: cs
 */
export const USERS: User[] = [
  {
    id: "u_owner",
    name: "Dina Pratama",
    email: "owner@medialab.demo",
    passwordHash:
      "$2b$10$yOht4H.fSVaY5uahTz2u7.greIkvyRWleMuaFLcsxriFQFWCmaNxi", // owner123
    role: "owner",
    avatarInitials: "DP",
  },
  {
    id: "u_cs",
    name: "Rizky Agus",
    email: "cs@medialab.demo",
    passwordHash:
      "$2b$10$OvHCulOvRlDukuLZ1FRMYOf1V3HckxWqlGa784gP7id.1dq4tbWWe", // cs123
    role: "cs",
    avatarInitials: "RA",
  },
];

export function findUserByEmail(email: string) {
  return USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findUserById(id: string) {
  return USERS.find((u) => u.id === id);
}

/** Kredensial demo untuk ditampilkan di landing & login. */
export const DEMO_CREDENTIALS = {
  owner: { email: "owner@medialab.demo", password: "owner123" },
  cs: { email: "cs@medialab.demo", password: "cs123" },
} as const;
