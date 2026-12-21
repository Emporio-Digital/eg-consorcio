export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Informe seu objetivo e parcela ideal",
      description:
        "Você nos diz quanto precisa de crédito e qual parcela cabe no seu mês. Comparamos dezenas de grupos de consórcio nas principais administradoras do país.",
      tag: "Simulação Imediata",
    },
    {
      number: "02",
      title: "Escolhemos o grupo com melhor histórico",
      description:
        "Analisamos a taxa de administração, média de lances vencedores e regras de contemplação para encaixar você no consórcio com maior potencial de entrega rápida.",
      tag: "Estratégia de Lance",
    },
    {
      number: "03",
      title: "Contemplação e compra com poder à vista",
      description:
        "Por sorteio na Loteria Federal ou lance (próprio, embutido ou FGTS em imóveis), você recebe sua carta de crédito e negocia a compra do seu bem à vista.",
      tag: "100% Seguro BACEN",
    },
  ];

  return (
    <section id="como-funciona" className="pt-10 sm:pt-12 pb-12 lg:pb-16 bg-white border-b border-neutral-200/80 relative overflow-hidden">
      
      {/* Luz ambiente sutil no background */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10">
        
        {/* ========================================================
            1. CABEÇALHO DA SEÇÃO
           ======================================================== */}
        <div className="text-center max-w-3xl mx-auto mb-14 lg:mb-16">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/70 shadow-2xs mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
              Passo a Passo Transparente
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950 leading-[1.15]">
            Como funciona o seu{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-800">
              consórcio do início ao fim
            </span>
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg mt-4 font-normal max-w-xl mx-auto leading-relaxed">
            Sem letras miúdas ou juros escondidos. Guiamos você desde a escolha do grupo até a liberação da carta de crédito.
          </p>
        </div>

        {/* ========================================================
            2. IMAGEM DO TOPO (BANNER EM DESTAQUE)
           ======================================================== */}
        <div className="relative rounded-[2rem] p-1.5 bg-gradient-to-b from-neutral-200/60 to-neutral-200/20 shadow-2xl mb-14 sm:mb-20">
          <div className="relative min-h-[220px] h-60 sm:h-96 w-full rounded-[1.7rem] overflow-hidden group">
            <img
              src="/como-funciona.jpg"
              alt="Como funciona o consórcio de imóveis, carros, motos e caminhões"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/30 to-transparent" />

            <div className="absolute bottom-3 sm:bottom-7 left-3 sm:left-8 right-3 sm:right-8 flex flex-wrap items-end justify-between gap-2.5">
              <span className="text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider bg-neutral-900/85 backdrop-blur-md px-3 sm:px-4 py-2 rounded-xl border border-white/15 shadow-lg flex items-center gap-2 max-w-full leading-snug">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                <span className="break-words">Imóveis • Carros • Motos • Caminhões & Pesados</span>
              </span>
            </div>
          </div>
        </div>

        {/* ========================================================
            3. BLOCO INFERIOR: IMAGEM QUADRADA + TIMELINE VIVA
           ======================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LADO ESQUERDO: IMAGEM QUADRADA */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative w-full max-w-md mx-auto aspect-square rounded-[2rem] p-1.5 bg-gradient-to-b from-neutral-200/70 to-neutral-200/30 shadow-xl group">
              <div className="relative w-full h-full rounded-[1.7rem] overflow-hidden bg-neutral-950">
                <img
                  src="/como-funciona-quadrada.jpg"
                  alt="Assessoria Estratégica de Lances em Consórcio"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-neutral-950/60 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold flex items-center gap-1.5 border border-white/15">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  CONSULTORIA ESTRATÉGICA
                </div>

                <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 sm:px-3.5 sm:py-2.5 rounded-xl bg-white/90 sm:bg-white/75 backdrop-blur-md border border-white/60 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all duration-300 group-hover:bg-white/95">
                  <div className="min-w-0">
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-800 block">
                      Análise de Grupos
                    </span>
                    <span className="text-[11px] sm:text-xs md:text-sm font-extrabold text-neutral-950 block leading-snug break-words">
                      Menor Taxa & Maior Chance de Lance
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* LADO DIREITO: TIMELINE FLUIDA */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-7 relative">
            
            <div className="hidden sm:block absolute left-7 top-7 bottom-7 w-0.5 bg-gradient-to-b from-emerald-500 via-teal-500 to-neutral-200 -z-0" />

            {steps.map((step, idx) => (
              <div
                key={idx}
                className="relative flex items-start gap-5 sm:gap-6 group rounded-2xl p-3 -ml-3 sm:ml-0 transition-colors duration-200 hover:bg-neutral-50/80"
              >
                <div className="relative w-14 h-14 rounded-2xl bg-neutral-950 text-white flex items-center justify-center font-black text-lg shrink-0 shadow-lg shadow-neutral-950/20 border border-neutral-800 ring-4 ring-white group-hover:border-emerald-500/80 group-hover:shadow-emerald-500/25 group-hover:scale-105 transition-all duration-300 z-10">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                    {step.number}
                  </span>
                </div>

                <div className="flex-1 pt-0.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="text-lg sm:text-xl font-black text-neutral-950 group-hover:text-emerald-700 transition-colors">
                      {step.title}
                    </h3>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md shadow-2xs">
                      {step.tag}
                    </span>
                  </div>

                  <p className="text-neutral-600 text-sm sm:text-base leading-relaxed mt-1.5 max-w-lg font-normal">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}

            {/* Chamada para ação rápida */}
            <div className="pt-2 pl-0 sm:pl-20">
              <a
                href="https://wa.me/5511952835361?text=Ol%C3%A1%21%20Gostaria%20de%20falar%20com%20um%20especialista%20sobre%20como%20funciona%20o%20cons%C3%B3rcio%20na%20EG%20Cons%C3%B3rcios."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/80 text-sm font-extrabold text-emerald-800 transition-all duration-200 group"
              >
                <span>Simular meu consórcio agora</span>
                <div className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center transition-transform group-hover:translate-x-1">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}