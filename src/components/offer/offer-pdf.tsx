"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import type { Offer } from "@/lib/types";
import { computeTotals } from "@/lib/data/offers-factory";

const C = {
  blueDark: "#0f2c4d",
  green: "#15a06b",
  blueLight: "#4fa3e3",
  ink: "#0f2c4d",
  inkSoft: "#4b5a6b",
  border: "#e2e8f0",
  soft: "#f4f8f6",
};

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, color: C.ink, fontFamily: "Helvetica" },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    borderBottomWidth: 2,
    borderBottomColor: C.green,
    paddingBottom: 14,
  },
  brand: { fontSize: 20, fontWeight: 700, color: C.blueDark },
  brandSub: { fontSize: 9, color: C.inkSoft, marginTop: 2 },
  docTitle: { fontSize: 16, fontWeight: 700, color: C.green, textAlign: "right" },
  docMeta: { fontSize: 9, color: C.inkSoft, textAlign: "right", marginTop: 2 },

  section: { marginTop: 18 },
  label: { fontSize: 8, color: C.inkSoft, textTransform: "uppercase", letterSpacing: 1 },
  clientName: { fontSize: 13, fontWeight: 700, color: C.blueDark, marginTop: 2 },
  pkg: { fontSize: 10, color: C.inkSoft, marginTop: 2 },

  tHead: {
    flexDirection: "row",
    backgroundColor: C.blueDark,
    color: "#fff",
    paddingVertical: 7,
    paddingHorizontal: 8,
    marginTop: 18,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
  tRow: {
    flexDirection: "row",
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  cItem: { flex: 5 },
  cQty: { flex: 1, textAlign: "center" },
  cPrice: { flex: 2, textAlign: "right" },
  cTotal: { flex: 2, textAlign: "right" },
  thText: { color: "#fff", fontSize: 9, fontWeight: 700 },

  totals: { marginTop: 14, alignItems: "flex-end" },
  totalLine: { flexDirection: "row", width: 220, justifyContent: "space-between", paddingVertical: 2 },
  grandBox: {
    flexDirection: "row",
    width: 220,
    justifyContent: "space-between",
    backgroundColor: C.soft,
    padding: 8,
    marginTop: 4,
    borderRadius: 4,
  },
  grandText: { fontSize: 12, fontWeight: 700, color: C.green },

  notesTitle: { fontSize: 9, fontWeight: 700, color: C.blueDark, marginBottom: 4 },
  noteItem: { fontSize: 9, color: C.inkSoft, marginBottom: 2 },

  footer: {
    position: "absolute",
    bottom: 30,
    left: 40,
    right: 40,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  footerText: { fontSize: 8, color: C.inkSoft },
});

function rupiah(n: number) {
  return "Rp" + n.toLocaleString("id-ID");
}

function tgl(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function OfferPDF({ offer }: { offer: Offer }) {
  const { subtotal, tax, total } = computeTotals(offer.lines, offer.taxRate);

  return (
    <Document
      title={`Penawaran ${offer.number}`}
      author="ML Assist — Medialab"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.brand}>Medialab</Text>
            <Text style={styles.brandSub}>Creative & Digital Agency</Text>
            <Text style={styles.brandSub}>halo@medialab.id · medialab.id</Text>
          </View>
          <View>
            <Text style={styles.docTitle}>PENAWARAN</Text>
            <Text style={styles.docMeta}>No. {offer.number}</Text>
            <Text style={styles.docMeta}>Tanggal: {tgl(offer.createdAt)}</Text>
            <Text style={styles.docMeta}>Berlaku s/d: {tgl(offer.validUntil)}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.label}>Kepada</Text>
          <Text style={styles.clientName}>{offer.clientName}</Text>
          <Text style={styles.pkg}>{offer.packageName}</Text>
        </View>

        {/* Tabel item */}
        <View style={styles.tHead}>
          <Text style={[styles.cItem, styles.thText]}>Deskripsi</Text>
          <Text style={[styles.cQty, styles.thText]}>Qty</Text>
          <Text style={[styles.cPrice, styles.thText]}>Harga</Text>
          <Text style={[styles.cTotal, styles.thText]}>Jumlah</Text>
        </View>
        {offer.lines.map((l, i) => (
          <View style={styles.tRow} key={i}>
            <Text style={styles.cItem}>{l.name}</Text>
            <Text style={styles.cQty}>{l.qty}</Text>
            <Text style={styles.cPrice}>{rupiah(l.unitPrice)}</Text>
            <Text style={styles.cTotal}>{rupiah(l.qty * l.unitPrice)}</Text>
          </View>
        ))}

        {/* Totals */}
        <View style={styles.totals}>
          <View style={styles.totalLine}>
            <Text style={{ color: C.inkSoft }}>Subtotal</Text>
            <Text>{rupiah(subtotal)}</Text>
          </View>
          <View style={styles.totalLine}>
            <Text style={{ color: C.inkSoft }}>
              PPN ({Math.round(offer.taxRate * 100)}%)
            </Text>
            <Text>{rupiah(tax)}</Text>
          </View>
          <View style={styles.grandBox}>
            <Text style={{ fontWeight: 700, color: C.blueDark }}>TOTAL</Text>
            <Text style={styles.grandText}>{rupiah(total)}</Text>
          </View>
        </View>

        {/* Catatan */}
        {offer.notes.length > 0 && (
          <View style={{ marginTop: 22 }}>
            <Text style={styles.notesTitle}>Syarat & Ketentuan</Text>
            {offer.notes.map((n, i) => (
              <Text style={styles.noteItem} key={i}>
                • {n}
              </Text>
            ))}
          </View>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Dokumen ini dibuat otomatis oleh ML Assist · CS Copilot Medialab
          </Text>
          <Text style={styles.footerText}>Prototipe MVP — contoh penawaran</Text>
        </View>
      </Page>
    </Document>
  );
}
