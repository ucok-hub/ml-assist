import { Logo } from "@/components/brand/logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <Logo />
          <p className="max-w-sm text-sm text-ink-soft">
            CS Copilot untuk tim Customer Service Medialab. Cari regulasi dalam
            detik, buat penawaran dalam satu klik.
          </p>
        </div>
        <div className="text-sm text-ink-soft">
          <p>© 2026 ML Assist · Prototipe internal (MVP)</p>
          <p className="mt-1">Dibuat untuk Medialab — demo, bukan produk final.</p>
        </div>
      </div>
    </footer>
  );
}
