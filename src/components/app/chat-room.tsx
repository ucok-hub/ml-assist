"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Sparkles, BookMarked, RotateCcw } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getNode, type ScriptChip } from "@/lib/chat/script";
import { buildOffer } from "@/lib/data/offers-factory";
import type { Offer, SessionUser } from "@/lib/types";
import { RichText } from "./rich-text";
import { OfferCard } from "@/components/offer/offer-card";
import { Badge } from "@/components/ui/badge";

type Bubble =
  | { kind: "user"; id: string; text: string }
  | { kind: "bot"; id: string; text: string }
  | { kind: "citation"; id: string; ref: string; title: string }
  | { kind: "offer"; id: string; offer: Offer };

let uid = 0;
const nextId = () => `b${uid++}`;

export function ChatRoom({ user }: { user: SessionUser }) {
  const [bubbles, setBubbles] = useState<Bubble[]>([]);
  const [chips, setChips] = useState<ScriptChip[]>([]);
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  }, []);

  /** Mainkan sebuah node: emit pesan bot bertahap + chip + offer. */
  const playNode = useCallback(
    async (nodeId: string) => {
      const node = getNode(nodeId);
      setChips([]);

      for (const paragraph of node.bot) {
        setTyping(true);
        scrollToBottom();
        await wait(650 + Math.min(paragraph.length * 8, 700));
        setTyping(false);
        setBubbles((b) => [...b, { kind: "bot", id: nextId(), text: paragraph }]);
        scrollToBottom();
        await wait(180);
      }

      if (node.citation) {
        setBubbles((b) => [
          ...b,
          {
            kind: "citation",
            id: nextId(),
            ref: node.citation!.ref,
            title: node.citation!.title,
          },
        ]);
        scrollToBottom();
      }

      if (node.offerPackage) {
        setTyping(true);
        scrollToBottom();
        await wait(900);
        setTyping(false);
        const offer = buildOffer(node.offerPackage, user.id);
        setBubbles((b) => [...b, { kind: "offer", id: nextId(), offer }]);
        scrollToBottom();
      }

      setChips(node.chips);
      scrollToBottom();
    },
    [scrollToBottom, user.id],
  );

  const handleChip = useCallback(
    (chip: ScriptChip) => {
      setBubbles((b) => [...b, { kind: "user", id: nextId(), text: chip.label }]);
      setChips([]);
      scrollToBottom();
      void playNode(chip.next);
    },
    [playNode, scrollToBottom],
  );

  const reset = useCallback(() => {
    setBubbles([]);
    setChips([]);
    void playNode("root");
  }, [playNode]);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    void playNode("root");
  }, [playNode]);

  return (
    <div className="flex h-full flex-col">
      {/* Header room */}
      <div className="flex items-center justify-between border-b border-border bg-white px-6 py-4">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-soft text-brand-strong">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <p className="font-semibold text-blue-dark">ML Assist</p>
            <p className="text-xs text-ink-soft">Asisten regulasi &amp; penawaran</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="amber">MVP · respons disimulasikan</Badge>
          <button
            onClick={reset}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-ink-soft transition-colors hover:bg-surface-muted"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Mulai ulang
          </button>
        </div>
      </div>

      {/* Stream pesan */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
        <div className="mx-auto max-w-2xl space-y-4">
          <AnimatePresence initial={false}>
            {bubbles.map((b) => (
              <BubbleView key={b.id} bubble={b} />
            ))}
          </AnimatePresence>
          {typing && <TypingIndicator />}
        </div>
      </div>

      {/* Chips */}
      <div className="border-t border-border bg-white px-4 py-4 md:px-8">
        <div className="mx-auto max-w-2xl">
          {chips.length > 0 ? (
            <>
              <p className="mb-2 text-xs font-medium text-ink-soft">
                Pilih salah satu:
              </p>
              <div className="flex flex-wrap gap-2">
                {chips.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleChip(c)}
                    className="rounded-full border border-blue-light/50 bg-blue-soft/70 px-4 py-2 text-sm font-medium text-blue-mid transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-strong"
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <p className="text-center text-xs text-ink-soft/70">
              ML Assist sedang menyusun jawaban…
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function BubbleView({ bubble }: { bubble: Bubble }) {
  if (bubble.kind === "user") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-end"
      >
        <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-blue-dark px-4 py-2.5 text-sm text-white">
          {bubble.text}
        </div>
      </motion.div>
    );
  }

  if (bubble.kind === "citation") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="ml-10"
      >
        <div className="inline-flex items-center gap-2 rounded-lg border border-blue-light/40 bg-blue-soft/60 px-3 py-2 text-xs">
          <BookMarked className="h-4 w-4 text-blue-mid" />
          <span className="font-semibold text-blue-mid">{bubble.ref}</span>
          <span className="text-ink-soft">· {bubble.title}</span>
        </div>
      </motion.div>
    );
  }

  if (bubble.kind === "offer") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="ml-10"
      >
        <OfferCard offer={bubble.offer} />
      </motion.div>
    );
  }

  // bot text
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-2"
    >
      <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand-strong">
        <Sparkles className="h-4 w-4" />
      </span>
      <div className="max-w-[85%] rounded-2xl rounded-tl-sm bg-white px-4 py-2.5 text-sm leading-relaxed text-ink shadow-sm ring-1 ring-border">
        <RichText text={bubble.text} />
      </div>
    </motion.div>
  );
}

function TypingIndicator() {
  return (
    <div className="flex items-center gap-2">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-soft text-brand-strong">
        <Sparkles className="h-4 w-4" />
      </span>
      <div className="flex items-center gap-1 rounded-2xl rounded-tl-sm bg-white px-4 py-3 shadow-sm ring-1 ring-border">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="lumina-dot h-2 w-2 rounded-full bg-blue-light"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );
}

function wait(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
