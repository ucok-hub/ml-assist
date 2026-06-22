import {
  MessageSquareText,
  FileText,
  Wallet,
  TrendingUp,
  ShieldCheck,
} from "lucide-react";
import { requireRole } from "@/lib/auth/guard";
import { SEED_SESSIONS, SEED_OFFERS } from "@/lib/data/seed";
import { computeTotals } from "@/lib/data/offers-factory";
import { PageHeader } from "@/components/app/page-header";
import { Badge } from "@/components/ui/badge";
import { formatIDR } from "@/lib/utils";

export default async function DashboardPage() {
  await requireRole("owner");

  const totalChat = SEED_SESSIONS.length;
  const totalOffers = SEED_OFFERS.length;
  const totalValue = SEED_OFFERS.reduce(
    (sum, o) => sum + computeTotals(o.lines, o.taxRate).total,
    0,
  );
  const regulasiCount = SEED_SESSIONS.filter(
    (s) => s.track === "regulasi",
  ).length;
  const penawaranCount = SEED_SESSIONS.filter(
    (s) => s.track === "penawaran",
  ).length;

  const topTopics = [
    { label: "Kebijakan refund", count: 4 },
    { label: "SOP komplain", count: 3 },
    { label: "Aturan diskon", count: 2 },
    { label: "Termin pembayaran", count: 2 },
  ];

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Dashboard"
        subtitle="Ringkasan aktivitas tim CS. Hanya dapat diakses oleh Owner."
        action={
          <Badge tone="blue">
            <ShieldCheck className="h-3.5 w-3.5" /> Owner-only
          </Badge>
        }
      />

      <div className="flex-1 overflow-y-auto p-6">
        {/* Metrik */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Metric
            icon={MessageSquareText}
            label="Total Percakapan"
            value={String(totalChat)}
            tone="blue"
          />
          <Metric
            icon={FileText}
            label="Penawaran Dibuat"
            value={String(totalOffers)}
            tone="green"
          />
          <Metric
            icon={Wallet}
            label="Nilai Penawaran (Total)"
            value={formatIDR(totalValue)}
            tone="green"
          />
          <Metric
            icon={TrendingUp}
            label="Rasio Penawaran"
            value={`${Math.round((penawaranCount / totalChat) * 100)}%`}
            tone="blue"
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Distribusi topik */}
          <div className="rounded-[var(--radius-card)] border border-border bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-blue-dark">Jenis Percakapan</h3>
            <div className="mt-4 space-y-3">
              <Bar
                label="Regulasi / SOP"
                value={regulasiCount}
                total={totalChat}
                color="var(--blue-light)"
              />
              <Bar
                label="Penawaran"
                value={penawaranCount}
                total={totalChat}
                color="var(--brand-green)"
              />
            </div>
          </div>

          {/* Top regulasi ditanyakan */}
          <div className="rounded-[var(--radius-card)] border border-border bg-white p-5 shadow-sm">
            <h3 className="font-semibold text-blue-dark">
              Regulasi Paling Sering Dicari
            </h3>
            <ul className="mt-4 space-y-2.5">
              {topTopics.map((t, i) => (
                <li
                  key={t.label}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="flex items-center gap-2 text-ink">
                    <span className="grid h-6 w-6 place-items-center rounded-md bg-surface-muted text-xs font-semibold text-ink-soft">
                      {i + 1}
                    </span>
                    {t.label}
                  </span>
                  <Badge tone="neutral">{t.count}×</Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-4 text-xs text-ink-soft">
          Catatan demo: angka di atas berbasis data contoh untuk menggambarkan
          tampilan dashboard.
        </p>
      </div>
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  tone: "green" | "blue";
}) {
  return (
    <div className="rounded-[var(--radius-card)] border border-border bg-white p-5 shadow-sm">
      <div
        className={`grid h-10 w-10 place-items-center rounded-xl ${
          tone === "green"
            ? "bg-brand-soft text-brand-strong"
            : "bg-blue-soft text-blue-mid"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <p className="mt-3 text-sm text-ink-soft">{label}</p>
      <p className="mt-0.5 text-2xl font-bold tracking-tight text-blue-dark">
        {value}
      </p>
    </div>
  );
}

function Bar({
  label,
  value,
  total,
  color,
}: {
  label: string;
  value: number;
  total: number;
  color: string;
}) {
  const pct = Math.round((value / total) * 100);
  return (
    <div>
      <div className="flex items-center justify-between text-sm">
        <span className="text-ink">{label}</span>
        <span className="font-medium text-blue-dark">
          {value} ({pct}%)
        </span>
      </div>
      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-surface-muted">
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
