import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-ink-50/80 border-b border-ink-200/70">
      <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 group">
          <span className="inline-block w-7 h-7 rounded-sm bg-ink-900 text-ink-50 grid place-items-center text-[10px] font-black tracking-tight">
            E
          </span>
          <div className="leading-tight">
            <div className="text-[13px] font-semibold tracking-tight">Eternit</div>
            <div className="text-[11px] text-ink-500 -mt-0.5">
              Catálogo Técnico · Fibrocimento 2020/21
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-[13px] text-ink-600">
          <Link href="/#produtos" className="hover:text-ink-900">
            Produtos
          </Link>
          <Link href="/#sobre" className="hover:text-ink-900">
            Sobre o material
          </Link>
          <Link href="/#contato" className="hover:text-ink-900">
            Contato técnico
          </Link>
        </nav>

        <div className="text-[11px] text-ink-500 hidden sm:flex items-center gap-2">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-brick-400" />
          Versão digital · Protótipo Every
        </div>
      </div>
    </header>
  );
}
