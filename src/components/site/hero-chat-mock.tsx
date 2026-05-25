import { Sparkles, FileText } from "lucide-react";
import { Logo } from "@/components/brand/logo";

/** Mock chat statis untuk hero — memperlihatkan rupa produk tanpa interaksi. */
export function HeroChatMock() {
  return (
    <div className="relative">
      <div className="absolute -inset-3 -z-10 rounded-[1.6rem] bg-linear-to-br from-blue-soft to-brand-soft blur-xl opacity-70" />
      <div className="overflow-hidden rounded-[1.4rem] border border-border bg-white shadow-xl">
        {/* topbar */}
        <div className="flex items-center justify-between border-b border-border bg-surface-muted px-4 py-3">
          <Logo />
          <span className="text-xs font-medium text-ink-soft">Room Chat</span>
        </div>

        <div className="space-y-3 p-4">
          {/* user bubble */}
          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-blue-dark px-3.5 py-2 text-sm text-white">
              Buatkan penawaran Social Media — paket Growth
            </div>
          </div>

          {/* bot bubble */}
          <div className="flex items-start gap-2">
            <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-strong">
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="max-w-[85%] space-y-2">
              <div className="rounded-2xl rounded-tl-sm bg-surface-muted px-3.5 py-2 text-sm text-ink">
                Siap! Berikut ringkasan penawaran <b>SMM — Growth</b> 👇
              </div>

              {/* offer card mini */}
              <div className="rounded-xl border border-border bg-white p-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-blue-dark">
                    PNW/2026/0048
                  </span>
                  <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-medium text-brand-strong">
                    Penawaran
                  </span>
                </div>
                <div className="mt-2 space-y-1 text-xs text-ink-soft">
                  <Row label="Manajemen 3 platform" val="Rp7.500.000" />
                  <Row label="Konten + short video" val="Rp6.000.000" />
                  <Row label="Pengelolaan iklan" val="Rp2.500.000" />
                </div>
                <div className="mt-2 flex items-center justify-between border-t border-border pt-2 text-sm">
                  <span className="font-medium text-blue-dark">Total + PPN</span>
                  <span className="font-bold text-brand-strong">Rp19.425.000</span>
                </div>
                <button className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand px-3 py-2 text-xs font-medium text-white">
                  <FileText className="h-3.5 w-3.5" /> Unduh PDF
                </button>
              </div>
            </div>
          </div>

          {/* chips */}
          <div className="flex flex-wrap gap-2 pt-1">
            {["Bandingkan Starter", "Buat penawaran lain", "Selesai"].map((c) => (
              <span
                key={c}
                className="rounded-full border border-blue-light/40 bg-blue-soft px-3 py-1 text-xs font-medium text-blue-mid"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, val }: { label: string; val: string }) {
  return (
    <div className="flex items-center justify-between">
      <span>{label}</span>
      <span className="text-ink">{val}</span>
    </div>
  );
}
