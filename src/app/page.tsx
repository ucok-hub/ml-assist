import Link from "next/link";
import {
  BookOpenCheck,
  FileText,
  ShieldCheck,
  History,
  Sparkles,
  ArrowRight,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { HeroChatMock } from "@/components/site/hero-chat-mock";

const features = [
  {
    icon: BookOpenCheck,
    title: "Cari Regulasi & SOP",
    desc: "Staf tak perlu hafal semua aturan. Tanya, dan ML Assist menjawab lengkap dengan rujukan pasal/SOP-nya.",
  },
  {
    icon: FileText,
    title: "Generate Penawaran",
    desc: "Pilih layanan, ML Assist menyusun rincian + harga rapi dan menghasilkan PDF ber-branding siap kirim.",
  },
  {
    icon: ShieldCheck,
    title: "RBAC & Privasi",
    desc: "Akses berbasis peran. Data sensitif seperti riwayat percakapan hanya bisa dibuka oleh Owner.",
  },
  {
    icon: History,
    title: "Riwayat Terkontrol",
    desc: "Setiap percakapan tercatat untuk audit, namun tetap di balik pagar peran demi kepatuhan privasi.",
  },
];

const steps = [
  {
    n: "01",
    title: "Tanya atau pilih topik",
    desc: "Staf CS memilih topik regulasi atau jenis penawaran lewat antarmuka chat yang ramah.",
  },
  {
    n: "02",
    title: "ML Assist menjawab / menyusun",
    desc: "Jawaban regulasi disertai rujukan; penawaran muncul sebagai kartu terstruktur.",
  },
  {
    n: "03",
    title: "Unduh PDF & lanjutkan",
    desc: "Penawaran bisa langsung diunduh sebagai PDF ber-branding untuk dikirim ke klien.",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(900px 400px at 80% -10%, var(--blue-soft), transparent), radial-gradient(700px 380px at 5% 10%, var(--brand-green-soft), transparent)",
          }}
        />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Badge tone="green" className="mb-5">
              <Sparkles className="h-3.5 w-3.5" /> CS Copilot · Prototipe MVP
            </Badge>
            <h1 className="text-4xl font-bold leading-tight tracking-tight text-blue-dark md:text-5xl">
              Tim CS tak perlu hafal{" "}
              <span className="text-brand">semua regulasi</span>.
            </h1>
            <p className="mt-5 max-w-md text-lg text-ink-soft">
              ML Assist menjawab pertanyaan regulasi/SOP dalam hitungan detik dan
              membuat penawaran ber-PDF dalam satu klik — agar layanan Medialab
              lebih cepat, konsisten, dan patuh aturan.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/login">
                <Button size="lg">
                  Coba Demo Sekarang <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#cara-kerja">
                <Button variant="outline" size="lg">
                  Lihat Cara Kerja
                </Button>
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-soft">
              {[
                "Akun demo siap pakai",
                "RBAC nyata (Owner vs CS)",
                "PDF penawaran ber-branding",
              ].map((t) => (
                <li key={t} className="flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-brand" /> {t}
                </li>
              ))}
            </ul>
          </div>

          <HeroChatMock />
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-y border-border bg-surface-muted">
        <div className="mx-auto max-w-6xl px-5 py-5 text-center text-sm text-ink-soft">
          Dirancang untuk{" "}
          <span className="font-semibold text-blue-dark">
            Departemen Customer Service Medialab
          </span>{" "}
          — fokus pada kecepatan menjawab, konsistensi aturan, dan privasi data.
        </div>
      </section>

      {/* FITUR */}
      <section id="fitur" className="mx-auto max-w-6xl px-5 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-blue-dark">
            Satu asisten, dua pekerjaan berat CS
          </h2>
          <p className="mt-3 text-ink-soft">
            Menghafal regulasi dan menyusun penawaran manual itu lambat dan rawan
            salah. ML Assist menanganinya untuk Anda.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-soft text-brand-strong">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-semibold text-blue-dark">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CARA KERJA */}
      <section id="cara-kerja" className="bg-surface-soft/60">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-blue-dark">
              Cara kerjanya sederhana
            </h2>
            <p className="mt-3 text-ink-soft">Tiga langkah, dari pertanyaan ke hasil siap pakai.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-[var(--radius-card)] border border-border bg-white p-7 shadow-sm">
                <span className="text-sm font-bold tracking-widest text-blue-light">
                  {s.n}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-blue-dark">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RBAC */}
      <section id="rbac" className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <Badge tone="blue-soft" className="mb-4">
              <ShieldCheck className="h-3.5 w-3.5" /> Keamanan &amp; Akses
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-blue-dark">
              Privasi bukan fitur tambahan — ia dibangun dari awal
            </h2>
            <p className="mt-4 text-ink-soft">
              Akses dibatasi berdasarkan peran (Role-Based Access Control).
              Riwayat percakapan bisa memuat harga, strategi, dan data klien,
              jadi hanya Owner yang bisa membukanya.
            </p>
            <div className="mt-6 space-y-3">
              <RoleRow
                role="Owner"
                tone="blue"
                can="Semua fitur CS + riwayat seluruh staf + dashboard"
              />
              <RoleRow
                role="CS (Agent)"
                tone="green"
                can="Chat, cari regulasi, buat & unduh penawaran"
                cannot="Tidak bisa melihat riwayat staf lain"
              />
            </div>
            <p className="mt-6 text-sm text-ink-soft">
              Pembatasan ditegakkan di dua lapis: middleware rute dan pemeriksaan
              di server — tak bisa diakali dari sisi browser.
            </p>
          </div>

          <div className="rounded-[var(--radius-card)] border border-border bg-linear-to-br from-blue-soft/60 to-brand-soft/50 p-8">
            <div className="rounded-xl border border-border bg-white p-5 shadow-sm">
              <p className="text-sm font-medium text-blue-dark">
                Saat CS mencoba membuka halaman Riwayat:
              </p>
              <div className="mt-3 flex items-center gap-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                <ShieldCheck className="h-5 w-5 shrink-0" />
                Akses ditolak — halaman ini khusus Owner.
              </div>
              <p className="mt-4 text-xs text-ink-soft">
                Bukan sekadar disembunyikan di UI: server menolak permintaannya.
                Inilah bukti RBAC bekerja sungguhan di prototipe ini.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="overflow-hidden rounded-[1.5rem] bg-blue-dark px-8 py-14 text-center shadow-lg md:px-16">
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Siap melihatnya bekerja?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-blue-100/90">
            Masuk dengan akun demo Owner atau CS dan rasakan bedanya. Tidak perlu
            daftar — tinggal klik dan coba.
          </p>
          <div className="mt-7 flex justify-center">
            <Link href="/login">
              <Button size="lg" className="bg-brand hover:bg-brand-strong">
                Masuk ke Demo <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

function RoleRow({
  role,
  tone,
  can,
  cannot,
}: {
  role: string;
  tone: "blue" | "green";
  can: string;
  cannot?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-white p-4">
      <div className="flex items-center gap-2">
        <Badge tone={tone}>{role}</Badge>
      </div>
      <p className="mt-2 flex items-start gap-2 text-sm text-ink-soft">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand" /> {can}
      </p>
      {cannot && (
        <p className="mt-1 flex items-start gap-2 text-sm text-ink-soft">
          <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-red-100 text-[10px] font-bold text-red-600">
            ✕
          </span>
          {cannot}
        </p>
      )}
    </div>
  );
}
