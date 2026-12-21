import Link from "next/link";

export default function Categories() {
  const categories = [
    {
      name: "Consórcio de Imóveis",
      subtitle: "Casa, Terreno & Reforma",
      badge: "Use seu FGTS",
      href: "/consorcio-de-imoveis/",
      image: "/casa.jpg",
      accent: "text-emerald-800",
    },
    {
      name: "Consórcio de Carro",
      subtitle: "0km & Seminovos",
      badge: "Sem Juros",
      href: "/consorcio-de-carro/",
      image: "/carro.jpg",
      accent: "text-teal-800",
    },
    {
      name: "Consórcio de Moto",
      subtitle: "Trabalho & Lazer",
      badge: "Parcelas Leves",
      href: "/consorcio-de-moto/",
      image: "/moto.jpg",
      accent: "text-cyan-800",
    },
    {
      name: "Consórcio de Caminhão",
      subtitle: "Pesados & Utilitários",
      badge: "Amplie sua Frota",
      href: "/consorcio-de-caminhao/",
      image: "/caminhao.jpg",
      accent: "text-amber-800",
    },
  ];

  return (
    <section id="modalidades" className="py-12 lg:py-16 bg-neutral-50/60 relative overflow-hidden border-b border-neutral-200/80">
      
      {/* Luz ambiente suave de topo */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-100/40 via-teal-50/20 to-transparent blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 lg:px-10 relative z-10">
        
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
              Modalidades de Consórcio • Cartas sob Medida
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950 leading-[1.15]">
            Escolha o{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-800">
              consórcio ideal
            </span>{" "}
            com as menores taxas do mercado
          </h2>
          <p className="text-neutral-600 text-base sm:text-lg mt-4 max-w-xl mx-auto font-normal leading-relaxed">
            Planos flexíveis das maiores administradoras do país para você conquistar patrimônio pagando muito menos.
          </p>
        </div>

        {/* VITRINE 2x2 NO MOBILE E NO DESKTOP (4 HUBS OFICIAIS) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:gap-8 mb-7 sm:mb-8">
          {categories.map((cat, i) => (
            <Link
              key={i}
              href={cat.href}
              className="group relative rounded-2xl sm:rounded-[2rem] p-1 sm:p-1.5 bg-gradient-to-b from-neutral-200/70 to-neutral-200/30 shadow-lg sm:shadow-xl overflow-hidden block"
            >
              <div className="relative w-full aspect-square sm:aspect-[16/11] rounded-[13px] sm:rounded-[1.7rem] overflow-hidden bg-neutral-950">
                <img
                  src={cat.image}
                  alt={`${cat.name} EG Consórcios`}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                <div className="absolute top-2 left-2 sm:top-3.5 sm:left-3.5 px-2 py-0.5 sm:px-3 sm:py-1 rounded-md sm:rounded-lg bg-neutral-950/55 backdrop-blur-md border border-white/15">
                  <span className="text-[8px] sm:text-[10px] font-bold uppercase tracking-wider text-neutral-200 block leading-tight">
                    {cat.badge}
                  </span>
                </div>

                <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3 px-2.5 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-between gap-2 transition-all duration-300 group-hover:bg-white/95">
                  <div className="min-w-0">
                    <span className={`text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider sm:tracking-widest block truncate ${cat.accent}`}>
                      {cat.subtitle}
                    </span>
                    <h3 className="text-xs sm:text-base font-extrabold text-neutral-950 leading-tight truncate">
                      {cat.name} →
                    </h3>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* BOTÃO CTA CENTRALIZADO */}
        <div className="flex justify-center pt-2">
          <a
            href="https://wa.me/5511952835361?text=Ol%C3%A1%21%20Vim%20pelo%20site%20da%20EG%20Cons%C3%B3rcios%20e%20gostaria%20de%20simular%20uma%20carta%20de%20cr%C3%A9dito."
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3.5 px-8 py-4 text-xs font-black uppercase tracking-wider text-white bg-neutral-950 hover:bg-neutral-900 rounded-full shadow-lg shadow-neutral-950/15 hover:scale-[1.02] active:scale-[0.98] transition-all border border-neutral-800 group"
          >
            <span>Simular Qualquer Valor</span>
            <div className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center transition-transform group-hover:translate-x-0.5">
              <svg className="w-3 h-3 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </div>
          </a>
        </div>

      </div>
    </section>
  );
}