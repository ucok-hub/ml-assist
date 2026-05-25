# Outline / Blueprint MVP — Asisten CS Medialab

> Dokumen ini adalah cetak biru produk. Tujuannya: meyakinkan pihak Medialab bahwa
> konsep ini **viable untuk dilanjutkan & diadopsi**. AI masih *scripted* (fake),
> tapi RBAC, alur, dan PDF penawaran **benar-benar berfungsi**.

---

## 1. Nama Produk & Repository

**Nama Produk: `Lumina`**
Sub-judul: *"CS Copilot untuk Medialab"*

Alasan: pendek, mudah diingat, berkonotasi "menerangi / memberi kejelasan" — pas dengan
nilai inti: staff tak perlu lagi meraba-raba regulasi. Netral lintas-bahasa, aman untuk branding.

**Nama Repository: `lumina-cs-copilot`**
(alternatif: `medialab-lumina`, `lumina-mvp`)

Tagline demo:
> *"Tanya regulasi dalam hitungan detik. Buat penawaran dalam satu klik."*

---

## 2. Inti Masalah → Solusi (narasi untuk Medialab)

| Masalah Nyata CS | Yang Lumina Tawarkan |
|---|---|
| Regulasi/SOP terlalu banyak, mustahil dihafal | Tanya natural → jawaban + sumber pasal/SOP |
| Bikin penawaran manual, lama & rawan salah | Generate kartu penawaran + PDF ber-branding |
| Riwayat chat sensitif (harga, data klien) | RBAC: hanya Owner lihat history, CS tidak |

Dua use-case setara (sesuai keputusan): **Regulasi/SOP** dan **Generate Penawaran**.

---

## 3. Peran (RBAC) — REAL

| Role | Bisa | Tidak Bisa |
|---|---|---|
| **Owner** | Semua fitur CS + **History semua user** + Dashboard | — |
| **CS (Agent)** | Chat bot, cari regulasi, generate penawaran + PDF | **Lihat history orang lain / halaman owner** |

- RBAC ditegakkan di **2 lapis**: middleware route + pengecekan di server (route handler/server action).
- Akun demo disiapkan: `owner@medialab.demo` dan `cs@medialab.demo` (password tertera di landing/README).
- Privacy concern terjawab: history adalah data sensitif → dipagari role.

---

## 4. Peta Halaman (Sitemap)

```
/                     Landing page (publik) — profesional, jual nilai produk
/login                Login (email + password). Tombol "Isi akun demo".
/app                  Shell aplikasi (butuh login)
  /app/chat           Room chat utama (bot scripted): regulasi + penawaran
  /app/chat/[id]      Sesi chat tertentu
  /app/offers         Daftar penawaran yang pernah dibuat (+ buka PDF)
  /app/history        [OWNER ONLY] Riwayat chat semua user — RBAC di sini bermain
  /app/dashboard      [OWNER ONLY] Ringkasan metrik (jumlah chat, penawaran, dll.)
  /app/settings       Profil & info role
/unauthorized         Halaman 403 ramah saat CS coba akses area owner
```

---

## 5. Detail Per Halaman

### 5.1 Landing `/` (publik)
Best-practice UI/UX — struktur konversi standar:
- **Hero**: headline + sub + 2 CTA ("Coba Demo", "Lihat Cara Kerja"). Visual mock chat.
- **Trust strip**: "Dibuat untuk tim CS Medialab".
- **Fitur** (3–4 kartu): Cari Regulasi, Generate Penawaran, RBAC & Privacy, Riwayat Terkontrol.
- **Cara Kerja** (3 langkah): Tanya → Bot jawab/buat penawaran → Unduh PDF.
- **Section RBAC**: jelaskan Owner vs CS (mengatasi privacy concern secara eksplisit).
- **CTA penutup** + **Footer**.
- Catatan jujur: badge kecil "MVP — respons AI masih simulasi" (transparansi, justru menambah kredibilitas).

### 5.2 Login `/login`
- Form email+password. Tombol **"Isi sebagai Owner"** / **"Isi sebagai CS"** (auto-fill demo).
- Validasi + error ramah. Redirect ke `/app/chat`.

### 5.3 Room Chat `/app/chat` — JANTUNG DEMO
- AI **fake/scripted**. User TIDAK mengetik bebas → memilih **balon/chip topik** yang relevan.
- Alur bercabang (decision tree) berbasis chip:
  - **Cabang Regulasi**: pilih topik → bot balas ringkas + kutipan pasal/SOP + chip lanjutan.
  - **Cabang Penawaran**: pilih jenis layanan → pilih paket → bot susun **kartu penawaran**
    (item, qty, harga, subtotal, pajak, total, syarat) → tombol **Download PDF** + **Simpan**.
- Efek "mengetik" (typing indicator) agar terasa hidup.
- Setiap sesi tersimpan (untuk history & offers). Karena chat fake → isi history fake,
  **tapi mekanisme simpan + RBAC-nya real**.

### 5.4 Offers `/app/offers`
- Grid kartu penawaran tersimpan: klien, total, tanggal, status. Tombol buka PDF.

### 5.5 History `/app/history` — [OWNER ONLY]
- Tabel semua sesi chat lintas user (siapa, kapan, topik, jumlah pesan).
- CS yang mencoba membuka → ditolak (redirect `/unauthorized`). Inilah bukti RBAC.

### 5.6 Dashboard `/app/dashboard` — [OWNER ONLY]
- Kartu metrik sederhana: total chat, total penawaran, nilai penawaran, top topik regulasi.

---

## 6. Tech Stack (golden standard sekarang)

| Lapis | Pilihan | Alasan singkat |
|---|---|---|
| Framework | **Next.js 15 (App Router) + React 19 + TypeScript** | Standar industri, fullstack, server actions |
| Styling | **Tailwind CSS v4** | Cepat, konsisten, mudah tema |
| Komponen | **shadcn/ui** (Radix + Tailwind) | Aksesibel, rapi, terlihat profesional instan |
| Ikon | **lucide-react** | Ringan, konsisten |
| Auth & RBAC | **Auth.js (NextAuth v5)** Credentials + JWT berisi `role` | RBAC real tanpa backend terpisah |
| Data (MVP) | **Seed in-repo (JSON/TS) + cookie/session** | Tanpa DB → demo cepat. Disiapkan agar mudah pindah ke DB. |
| PDF Penawaran | **@react-pdf/renderer** | PDF ber-branding tergenerate di sisi klien/server |
| Animasi | **Framer Motion** (secukupnya) | Typing indicator, transisi halus |
| Validasi | **Zod** | Aman untuk form & data penawaran |
| Quality | ESLint + Prettier + TypeScript strict | Kerapian kode |

> Catatan AI: untuk MVP **tidak** memanggil AI sungguhan (hemat & cepat). Arsitektur chat
> dibuat *adapter-based* sehingga nanti tinggal colok provider (mis. Anthropic Claude API)
> atau model sendiri **tanpa membongkar UI**.

---

## 7. Hosting — opsi & rekomendasi

Kamu sebut **Vercel** (memang paling mudah untuk Next.js). Opsi lain yang bisa "1-up":

| Opsi | Kelebihan | Catatan |
|---|---|---|
| **Vercel** | Paling mulus untuk Next.js, deploy 1 klik, preview per-PR | Vendor lock ringan; cukup untuk MVP |
| **Cloudflare Pages + Workers** | Edge global, harga sangat murah/gratis besar, cepat di Indonesia/Asia | "1-up": latensi rendah regional + biaya |
| **Docker + VPS (mis. Coolify)** | Kontrol penuh, gampang tambah DB/AI lokal | Lebih banyak ops |

**Rekomendasi MVP**: mulai **Vercel** (cepat meyakinkan), arsitektur disiapkan portable
agar bisa pindah **Cloudflare** saat skala/biaya jadi pertimbangan. Sampaikan ini ke Medialab
sebagai "fleksibel, tidak terkunci".

---

## 8. Tema Visual

- Background **putih bersih** (`#FFFFFF` / abu sangat muda untuk panel).
- **Hijau** sebagai warna utama/brand (CTA, aksen aktif).
- **Biru tua** untuk teks/heading & elemen serius (kepercayaan).
- **Biru muda** untuk highlight, badge, latar lembut.
- Tipografi: Inter (atau Geist). Sudut membulat, bayangan lembut, banyak ruang kosong.

Token warna (disetel di Tailwind v4):
```
--brand-green:      hijau utama (CTA)
--brand-blue-dark:  biru tua (teks/heading)
--brand-blue-light: biru muda (aksen/badge)
--surface:          putih
```

---

## 9. Lingkup MVP (jelas: yang ADA vs TIDAK)

**ADA (real & berfungsi):**
- Landing profesional, Login, RBAC 2 role (real), proteksi route Owner-only.
- Room chat scripted (chip-based) untuk regulasi & penawaran.
- Kartu penawaran + **Download PDF** ber-branding.
- Halaman Offers, History (owner), Dashboard (owner).
- Akun demo siap (owner & cs).

**TIDAK (sengaja, demi fokus MVP):**
- AI sungguhan / training model (disimulasikan; arsitektur siap colok nanti).
- Database eksternal (pakai seed; siap migrasi).
- Pendaftaran publik, pembayaran, integrasi pihak ketiga.

---

## 10. Rencana Build (urutan eksekusi)

1. Scaffold Next.js 15 + TS + Tailwind v4 + shadcn/ui.
2. Tema warna + komponen dasar (Button, Card, Badge, Input).
3. Landing page.
4. Auth.js Credentials + 2 akun demo + JWT role + middleware RBAC.
5. Shell `/app` + navigasi sadar-role.
6. Room chat scripted (mesin percakapan berbasis pohon + chip).
7. Generator penawaran → kartu → PDF (@react-pdf/renderer).
8. Offers, History (owner), Dashboard (owner), Unauthorized.
9. Seed data history/offers (fake) untuk demo terisi.
10. Poles UI/UX, README + kredensial demo, siap deploy Vercel.

---

## 11. Kriteria "Meyakinkan Medialab" (definition of done demo)

- [ ] Dalam 30 detik, orang paham produk ini buat apa (landing).
- [ ] Login sebagai CS → bisa tanya regulasi & buat penawaran + unduh PDF.
- [ ] CS mencoba buka History → ditolak (RBAC terbukti).
- [ ] Login sebagai Owner → lihat semua history + dashboard.
- [ ] Tampilan rapi, profesional, sesuai tema warna.
- [ ] Narasi jelas: "AI masih simulasi, tinggal dicolok model — sisanya sudah jalan."
