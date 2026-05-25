import type { Offer, OfferLine } from "@/lib/types";

export function computeTotals(lines: OfferLine[], taxRate: number) {
  const subtotal = lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
  const tax = Math.round(subtotal * taxRate);
  const total = subtotal + tax;
  return { subtotal, tax, total };
}

/** Definisi paket layanan Medialab untuk cabang "penawaran". */
export const SERVICE_PACKAGES: Record<
  string,
  { packageName: string; clientName: string; lines: OfferLine[]; notes: string[] }
> = {
  "sosmed-starter": {
    packageName: "Social Media Management — Starter",
    clientName: "Calon Klien",
    lines: [
      { name: "Manajemen 2 platform (IG + TikTok)", qty: 1, unitPrice: 4500000 },
      { name: "Konten feed + story (12 konten/bln)", qty: 1, unitPrice: 3000000 },
      { name: "Laporan performa bulanan", qty: 1, unitPrice: 750000 },
    ],
    notes: [
      "Harga berlaku per bulan, minimum kontrak 3 bulan.",
      "Belum termasuk biaya iklan (ad spend) berbayar.",
    ],
  },
  "sosmed-growth": {
    packageName: "Social Media Management — Growth",
    clientName: "Calon Klien",
    lines: [
      { name: "Manajemen 3 platform (IG, TikTok, FB)", qty: 1, unitPrice: 7500000 },
      { name: "Konten + short video (20 konten/bln)", qty: 1, unitPrice: 6000000 },
      { name: "Pengelolaan iklan (manajemen)", qty: 1, unitPrice: 2500000 },
      { name: "Laporan + sesi strategi bulanan", qty: 1, unitPrice: 1500000 },
    ],
    notes: [
      "Harga berlaku per bulan, minimum kontrak 6 bulan.",
      "Ad spend ditanggung klien terpisah.",
    ],
  },
  "branding": {
    packageName: "Paket Branding & Identitas Visual",
    clientName: "Calon Klien",
    lines: [
      { name: "Logo + sistem identitas visual", qty: 1, unitPrice: 8000000 },
      { name: "Brand guideline (PDF)", qty: 1, unitPrice: 3500000 },
      { name: "Template konten media sosial", qty: 1, unitPrice: 2500000 },
    ],
    notes: [
      "Termasuk 3x revisi mayor.",
      "Durasi pengerjaan ±3 minggu kerja.",
    ],
  },
  "web-company": {
    packageName: "Pembuatan Website Company Profile",
    clientName: "Calon Klien",
    lines: [
      { name: "Desain UI/UX (hingga 6 halaman)", qty: 1, unitPrice: 6500000 },
      { name: "Pengembangan website responsif", qty: 1, unitPrice: 9500000 },
      { name: "Domain + hosting (tahun pertama)", qty: 1, unitPrice: 1500000 },
      { name: "Pelatihan pengelolaan konten", qty: 1, unitPrice: 1000000 },
    ],
    notes: [
      "Termasuk garansi bugfix 30 hari.",
      "Pemeliharaan tahun berikutnya dihitung terpisah.",
    ],
  },
};

let offerCounter = 47;

/** Bangun objek Offer dari kunci paket. */
export function buildOffer(packageKey: string, createdBy: string): Offer {
  const tpl = SERVICE_PACKAGES[packageKey] ?? SERVICE_PACKAGES["sosmed-starter"];
  offerCounter += 1;
  const now = new Date();
  const valid = new Date(now);
  valid.setDate(valid.getDate() + 14);

  return {
    id: `o_${Date.now()}`,
    number: `PNW/2026/${String(offerCounter).padStart(4, "0")}`,
    clientName: tpl.clientName,
    packageName: tpl.packageName,
    lines: tpl.lines,
    taxRate: 0.11,
    notes: tpl.notes,
    validUntil: valid.toISOString(),
    createdAt: now.toISOString(),
    createdBy,
  };
}
