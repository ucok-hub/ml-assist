"use client";

import { useState } from "react";
import { FileDown, Loader2 } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import type { Offer } from "@/lib/types";

/**
 * Generate PDF di sisi klien lalu picu unduhan.
 * @react-pdf/renderer di-import dinamis agar tak membebani bundle awal.
 */
export function DownloadPdfButton({
  offer,
  label = "Unduh PDF",
  ...props
}: { offer: Offer; label?: string } & Omit<ButtonProps, "onClick">) {
  const [loading, setLoading] = useState(false);

  async function handleDownload() {
    setLoading(true);
    try {
      const { pdf } = await import("@react-pdf/renderer");
      const { OfferPDF } = await import("./offer-pdf");
      const blob = await pdf(<OfferPDF offer={offer} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `Penawaran-${offer.number.replace(/\//g, "-")}.pdf`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Button onClick={handleDownload} disabled={loading} {...props}>
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <FileDown className="h-4 w-4" />
      )}
      {loading ? "Menyiapkan…" : label}
    </Button>
  );
}
