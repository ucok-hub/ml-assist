import { CalendarClock, Receipt } from "lucide-react";
import type { Offer } from "@/lib/types";
import { computeTotals } from "@/lib/data/offers-factory";
import { formatIDR, formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { DownloadPdfButton } from "./download-pdf-button";

/** Kartu penawaran terstruktur — dipakai di room chat & halaman Penawaran. */
export function OfferCard({
  offer,
  compact = false,
}: {
  offer: Offer;
  compact?: boolean;
}) {
  const { subtotal, tax, total } = computeTotals(offer.lines, offer.taxRate);

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] border border-border bg-white shadow-sm">
      {/* header */}
      <div className="flex items-start justify-between gap-3 bg-surface-muted px-4 py-3">
        <div>
          <div className="flex items-center gap-2">
            <Receipt className="h-4 w-4 text-brand-strong" />
            <span className="text-sm font-semibold text-blue-dark">
              {offer.number}
            </span>
          </div>
          <p className="mt-0.5 text-xs text-ink-soft">{offer.packageName}</p>
        </div>
        <Badge tone="green">Penawaran</Badge>
      </div>

      <div className="p-4">
        <p className="text-xs uppercase tracking-wide text-ink-soft">Kepada</p>
        <p className="font-semibold text-blue-dark">{offer.clientName}</p>

        {/* line items */}
        <div className="mt-3 divide-y divide-border rounded-lg border border-border">
          {offer.lines.map((l, i) => (
            <div
              key={i}
              className="flex items-center justify-between gap-3 px-3 py-2 text-sm"
            >
              <span className="text-ink">{l.name}</span>
              <span className="shrink-0 font-medium text-blue-dark">
                {formatIDR(l.qty * l.unitPrice)}
              </span>
            </div>
          ))}
        </div>

        {/* totals */}
        <div className="mt-3 space-y-1 text-sm">
          <Row label="Subtotal" value={formatIDR(subtotal)} muted />
          <Row
            label={`PPN ${Math.round(offer.taxRate * 100)}%`}
            value={formatIDR(tax)}
            muted
          />
          <div className="mt-1 flex items-center justify-between rounded-lg bg-brand-soft px-3 py-2">
            <span className="font-semibold text-blue-dark">Total</span>
            <span className="text-base font-bold text-brand-strong">
              {formatIDR(total)}
            </span>
          </div>
        </div>

        {!compact && offer.notes.length > 0 && (
          <ul className="mt-3 space-y-1 text-xs text-ink-soft">
            {offer.notes.map((n, i) => (
              <li key={i}>• {n}</li>
            ))}
          </ul>
        )}

        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="flex items-center gap-1.5 text-xs text-ink-soft">
            <CalendarClock className="h-3.5 w-3.5" />
            Berlaku s/d {formatDate(offer.validUntil)}
          </span>
          <DownloadPdfButton offer={offer} size="sm" />
        </div>
      </div>
    </div>
  );
}

function Row({
  label,
  value,
  muted,
}: {
  label: string;
  value: string;
  muted?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className={muted ? "text-ink-soft" : "text-ink"}>{label}</span>
      <span className="font-medium text-blue-dark">{value}</span>
    </div>
  );
}
