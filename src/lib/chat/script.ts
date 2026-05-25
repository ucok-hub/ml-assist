/**
 * Mesin percakapan SCRIPTED untuk MVP.
 *
 * AI belum nyata: alih-alih mengetik bebas, user memilih "chip" yang
 * memindahkan percakapan antar-node. Tiap node berisi balasan bot yang
 * sudah direkayasa. Arsitektur ini sengaja dibuat sebagai adapter —
 * nanti tinggal mengganti `resolveNode` dengan panggilan model nyata
 * (mis. Anthropic Claude API) tanpa membongkar UI.
 */

export interface ScriptCitation {
  ref: string;
  title: string;
}

export interface ScriptChip {
  id: string;
  label: string;
  next: string;
}

export interface ScriptNode {
  id: string;
  /** Paragraf balasan bot (tiap elemen = satu bubble berurutan). */
  bot: string[];
  citation?: ScriptCitation;
  /** Bila di-set, node ini menghasilkan kartu penawaran (kunci paket). */
  offerPackage?: string;
  /** Pilihan lanjutan. */
  chips: ScriptChip[];
}

/** Label untuk pesan "user" saat sebuah chip dipilih (echo gelembung user). */
export const CHIP_ECHO = true;

export const SCRIPT: Record<string, ScriptNode> = {
  /* ------------------------------- ROOT ------------------------------- */
  root: {
    id: "root",
    bot: [
      "Halo! Saya **ML Assist**, asisten internal tim CS Medialab. 👋",
      "Saya bisa bantu dua hal: **mencari regulasi/SOP** yang berlaku, dan **menyusun penawaran** untuk calon klien. Mau mulai dari mana?",
    ],
    chips: [
      { id: "c-reg", label: "📑 Tanya regulasi / SOP", next: "reg-menu" },
      { id: "c-off", label: "🧾 Buatkan penawaran", next: "off-menu" },
    ],
  },

  /* ============================ REGULASI ============================= */
  "reg-menu": {
    id: "reg-menu",
    bot: ["Topik regulasi apa yang sedang Anda butuhkan?"],
    chips: [
      { id: "r1", label: "Kebijakan refund / pembatalan", next: "reg-refund" },
      { id: "r2", label: "SOP penanganan komplain", next: "reg-komplain" },
      { id: "r3", label: "Aturan diskon & promo", next: "reg-diskon" },
      { id: "r4", label: "Ketentuan pembayaran (termin)", next: "reg-bayar" },
    ],
  },
  "reg-refund": {
    id: "reg-refund",
    bot: [
      "Berikut ringkasan **kebijakan refund & pembatalan** yang berlaku:",
      "• Pembatalan **sebelum pekerjaan dimulai** → refund **100%** dikurangi biaya administrasi 5%.\n• Pembatalan **saat proyek berjalan** → refund proporsional atas tahap yang belum dikerjakan.\n• **Tidak ada refund** untuk biaya pihak ketiga yang sudah dibayarkan (mis. ad spend, lisensi).",
      "Selalu arahkan klien untuk mengajukan permohonan tertulis via email resmi agar tercatat.",
    ],
    citation: { ref: "SOP-CS §4.2", title: "Kebijakan Refund & Pembatalan v2.1" },
    chips: [
      { id: "rb1", label: "Bagaimana proses pengajuannya?", next: "reg-refund-proses" },
      { id: "rb2", label: "Topik regulasi lain", next: "reg-menu" },
      { id: "rb3", label: "Kembali ke menu utama", next: "root" },
    ],
  },
  "reg-refund-proses": {
    id: "reg-refund-proses",
    bot: [
      "Alur pengajuan refund:",
      "1. Klien kirim permohonan tertulis (email) + alasan.\n2. CS verifikasi status proyek di sistem.\n3. Finance hitung nominal sesuai §4.2.\n4. Persetujuan **Owner/Manager** untuk nominal di atas Rp5.000.000.\n5. Dana dikembalikan maksimal **14 hari kerja**.",
    ],
    citation: { ref: "SOP-CS §4.3", title: "Alur Persetujuan Refund" },
    chips: [
      { id: "rp1", label: "Topik regulasi lain", next: "reg-menu" },
      { id: "rp2", label: "Buat penawaran sekarang", next: "off-menu" },
    ],
  },
  "reg-komplain": {
    id: "reg-komplain",
    bot: [
      "**SOP penanganan komplain** — prinsip 24 jam:",
      "• **Akui** komplain dalam **maks. 1 jam** pada jam kerja.\n• **Selesaikan / beri solusi** dalam **maks. 24 jam**.\n• Eskalasi ke supervisor bila menyangkut kompensasi atau reputasi.\n• Dokumentasikan setiap komplain pada catatan klien.",
    ],
    citation: { ref: "SOP-CS §2.1", title: "Standar Layanan & Penanganan Komplain" },
    chips: [
      { id: "rk1", label: "Kapan harus eskalasi?", next: "reg-eskalasi" },
      { id: "rk2", label: "Topik regulasi lain", next: "reg-menu" },
    ],
  },
  "reg-eskalasi": {
    id: "reg-eskalasi",
    bot: [
      "Eskalasi **wajib** dilakukan bila salah satu terpenuhi:",
      "• Klien meminta kompensasi finansial.\n• Komplain dipublikasikan di media sosial.\n• Menyangkut kebocoran data / privasi.\n• Tidak selesai dalam 24 jam.",
    ],
    citation: { ref: "SOP-CS §2.4", title: "Matriks Eskalasi" },
    chips: [
      { id: "re1", label: "Topik regulasi lain", next: "reg-menu" },
      { id: "re2", label: "Kembali ke menu utama", next: "root" },
    ],
  },
  "reg-diskon": {
    id: "reg-diskon",
    bot: [
      "**Aturan pemberian diskon & promo:**",
      "• CS berwenang memberi diskon **maksimal 5%** tanpa persetujuan.\n• Diskon **6–15%** butuh persetujuan **Manager**.\n• Diskon **>15%** butuh persetujuan **Owner**.\n• Promo musiman mengikuti memo internal yang berlaku.",
    ],
    citation: { ref: "SOP-Sales §3.5", title: "Kewenangan Diskon" },
    chips: [
      { id: "rd1", label: "Buat penawaran dengan diskon", next: "off-menu" },
      { id: "rd2", label: "Topik regulasi lain", next: "reg-menu" },
    ],
  },
  "reg-bayar": {
    id: "reg-bayar",
    bot: [
      "**Ketentuan pembayaran (termin) standar:**",
      "• **DP 50%** sebelum proyek dimulai.\n• **Pelunasan 50%** saat serah terima / sebelum publikasi.\n• Untuk retainer bulanan: tagihan di awal bulan, jatuh tempo **7 hari**.\n• Pajak **PPN 11%** ditambahkan pada nilai penawaran.",
    ],
    citation: { ref: "SOP-Finance §1.2", title: "Termin Pembayaran" },
    chips: [
      { id: "rby1", label: "Buat penawaran sekarang", next: "off-menu" },
      { id: "rby2", label: "Topik regulasi lain", next: "reg-menu" },
    ],
  },

  /* ============================ PENAWARAN ============================ */
  "off-menu": {
    id: "off-menu",
    bot: [
      "Siap! Pilih jenis layanan yang ingin ditawarkan, nanti saya susunkan rincian + estimasi harganya. 🧾",
    ],
    chips: [
      { id: "o1", label: "Social Media Management", next: "off-sosmed" },
      { id: "o2", label: "Branding & Identitas Visual", next: "off-branding" },
      { id: "o3", label: "Website Company Profile", next: "off-web" },
    ],
  },
  "off-sosmed": {
    id: "off-sosmed",
    bot: ["Untuk Social Media Management, pilih paketnya:"],
    chips: [
      { id: "os1", label: "Paket Starter", next: "off-sosmed-starter" },
      { id: "os2", label: "Paket Growth", next: "off-sosmed-growth" },
    ],
  },
  "off-sosmed-starter": {
    id: "off-sosmed-starter",
    bot: [
      "Baik, saya sudah menyusun penawaran **Social Media Management — Starter**. Berikut ringkasannya 👇",
    ],
    offerPackage: "sosmed-starter",
    chips: [
      { id: "ofa1", label: "Bandingkan dengan Growth", next: "off-sosmed-growth" },
      { id: "ofa2", label: "Buat penawaran lain", next: "off-menu" },
      { id: "ofa3", label: "Selesai, kembali ke menu", next: "root" },
    ],
  },
  "off-sosmed-growth": {
    id: "off-sosmed-growth",
    bot: [
      "Berikut penawaran **Social Media Management — Growth**, cocok untuk klien yang ingin akselerasi pertumbuhan 👇",
    ],
    offerPackage: "sosmed-growth",
    chips: [
      { id: "ofb1", label: "Buat penawaran lain", next: "off-menu" },
      { id: "ofb2", label: "Selesai, kembali ke menu", next: "root" },
    ],
  },
  "off-branding": {
    id: "off-branding",
    bot: ["Ini penawaran untuk **Paket Branding & Identitas Visual** 👇"],
    offerPackage: "branding",
    chips: [
      { id: "ofc1", label: "Buat penawaran lain", next: "off-menu" },
      { id: "ofc2", label: "Selesai, kembali ke menu", next: "root" },
    ],
  },
  "off-web": {
    id: "off-web",
    bot: ["Berikut penawaran **Pembuatan Website Company Profile** 👇"],
    offerPackage: "web-company",
    chips: [
      { id: "ofd1", label: "Buat penawaran lain", next: "off-menu" },
      { id: "ofd2", label: "Selesai, kembali ke menu", next: "root" },
    ],
  },
};

export function getNode(id: string): ScriptNode {
  return SCRIPT[id] ?? SCRIPT.root;
}
