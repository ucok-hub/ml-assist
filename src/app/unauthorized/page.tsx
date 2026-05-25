import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/brand/logo";

export default function UnauthorizedPage() {
  return (
    <main className="grid min-h-screen place-items-center bg-surface-muted px-6">
      <div className="w-full max-w-md text-center">
        <div className="mb-6 flex justify-center">
          <Logo />
        </div>
        <div className="rounded-[var(--radius-card)] border border-border bg-white p-8 shadow-sm">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-red-50 text-red-600">
            <ShieldAlert className="h-8 w-8" />
          </span>
          <h1 className="mt-5 text-xl font-bold text-blue-dark">
            Akses Ditolak
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Halaman ini hanya dapat diakses oleh <b>Owner</b>. Akun Anda tidak
            memiliki izin untuk membukanya.
          </p>
          <p className="mt-4 rounded-lg bg-blue-soft/60 px-3 py-2 text-xs text-blue-mid">
            Ini bukan sekadar disembunyikan di tampilan — server menolak
            permintaannya. Inilah RBAC yang bekerja sungguhan.
          </p>
          <Link href="/app/chat" className="mt-6 inline-block">
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4" /> Kembali ke Room Chat
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
