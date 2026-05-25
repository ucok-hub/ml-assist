import type { ChatSession, Offer } from "@/lib/types";

/**
 * Data riwayat & penawaran fake untuk demo.
 * Catatan: isinya rekayasa, TETAPI akses ke data ini dipagari RBAC nyata —
 * hanya owner yang boleh membuka /app/history & /app/dashboard.
 */

export const SEED_SESSIONS: ChatSession[] = [
  {
    id: "s1",
    userId: "u_cs",
    userName: "Rizky Agus",
    userRole: "cs",
    track: "penawaran",
    title: "Penawaran SMM Growth — Kopi Senja",
    messageCount: 8,
    startedAt: "2026-05-24T09:14:00+07:00",
    preview: "Membuat penawaran paket Growth untuk calon klien Kopi Senja.",
  },
  {
    id: "s2",
    userId: "u_cs",
    userName: "Rizky Agus",
    userRole: "cs",
    track: "regulasi",
    title: "Tanya kebijakan refund",
    messageCount: 5,
    startedAt: "2026-05-24T11:02:00+07:00",
    preview: "Klien minta pembatalan di tengah proyek — cek aturan refund §4.2.",
  },
  {
    id: "s3",
    userId: "u_cs",
    userName: "Rizky Agus",
    userRole: "cs",
    track: "regulasi",
    title: "SOP penanganan komplain",
    messageCount: 6,
    startedAt: "2026-05-23T15:40:00+07:00",
    preview: "Komplain klien soal keterlambatan konten, cek matriks eskalasi.",
  },
  {
    id: "s4",
    userId: "u_owner",
    userName: "Dina Pratama",
    userRole: "owner",
    track: "penawaran",
    title: "Penawaran Website — PT Maju Bersama",
    messageCount: 7,
    startedAt: "2026-05-22T10:25:00+07:00",
    preview: "Menyusun penawaran company profile untuk PT Maju Bersama.",
  },
  {
    id: "s5",
    userId: "u_cs",
    userName: "Rizky Agus",
    userRole: "cs",
    track: "penawaran",
    title: "Penawaran Branding — Studio Akar",
    messageCount: 9,
    startedAt: "2026-05-21T13:10:00+07:00",
    preview: "Paket branding & identitas visual untuk Studio Akar.",
  },
  {
    id: "s6",
    userId: "u_cs",
    userName: "Rizky Agus",
    userRole: "cs",
    track: "regulasi",
    title: "Aturan diskon & kewenangan",
    messageCount: 4,
    startedAt: "2026-05-20T16:30:00+07:00",
    preview: "Klien minta diskon 12% — cek kewenangan persetujuan.",
  },
];

export const SEED_OFFERS: Offer[] = [
  {
    id: "o_seed_1",
    number: "PNW/2026/0044",
    clientName: "Kopi Senja",
    packageName: "Social Media Management — Growth",
    lines: [
      { name: "Manajemen 3 platform (IG, TikTok, FB)", qty: 1, unitPrice: 7500000 },
      { name: "Konten + short video (20 konten/bln)", qty: 1, unitPrice: 6000000 },
      { name: "Pengelolaan iklan (manajemen)", qty: 1, unitPrice: 2500000 },
      { name: "Laporan + sesi strategi bulanan", qty: 1, unitPrice: 1500000 },
    ],
    taxRate: 0.11,
    notes: ["Minimum kontrak 6 bulan.", "Ad spend ditanggung klien."],
    validUntil: "2026-06-07T00:00:00+07:00",
    createdAt: "2026-05-24T09:20:00+07:00",
    createdBy: "u_cs",
  },
  {
    id: "o_seed_2",
    number: "PNW/2026/0043",
    clientName: "PT Maju Bersama",
    packageName: "Pembuatan Website Company Profile",
    lines: [
      { name: "Desain UI/UX (hingga 6 halaman)", qty: 1, unitPrice: 6500000 },
      { name: "Pengembangan website responsif", qty: 1, unitPrice: 9500000 },
      { name: "Domain + hosting (tahun pertama)", qty: 1, unitPrice: 1500000 },
      { name: "Pelatihan pengelolaan konten", qty: 1, unitPrice: 1000000 },
    ],
    taxRate: 0.11,
    notes: ["Garansi bugfix 30 hari."],
    validUntil: "2026-06-05T00:00:00+07:00",
    createdAt: "2026-05-22T10:40:00+07:00",
    createdBy: "u_owner",
  },
  {
    id: "o_seed_3",
    number: "PNW/2026/0041",
    clientName: "Studio Akar",
    packageName: "Paket Branding & Identitas Visual",
    lines: [
      { name: "Logo + sistem identitas visual", qty: 1, unitPrice: 8000000 },
      { name: "Brand guideline (PDF)", qty: 1, unitPrice: 3500000 },
      { name: "Template konten media sosial", qty: 1, unitPrice: 2500000 },
    ],
    taxRate: 0.11,
    notes: ["Termasuk 3x revisi mayor."],
    validUntil: "2026-06-03T00:00:00+07:00",
    createdAt: "2026-05-21T13:25:00+07:00",
    createdBy: "u_cs",
  },
];
