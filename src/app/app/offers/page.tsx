import { FileText } from "lucide-react";
import { requireUser } from "@/lib/auth/guard";
import { SEED_OFFERS } from "@/lib/data/seed";
import { PageHeader } from "@/components/app/page-header";
import { OfferCard } from "@/components/offer/offer-card";

export default async function OffersPage() {
  await requireUser();
  const offers = [...SEED_OFFERS].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  return (
    <div className="flex h-full flex-col">
      <PageHeader
        title="Penawaran"
        subtitle="Penawaran yang pernah disusun melalui ML Assist. Unduh ulang sebagai PDF kapan saja."
      />
      <div className="flex-1 overflow-y-auto p-6">
        {offers.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
            {offers.map((o) => (
              <OfferCard key={o.id} offer={o} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="grid place-items-center py-20 text-center">
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-soft text-brand-strong">
        <FileText className="h-7 w-7" />
      </span>
      <p className="mt-4 font-medium text-blue-dark">Belum ada penawaran</p>
      <p className="mt-1 text-sm text-ink-soft">
        Buat penawaran pertama lewat Room Chat.
      </p>
    </div>
  );
}
