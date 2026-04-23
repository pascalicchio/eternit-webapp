export function SiteFooter() {
  return (
    <footer id="contato" className="border-t border-ink-200/70 bg-ink-50">
      <div className="max-w-[1200px] mx-auto px-6 py-10 grid md:grid-cols-3 gap-8 text-[13px] text-ink-600">
        <div>
          <div className="text-ink-900 font-semibold tracking-tight mb-2">Atendimento técnico</div>
          <div>SAC Eternit · 0800 021 1709</div>
          <div>sac@eternit.com.br</div>
          <div className="mt-2 text-ink-500">
            Consulte o Departamento Técnico em caso de dúvidas ou montagens diferenciadas.
          </div>
        </div>
        <div>
          <div className="text-ink-900 font-semibold tracking-tight mb-2">Sobre este catálogo</div>
          <div>
            Versão digital interativa baseada no Catálogo Técnico Fibrocimento Revisão 2020/21 da
            Eternit. Os dados podem sofrer modificações sem prévio aviso. Siga as instruções de uso
            ao utilizar produtos de fibrocimento.
          </div>
        </div>
        <div>
          <div className="text-ink-900 font-semibold tracking-tight mb-2">Normas aplicáveis</div>
          <div>ABNT NBR 6123 · NBR 7196</div>
          <div>NBR 15210-1 · NBR 15210-2</div>
          <div className="mt-2 text-ink-500">CRFS — Cimento Reforçado com Fio Sintético.</div>
        </div>
      </div>
      <div className="border-t border-ink-200/70">
        <div className="max-w-[1200px] mx-auto px-6 py-4 text-[11px] text-ink-500 flex items-center justify-between">
          <span>© Eternit 2020/21 · Reprodução proibida</span>
          <span>Protótipo de catálogo digital · Every</span>
        </div>
      </div>
    </footer>
  );
}
