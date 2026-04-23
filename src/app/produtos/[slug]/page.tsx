import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { getProduct, pageImage, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: `${p.fullName} · Eternit`,
    description: `${p.tagline} ${p.idealUse}`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return notFound();

  const idx = products.findIndex((x) => x.slug === p.slug);
  const prev = products[(idx - 1 + products.length) % products.length];
  const next = products[(idx + 1) % products.length];

  const [start, end] = p.pageRange;
  const pages: number[] = [];
  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <>
      <SiteHeader />
      <main>
        {/* Breadcrumb + hero */}
        <section className="border-b border-ink-200/70">
          <div className="max-w-[1200px] mx-auto px-6 pt-8 pb-10">
            <div className="text-[12px] text-ink-500">
              <Link href="/" className="hover:text-ink-900">
                Catálogo
              </Link>{" "}
              <span className="mx-2">/</span>
              <Link href="/#produtos" className="hover:text-ink-900">
                Produtos
              </Link>{" "}
              <span className="mx-2">/</span>
              <span className="text-ink-900">{p.family}</span>
            </div>

            <div className="mt-6 grid md:grid-cols-5 gap-10 items-start">
              <div className="md:col-span-3">
                <div className="text-[11px] uppercase tracking-[0.22em] text-brick-500 mb-3">
                  Família {p.family}
                </div>
                <h1 className="font-display font-black tracking-tightest text-4xl md:text-6xl leading-[0.95]">
                  {p.fullName}
                </h1>
                <p className="mt-5 text-[17px] text-ink-700 leading-relaxed max-w-2xl">
                  {p.tagline}
                </p>
                <p className="mt-4 text-ink-600 leading-relaxed max-w-2xl">{p.intro}</p>

                <div className="mt-6 rounded-xl bg-ink-100/60 border border-ink-200 px-5 py-4 max-w-2xl">
                  <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500">
                    Aplicação ideal
                  </div>
                  <div className="text-[14px] text-ink-800 mt-1 leading-snug">{p.idealUse}</div>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.standards.map((s) => (
                    <span
                      key={s}
                      className="text-[11px] text-ink-700 bg-white border border-ink-200 rounded-full px-2.5 py-1"
                    >
                      ABNT {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="md:col-span-2">
                <div className="rounded-2xl overflow-hidden ring-1 ring-ink-200 aspect-[3/4] bg-ink-100 grain">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pageImage(p.coverPage)}
                    alt={p.family}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Specs */}
        <section className="border-b border-ink-200/70">
          <div className="max-w-[1200px] mx-auto px-6 py-12 grid md:grid-cols-3 gap-10">
            <div className="md:col-span-1">
              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-3">
                Comprimentos e pesos nominais
              </div>
              <div className="rounded-2xl ring-1 ring-ink-200 bg-white overflow-hidden">
                <table className="w-full text-[13px]">
                  <thead className="bg-ink-50 text-ink-600">
                    <tr>
                      <th className="text-left font-medium px-4 py-2.5">Comprimento</th>
                      {p.weightColumns.map((c) => (
                        <th key={c} className="text-right font-medium px-4 py-2.5">
                          {c}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {p.lengths.map((row) => (
                      <tr key={row.length} className="border-t border-ink-100">
                        <td className="px-4 py-2.5 font-medium text-ink-900">{row.length}</td>
                        {row.weights.map((w, i) => (
                          <td
                            key={i}
                            className="px-4 py-2.5 text-right tabular-nums text-ink-700"
                          >
                            {w}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="md:col-span-1">
              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-3">
                Características básicas
              </div>
              <DefinitionList items={p.basicSpecs} />
            </div>

            <div className="md:col-span-1">
              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-3">
                Características técnicas
              </div>
              <DefinitionList items={p.technicalSpecs} />
            </div>
          </div>
        </section>

        {/* Fixation + complementary */}
        <section className="border-b border-ink-200/70 bg-ink-100/40">
          <div className="max-w-[1200px] mx-auto px-6 py-12 grid md:grid-cols-2 gap-10">
            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-3">
                Fixação
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight mb-3">
                Como instalar
              </h3>
              <p className="text-ink-700 leading-relaxed">{p.fixation}</p>
              <p className="mt-3 text-[12px] text-ink-500 leading-relaxed">
                Em locais sujeitos a ventos fortes, vãos livres, balanços e fixações devem atender
                aos requisitos das ABNT NBR 6123 e NBR 7196. Em caso de dúvida, consulte o
                Departamento Técnico da Eternit.
              </p>
            </div>

            <div>
              <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-3">
                Peças complementares
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight mb-3">
                {p.complementary.length} peças disponíveis
              </h3>
              <div className="grid grid-cols-2 gap-2">
                {p.complementary.map((c) => (
                  <div
                    key={c}
                    className="rounded-lg bg-white ring-1 ring-ink-200 px-3 py-2.5 text-[13px] text-ink-800"
                  >
                    <span className="text-ink-400 mr-2">·</span>
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Catalog pages */}
        <section className="border-b border-ink-200/70">
          <div className="max-w-[1200px] mx-auto px-6 py-12">
            <div className="flex items-end justify-between mb-6">
              <div>
                <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500 mb-2">
                  Páginas do catálogo original
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-bold tracking-tight">
                  {p.family} · páginas {start}–{end}
                </h3>
              </div>
              <div className="text-[13px] text-ink-500 hidden md:block">
                Deslize horizontalmente para navegar
              </div>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-hidden pb-4 -mx-6 px-6">
              {pages.map((pg) => (
                <a
                  key={pg}
                  href={pageImage(pg)}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 w-[240px] aspect-[1/1.414] rounded-lg overflow-hidden ring-1 ring-ink-200 bg-white hover:ring-ink-400 transition"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={pageImage(pg)}
                    alt={`${p.family} — página ${pg}`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Navigation */}
        <section>
          <div className="max-w-[1200px] mx-auto px-6 py-10 grid md:grid-cols-2 gap-5">
            <NavCard dir="prev" p={prev} />
            <NavCard dir="next" p={next} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

function DefinitionList({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="rounded-2xl ring-1 ring-ink-200 bg-white overflow-hidden divide-y divide-ink-100">
      {items.map((it) => (
        <div key={it.label} className="px-4 py-3 flex items-start gap-4">
          <dt className="text-[12px] text-ink-500 w-1/2 leading-snug">{it.label}</dt>
          <dd className="text-[13px] text-ink-900 w-1/2 text-right font-medium leading-snug">
            {it.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function NavCard({
  dir,
  p,
}: {
  dir: "prev" | "next";
  p: (typeof products)[number];
}) {
  return (
    <Link
      href={`/produtos/${p.slug}`}
      className="group rounded-2xl ring-1 ring-ink-200 bg-white hover:ring-ink-400 transition overflow-hidden flex"
    >
      <div className="w-24 shrink-0 bg-ink-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={pageImage(p.coverPage)}
          alt={p.family}
          className="w-full h-full object-cover object-top"
        />
      </div>
      <div className="flex-1 p-4">
        <div className="text-[11px] uppercase tracking-[0.22em] text-ink-500">
          {dir === "prev" ? "← Anterior" : "Próximo →"}
        </div>
        <div className="mt-1 font-semibold tracking-tight">{p.fullName}</div>
        <div className="text-[12px] text-ink-500 line-clamp-1">{p.tagline}</div>
      </div>
    </Link>
  );
}
