import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { getSession } from "@/lib/auth/session";
import { LoginForm } from "./login-form";

export default async function LoginPage() {
  // Sudah login? langsung ke aplikasi.
  const session = await getSession();
  if (session) redirect("/app/chat");

  return (
    <main className="grid min-h-screen md:grid-cols-2">
      {/* Panel kiri — branding */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-blue-dark p-10 text-white md:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              "radial-gradient(600px 300px at 20% 10%, #15a06b, transparent), radial-gradient(500px 320px at 90% 90%, #4fa3e3, transparent)",
          }}
        />
        <Link href="/" className="relative z-10 inline-flex">
          <span className="inline-flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/10">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden>
                <path
                  d="M12 2c.5 3.5 2.5 5.5 6 6-3.5.5-5.5 2.5-6 6-.5-3.5-2.5-5.5-6-6 3.5-.5 5.5-2.5 6-6Z"
                  fill="#15a06b"
                />
                <circle cx="18.5" cy="18.5" r="2.2" fill="#4fa3e3" />
              </svg>
            </span>
            <span className="text-lg font-semibold tracking-tight">
              <span className="text-brand">ML</span> Assist
            </span>
          </span>
        </Link>

        <div className="relative z-10 max-w-sm">
          <h2 className="text-3xl font-bold leading-tight">
            Selamat datang kembali.
          </h2>
          <p className="mt-3 text-blue-100/90">
            Masuk untuk mencari regulasi, menyusun penawaran, dan — bila Anda
            Owner — meninjau seluruh riwayat tim.
          </p>
        </div>

        <p className="relative z-10 text-xs text-blue-100/70">
          Prototipe MVP · respons AI masih disimulasikan, RBAC sudah nyata.
        </p>
      </div>

      {/* Panel kanan — form */}
      <div className="flex flex-col items-center justify-center bg-white px-6 py-12">
        <div className="w-full max-w-sm">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-ink-soft hover:text-blue-dark md:hidden"
          >
            <ArrowLeft className="h-4 w-4" /> Beranda
          </Link>

          <div className="mb-6 md:hidden">
            <Logo />
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-blue-dark">
            Masuk ke ML Assist
          </h1>
          <p className="mt-1 text-sm text-ink-soft">
            Gunakan akun demo, atau kredensial Anda.
          </p>

          <div className="mt-7">
            <LoginForm />
          </div>

          <Link
            href="/"
            className="mt-8 hidden items-center gap-1.5 text-sm text-ink-soft hover:text-blue-dark md:inline-flex"
          >
            <ArrowLeft className="h-4 w-4" /> Kembali ke beranda
          </Link>
        </div>
      </div>
    </main>
  );
}
