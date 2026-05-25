import { ShieldCheck, Mail, User as UserIcon } from "lucide-react";
import { requireUser } from "@/lib/auth/guard";
import { PageHeader } from "@/components/app/page-header";
import { Badge } from "@/components/ui/badge";

export default async function SettingsPage() {
  const user = await requireUser();
  const isOwner = user.role === "owner";

  return (
    <div className="flex h-full flex-col">
      <PageHeader title="Pengaturan" subtitle="Profil dan hak akses Anda." />
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mx-auto max-w-2xl space-y-6">
          {/* Profil */}
          <div className="rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center rounded-2xl bg-blue-dark text-lg font-bold text-white">
                {user.avatarInitials}
              </span>
              <div>
                <p className="text-lg font-semibold text-blue-dark">
                  {user.name}
                </p>
                <Badge tone={isOwner ? "blue" : "green"} className="mt-1">
                  {isOwner ? "Owner" : "Customer Service"}
                </Badge>
              </div>
            </div>

            <dl className="mt-6 space-y-3 text-sm">
              <Field icon={UserIcon} label="Nama" value={user.name} />
              <Field icon={Mail} label="Email" value={user.email} />
            </dl>
          </div>

          {/* Hak akses */}
          <div className="rounded-[var(--radius-card)] border border-border bg-white p-6 shadow-sm">
            <h3 className="flex items-center gap-2 font-semibold text-blue-dark">
              <ShieldCheck className="h-4 w-4 text-brand-strong" /> Hak Akses Anda
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <Access ok label="Room Chat — tanya regulasi & buat penawaran" />
              <Access ok label="Penawaran — lihat & unduh PDF" />
              <Access ok={isOwner} label="Riwayat percakapan seluruh tim" owner />
              <Access ok={isOwner} label="Dashboard aktivitas" owner />
            </ul>
            {!isOwner && (
              <p className="mt-4 rounded-lg bg-surface-muted px-3 py-2 text-xs text-ink-soft">
                Sebagai CS, akses ke riwayat & dashboard dibatasi demi privasi
                data. Hubungi Owner bila perlu.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 text-ink-soft" />
      <span className="w-20 text-ink-soft">{label}</span>
      <span className="font-medium text-blue-dark">{value}</span>
    </div>
  );
}

function Access({
  ok,
  label,
  owner,
}: {
  ok: boolean;
  label: string;
  owner?: boolean;
}) {
  return (
    <li className="flex items-center gap-2">
      <span
        className={`grid h-5 w-5 place-items-center rounded-full text-[11px] font-bold ${
          ok ? "bg-brand-soft text-brand-strong" : "bg-red-100 text-red-600"
        }`}
      >
        {ok ? "✓" : "✕"}
      </span>
      <span className={ok ? "text-ink" : "text-ink-soft"}>{label}</span>
      {owner && <Badge tone="blue-soft">Owner</Badge>}
    </li>
  );
}
