# ML Assist — CS Copilot untuk Medialab

> **Tanya regulasi dalam hitungan detik. Buat penawaran dalam satu klik.**

Prototipe (MVP) asisten internal untuk **Departemen Customer Service Medialab**.
Staf CS tak perlu menghafal seluruh regulasi/SOP — cukup bertanya. ML Assist juga
menyusun **penawaran (quotation)** lengkap dan menghasilkan **PDF ber-branding**.

> ⚠️ **Status: MVP / mockup.** Respons "AI" masih **disimulasikan** (scripted), bukan
> model nyata. Namun **RBAC, alur, dan PDF penawaran benar-benar berfungsi**.
> Arsitektur chat dibuat sebagai *adapter* — model nyata (mis. Anthropic Claude API)
> tinggal "dicolok" nanti tanpa membongkar UI.

---

## 🔑 Akun Demo

Klik tombol **"Isi sebagai Owner / CS"** di halaman login, atau ketik manual:

| Peran | Email | Kata sandi |
|---|---|---|
| **Owner** | `owner@medialab.demo` | `owner123` |
| **CS (Agent)** | `cs@medialab.demo` | `cs123` |

---

## ✨ Yang bisa Anda coba (skenario demo)

1. **Buka landing** (`/`) — narasi nilai produk, profesional.
2. **Login sebagai CS** → masuk **Room Chat**:
   - Pilih *"Tanya regulasi / SOP"* → jawaban + **rujukan pasal/SOP**.
   - Pilih *"Buatkan penawaran"* → pilih layanan → **kartu penawaran** muncul →
     klik **Unduh PDF** (PDF ber-branding tergenerate di browser).
3. **Sebagai CS, coba buka Riwayat / Dashboard** → **ditolak** (RBAC nyata).
4. **Logout, login sebagai Owner** → kini **Riwayat** & **Dashboard** terbuka.

---

## 🛡️ RBAC itu nyata (bukan sekadar disembunyikan di UI)

Akses ditegakkan di **dua lapis**:

1. **Proxy/middleware** (`src/proxy.ts`) — verifikasi JWT sesi di edge, blokir
   `/app/*` untuk anonim, dan `/app/history` + `/app/dashboard` khusus Owner.
2. **Server guard** (`src/lib/auth/guard.ts`) — `requireRole("owner")` dicek lagi
   di server tiap halaman owner-only, jadi tak bisa diakali dari browser.

Terbukti lewat uji: CS yang membuka `/app/history` di-redirect ke `/unauthorized`
(HTTP 307), Owner mendapat 200.

---

## 🧱 Tech Stack

| Lapis | Pilihan |
|---|---|
| Framework | **Next.js 16** (App Router) + **React 19** + **TypeScript** |
| Styling | **Tailwind CSS v4** (token tema: putih · hijau · biru tua · biru muda) |
| UI | Komponen bergaya **shadcn/ui** + **lucide-react** + **Framer Motion** |
| Auth/RBAC | **jose** (JWT cookie httpOnly) + **bcryptjs** + **Zod** |
| PDF | **@react-pdf/renderer** (generate di sisi klien) |

Tanpa database: data (users, regulasi, penawaran, riwayat) berupa *seed in-repo*
di `src/lib/data/` agar demo cepat dijalankan. Siap dimigrasikan ke DB nyata.

---

## 🚀 Menjalankan secara lokal

```bash
npm install
npm run dev      # http://localhost:3000
# atau build produksi:
npm run build && npm run start
```

(Opsional) set secret sesi untuk produksi:

```bash
# .env.local
AUTH_SECRET="ganti-dengan-string-acak-panjang"
```

---

## ☁️ Hosting

- **Vercel** — paling mulus untuk Next.js, deploy 1 klik, preview per-commit.
  Cukup `import` repo ini, set `AUTH_SECRET`, selesai.
- **Cloudflare Pages/Workers** — alternatif edge: latensi rendah di Asia &
  biaya sangat hemat. Arsitektur dibuat portabel agar tidak terkunci satu vendor.

Rekomendasi: mulai **Vercel** untuk demo cepat; siap pindah **Cloudflare** saat skala.

---

## 📁 Struktur singkat

```
src/
  app/
    page.tsx              Landing
    login/                Login + autofill demo
    unauthorized/         Halaman 403 (bukti RBAC)
    app/                  Area terproteksi (butuh login)
      chat/               Room chat scripted (jantung demo)
      offers/             Daftar penawaran + unduh PDF
      history/            [Owner] riwayat seluruh tim
      dashboard/          [Owner] metrik
      settings/           Profil & hak akses
  components/             UI, brand, site, app, offer
  lib/
    auth/                 session (jose), guard (RBAC), actions (login)
    chat/script.ts        Pohon percakapan scripted
    data/                 Seed: users, offers, history, paket layanan
  proxy.ts                RBAC lapis pertama (Next 16 proxy/middleware)
```

---

## 🔭 Roadmap menuju produk nyata

- [ ] Ganti `lib/chat/script.ts` → adapter ke **Claude API** (RAG atas dokumen
      regulasi Medialab) tanpa mengubah UI chat.
- [ ] Pindah seed → database (Postgres/Neon) + simpan riwayat & penawaran nyata.
- [ ] Builder penawaran yang bisa diedit sebelum ekspor.
- [ ] Audit log & ekspor untuk kepatuhan.

---

Dibuat sebagai bahan evaluasi untuk Medialab. Lihat **`OUTLINE.md`** untuk cetak
biru/konsep lengkap.
