export default function FAQ() {
  return (
    <section id="faq" className="w-full py-12 md:py-16 px-5 lg:px-8 border-t border-neutral-200/80 relative z-10">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-10 text-left">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50/90 border border-emerald-200/70 px-3 py-1 rounded-full inline-block mb-3.5 shadow-2xs">
            Dúvidas Frequentes
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-neutral-950 font-black tracking-tight leading-tight">
            Perguntas sobre{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
              Consórcio Sem Juros
            </span>
          </h2>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {/* FAQ 1 */}
          <details className="group rounded-2xl bg-white border border-neutral-200/80 p-5 sm:p-6 transition-all duration-200 hover:border-emerald-500/50 hover:shadow-md shadow-xs">
            <summary className="flex items-center justify-between cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-extrabold text-sm sm:text-base text-neutral-950 gap-4">
              <span>Como funciona a simulação e contratação de um consórcio na EG Consórcios?</span>
              <div className="w-8 h-8 rounded-full border border-neutral-200/90 flex items-center justify-center bg-neutral-50 shrink-0 group-hover:bg-emerald-50 group-open:border-emerald-500 group-open:bg-emerald-50 transition-all">
                <svg className="w-4 h-4 text-emerald-700 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </summary>
            <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed mt-4 pt-4 border-t border-neutral-100">
              Você informa pelo WhatsApp o valor da carta de crédito desejada e a parcela ideal para o seu orçamento. Nossa equipe compara grupos das principais administradoras autorizadas pelo Banco Central e apresenta o plano com menor taxa e maior chance de contemplação.
            </p>
          </details>

          {/* FAQ 2 */}
          <details className="group rounded-2xl bg-white border border-neutral-200/80 p-5 sm:p-6 transition-all duration-200 hover:border-emerald-500/50 hover:shadow-md shadow-xs">
            <summary className="flex items-center justify-between cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-extrabold text-sm sm:text-base text-neutral-950 gap-4">
              <span>O consórcio realmente não tem juros como o financiamento bancário?</span>
              <div className="w-8 h-8 rounded-full border border-neutral-200/90 flex items-center justify-center bg-neutral-50 shrink-0 group-hover:bg-emerald-50 group-open:border-emerald-500 group-open:bg-emerald-50 transition-all">
                <svg className="w-4 h-4 text-emerald-700 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </summary>
            <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed mt-4 pt-4 border-t border-neutral-100">
              Sim. Diferente do financiamento tradicional que cobra juros compostos elevados, o consórcio possui apenas uma taxa de administração diluída no prazo, gerando uma economia que pode superar 40% a 50% no valor final do bem.
            </p>
          </details>

          {/* FAQ 3 */}
          <details className="group rounded-2xl bg-white border border-neutral-200/80 p-5 sm:p-6 transition-all duration-200 hover:border-emerald-500/50 hover:shadow-md shadow-xs">
            <summary className="flex items-center justify-between cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-extrabold text-sm sm:text-base text-neutral-950 gap-4">
              <span>Como posso ser contemplado mais rápido no meu consórcio?</span>
              <div className="w-8 h-8 rounded-full border border-neutral-200/90 flex items-center justify-center bg-neutral-50 shrink-0 group-hover:bg-emerald-50 group-open:border-emerald-500 group-open:bg-emerald-50 transition-all">
                <svg className="w-4 h-4 text-emerald-700 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </summary>
            <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed mt-4 pt-4 border-t border-neutral-100">
              Além dos sorteios mensais pela Loteria Federal, você pode ofertar lances (com recursos próprios, lance embutido da própria carta ou uso do FGTS para imóveis) em grupos selecionados com histórico favorável de contemplação.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}