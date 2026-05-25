export type Role = "owner" | "cs";

export interface User {
  id: string;
  name: string;
  email: string;
  /** bcrypt hash */
  passwordHash: string;
  role: Role;
  avatarInitials: string;
}

/** Payload sesi yang disimpan di JWT cookie. */
export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatarInitials: string;
}

/* ----------------------------- Domain: chat ----------------------------- */

export type ChatTrack = "regulasi" | "penawaran";

export interface ChatMessage {
  id: string;
  role: "bot" | "user";
  /** Teks utama. Bisa multi-paragraf (dipisah \n\n). */
  text: string;
  /** Kutipan regulasi/SOP yang ditampilkan sebagai sumber. */
  citation?: { ref: string; title: string };
  /** Bila pesan bot membawa kartu penawaran. */
  offer?: Offer;
  createdAt: string;
}

/** Pilihan (chip) yang bisa diklik user untuk melanjutkan percakapan. */
export interface ChatChoice {
  id: string;
  label: string;
  /** Node tujuan saat chip diklik. */
  next: string;
  track?: ChatTrack;
}

/* --------------------------- Domain: penawaran --------------------------- */

export interface OfferLine {
  name: string;
  qty: number;
  unitPrice: number;
}

export interface Offer {
  id: string;
  number: string; // mis. PNW/2026/0001
  clientName: string;
  packageName: string;
  lines: OfferLine[];
  taxRate: number; // mis. 0.11
  notes: string[];
  validUntil: string;
  createdAt: string;
  createdBy: string; // user id
}

/* --------------------------- Domain: history ----------------------------- */

export interface ChatSession {
  id: string;
  userId: string;
  userName: string;
  userRole: Role;
  track: ChatTrack;
  title: string;
  messageCount: number;
  startedAt: string;
  /** Untuk demo: cuplikan pesan agar history terasa hidup. */
  preview: string;
}
