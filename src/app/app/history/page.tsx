import { ShieldCheck, MessageSquareText, FileText } from "lucide-react";
import { requireRole } from "@/lib/auth/guard";
import { SEED_SESSIONS } from "@/lib/data/seed";
import { findUserById } from "@/lib/data/users";
import { PageHeader } from "@/components/app/page-header";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/utils";

export default async function HistoryPage() {
  // Lapis RBAC kedua (server). Middleware sudah memblok, ini sabuk pengaman.
  await requireRole("owner");

  const sessions = [...SEED_SESSIONS].sort(
    (a, b) => +new Date(b.startedAt) - +new Date(a.startedAt),
  );

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Riwayat Percakapan"
        subtitle="Seluruh sesi tim CS. Hanya dapat diakses oleh Owner."
        action={
          <Badge tone="blue">
            <ShieldCheck className="h-3.5 w-3.5" /> Owner-only
          </Badge>
        }
      />

      <div className="flex-1 overflow-y-auto p-6">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-white shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-surface-muted text-left text-xs uppercase tracking-wide text-ink-soft">
                <th className="px-4 py-3 font-semibold">Staf</th>
                <th className="px-4 py-3 font-semibold">Topik</th>
                <th className="px-4 py-3 font-semibold">Jenis</th>
                <th className="px-4 py-3 text-center font-semibold">Pesan</th>
                <th className="px-4 py-3 font-semibold">Waktu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sessions.map((s) => {
                const u = findUserById(s.userId);
                return (
                  <tr key={s.id} className="hover:bg-surface-muted/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-blue-dark text-[11px] font-semibold text-white">
                          {u?.avatarInitials ?? "??"}
                        </span>
                        <div>
                          <p className="font-medium text-blue-dark">
                            {s.userName}
                          </p>
                          <p className="text-xs text-ink-soft">
                            {s.userRole === "owner" ? "Owner" : "CS"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-ink">{s.title}</p>
                      <p className="mt-0.5 max-w-md truncate text-xs text-ink-soft">
                        {s.preview}
                      </p>
                    </td>
                    <td className="px-4 py-3">
                      {s.track === "penawaran" ? (
                        <Badge tone="green">
                          <FileText className="h-3 w-3" /> Penawaran
                        </Badge>
                      ) : (
                        <Badge tone="blue-soft">
                          <MessageSquareText className="h-3 w-3" /> Regulasi
                        </Badge>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center text-ink-soft">
                      {s.messageCount}
                    </td>
                    <td className="px-4 py-3 text-ink-soft">
                      {formatDateTime(s.startedAt)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-4 text-xs text-ink-soft">
          Catatan demo: isi riwayat ini contoh. Yang nyata adalah kontrol
          aksesnya — staf CS tidak akan pernah sampai ke halaman ini.
        </p>
      </div>
    </div>
  );
}
