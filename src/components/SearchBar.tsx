"use client";

import Fuse from "fuse.js";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { products, pageImage } from "@/lib/products";

type Hit = {
  slug: string;
  family: string;
  fullName: string;
  tagline: string;
  match: string;
};

function buildIndex() {
  const docs = products.flatMap((p) => {
    const base = {
      slug: p.slug,
      family: p.family,
      fullName: p.fullName,
      tagline: p.tagline,
    };
    const specs = [...p.basicSpecs, ...p.technicalSpecs].map((s) => ({
      ...base,
      match: `${s.label}: ${s.value}`,
      kind: "spec" as const,
    }));
    const complementary = p.complementary.map((c) => ({
      ...base,
      match: `Peça complementar: ${c}`,
      kind: "part" as const,
    }));
    const head = {
      ...base,
      match: `${p.fullName} — ${p.tagline}`,
      kind: "family" as const,
    };
    const keywords = p.keywords.map((k) => ({ ...base, match: k, kind: "kw" as const }));
    return [head, ...specs, ...complementary, ...keywords];
  });
  return new Fuse(docs, {
    keys: ["family", "fullName", "tagline", "match"],
    threshold: 0.34,
    ignoreLocation: true,
    includeScore: true,
  });
}

export default function SearchBar() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const fuse = useMemo(buildIndex, []);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || e.key === "/") {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const hits: Hit[] = useMemo(() => {
    if (q.trim().length < 2) return [];
    const out = fuse.search(q).slice(0, 8);
    // dedupe by slug + match
    const seen = new Set<string>();
    const res: Hit[] = [];
    for (const r of out) {
      const key = `${r.item.slug}::${r.item.match}`;
      if (seen.has(key)) continue;
      seen.add(key);
      res.push(r.item as Hit);
    }
    return res;
  }, [q, fuse]);

  return (
    <div className="relative">
      <div className="flex items-center gap-3 rounded-2xl border border-ink-200 bg-white px-5 py-4 shadow-[0_1px_0_rgba(20,20,19,0.04)] focus-within:border-ink-400 transition">
        <svg
          aria-hidden
          className="w-5 h-5 text-ink-400 shrink-0"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          ref={inputRef}
          type="search"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          placeholder="Busque por produto, peça complementar, vão livre, NBR…"
          className="flex-1 bg-transparent outline-none text-[15px] placeholder:text-ink-400"
          aria-label="Buscar produtos e especificações"
        />
        <kbd className="hidden md:inline-flex items-center gap-1 text-[11px] text-ink-400 border border-ink-200 rounded px-1.5 py-0.5 bg-ink-50">
          <span>⌘</span>K
        </kbd>
      </div>

      {open && hits.length > 0 && (
        <div className="absolute z-40 mt-2 w-full rounded-2xl border border-ink-200 bg-white shadow-xl overflow-hidden">
          {hits.map((h, i) => (
            <Link
              key={`${h.slug}-${i}`}
              href={`/produtos/${h.slug}`}
              className="flex items-center gap-4 px-4 py-3 hover:bg-ink-50 border-b border-ink-100 last:border-b-0"
              onMouseDown={(e) => e.preventDefault()}
            >
              <ProductThumb slug={h.slug} />
              <div className="min-w-0 flex-1">
                <div className="text-[13px] font-semibold tracking-tight truncate">
                  {h.fullName}
                </div>
                <div className="text-[12px] text-ink-500 truncate">{h.match}</div>
              </div>
              <span className="text-[11px] text-ink-400 uppercase tracking-wider">Ver →</span>
            </Link>
          ))}
        </div>
      )}

      {open && q.trim().length >= 2 && hits.length === 0 && (
        <div className="absolute z-40 mt-2 w-full rounded-2xl border border-ink-200 bg-white px-5 py-4 text-[13px] text-ink-500">
          Nenhum resultado. Tente por família (Ondulada, Canalete 49) ou característica (vão livre,
          CRFS, inclinação).
        </div>
      )}
    </div>
  );
}

function ProductThumb({ slug }: { slug: string }) {
  const p = products.find((x) => x.slug === slug);
  if (!p) return null;
  return (
    <div className="w-10 h-10 rounded-md overflow-hidden bg-ink-100 ring-1 ring-ink-200 shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={pageImage(p.coverPage)}
        alt={p.family}
        className="w-full h-full object-cover object-top"
      />
    </div>
  );
}
