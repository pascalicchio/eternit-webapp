import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import SearchBar from "@/components/SearchBar";
import { products, pageImage } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute -top-24 -right-24 w-[520px] h-[520px] bg-brick-100/60 rounded-full blur-3xl" />
            <div className="absolute top-40 -left-40 w-[420px] h-[420px] bg-ink-200/50 rounded-full blur-3xl" />
          </div>

          <div className="relative max-w-[1200px] mx-auto px-6 pt-16 pb-12 md:pt-24 md:pb-16">
            <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-6">
              Catálogo Técnico · Fibrocimento · Revisão 2020/21
            </div>
            <h1 className="font-display font-black tracking-tightest text-ink-900 text-5xl md:text-7xl leading-[0.95] max-w-3xl">
              Do piso ao teto, <span className="text-brick-500">há mais de 80 anos</span>.
            </h1>
            <p className="mt-6 max-w-2xl text-ink-600 text-[17px] leading-relaxed">
              Nove famílias de telhas em CRFS — Cimento Reforçado com Fio Sintético. Encontre a
              solução certa para cada cobertura: especificações, dimensões, fixação e peças
              complementares em um só lugar.
            </p>

            <div className="mt-10 max-w-2xl">
              <SearchBar />
              <div className="mt-3 flex items-center gap-3 text-[12px] text-ink-500">
                <span>Tente:</span>
                {["Ondulada 8mm", "vão livre 5m", "Canalete", "cumeeira articulada", "NBR 7196"].map(
                  (t) => (
                    <QuickTag key={t} label={t} />
                  )
                )}
              </div>
            </div>

            <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl">
              <Stat value="9" label="Famílias de telhas" />
              <Stat value="48+" label="Comprimentos disponíveis" />
              <Stat value="4" label="Normas ABNT aplicáveis" />
              <Stat value="CRFS" label="Cimento reforçado" />
            </div>
          </div>
        </section>

        {/* Product grid */}
        <section id="produtos" className="relative">
          <div className="max-w-[1200px] mx-auto px-6 py-12 md:py-16">
            <div className="flex items-end justify-between mb-8">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-2">
                  Produtos
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                  A linha completa de fibrocimento
                </h2>
              </div>
              <div className="hidden md:block text-[13px] text-ink-500">
                {products.length} famílias · clique para ver detalhes técnicos
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {products.map((p, idx) => (
                <Link
                  key={p.slug}
                  href={`/produtos/${p.slug}`}
                  className="group relative rounded-2xl overflow-hidden bg-white ring-1 ring-ink-200 hover:ring-ink-400 transition shadow-[0_1px_0_rgba(20,20,19,0.04)] hover:shadow-lg"
                >
                  <div className="aspect-[3/4] relative overflow-hidden bg-ink-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pageImage(p.coverPage)}
                      alt={p.family}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition duration-500"
                    />
                    <div className="absolute top-3 left-3 text-[10px] tracking-[0.22em] uppercase text-white/90 bg-ink-900/70 backdrop-blur px-2.5 py-1 rounded-full">
                      {String(idx + 1).padStart(2, "0")} · {p.family}
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-lg font-semibold tracking-tight leading-tight">
                        {p.fullName}
                      </h3>
                      <span className="shrink-0 text-ink-400 group-hover:text-ink-900 transition">
                        →
                      </span>
                    </div>
                    <p className="text-[13px] text-ink-500 mt-1 leading-snug line-clamp-2">
                      {p.tagline}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {pickBadges(p.basicSpecs).map((s) => (
                        <Badge key={s.label} label={s.label} value={s.value} />
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* About the material */}
        <section id="sobre" className="relative border-t border-ink-200/70 bg-ink-100/40">
          <div className="max-w-[1200px] mx-auto px-6 py-14 md:py-20 grid md:grid-cols-2 gap-12 items-start">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-3">
                Sobre o material
              </div>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
                CRFS — Cimento Reforçado com Fio Sintético
              </h2>
              <p className="mt-5 text-ink-700 leading-relaxed">
                As telhas Eternit são produzidas com cimento reforçado com fios sintéticos. Os
                produtos passam por rigoroso controle de qualidade e são testados conforme as
                normas ABNT aplicáveis. Em condições adequadas de instalação e manuseio, oferecem
                durabilidade, resistência e eficiência térmica.
              </p>
              <p className="mt-4 text-ink-700 leading-relaxed">
                Neste catálogo digital, cada família aparece com suas dimensões disponíveis, pesos
                nominais, vão livre máximo, sobreposições recomendadas, peças complementares e
                todas as normas ABNT que orientam sua aplicação.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { n: "80+", t: "Anos no mercado da construção civil" },
                { n: "118", t: "Páginas do catálogo técnico original" },
                { n: "9", t: "Famílias de telhas em fibrocimento" },
                { n: "0800", t: "021 1709 · SAC técnico Eternit" },
              ].map((item) => (
                <div
                  key={item.t}
                  className="rounded-xl bg-white ring-1 ring-ink-200 p-5 grain overflow-hidden"
                >
                  <div className="font-display text-3xl font-bold tracking-tight">{item.n}</div>
                  <div className="text-[12px] text-ink-500 mt-1 leading-snug">{item.t}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl md:text-4xl font-bold tracking-tight">{value}</div>
      <div className="text-[12px] text-ink-500 mt-1">{label}</div>
    </div>
  );
}

function QuickTag({ label }: { label: string }) {
  return (
    <span className="inline-block px-2 py-0.5 rounded-full bg-white border border-ink-200 text-[11px] text-ink-600">
      {label}
    </span>
  );
}

function Badge({ label, value }: { label: string; value: string }) {
  return (
    <span className="text-[11px] text-ink-700 bg-ink-100 border border-ink-200 rounded-full px-2 py-0.5">
      <span className="text-ink-500">{label}:</span> {value}
    </span>
  );
}

function pickBadges(specs: { label: string; value: string }[]) {
  const wanted = ["Espessura", "Vão livre máximo", "Inclinação mínima", "Peso médio em cobertura"];
  const found: { label: string; value: string }[] = [];
  for (const w of wanted) {
    const hit = specs.find((s) => s.label === w || s.label.startsWith(w));
    if (hit) found.push(hit);
    if (found.length >= 3) break;
  }
  return found;
}
