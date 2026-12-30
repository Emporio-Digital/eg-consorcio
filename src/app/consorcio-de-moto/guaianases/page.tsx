import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

const MAPS_URL =
  "https://www.google.com/maps/place/EG+Emp%C3%B3rio+Digital/@-13.3685689,-73.1791875,4z/data=!3m1!4b1!4m6!3m5!1s0x45f5bf76cf980ba3:0x766b41d2a2e33a54!8m2!3d-14.4095262!4d-51.31668!16s%2Fg%2F11z518kqrq?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D";

// =========================================================================
// 1. METADADOS (NEXT.JS APP ROUTER - SEO LOCAL GUAIANASES)
// =========================================================================
export const metadata: Metadata = {
  title: {
    absolute: "Consórcio de Moto em Guaianases Sem Juros e Parcelas Leves | EG Consórcios",
  },
  description:
    "Simule seu consórcio de moto em Guaianases sem juros abusivos. Planos sem entrada para motos 0km e seminovas no Lajeado, Jardim Soares, Jardim Gianetti, Vila Princesa Isabel, José Bonifácio e divisa com Ferraz de Vasconcelos.",
  alternates: {
    canonical: "https://egconsorcio.com.br/consorcio-de-moto/guaianases/",
  },
  openGraph: {
    title: "Consórcio de Moto em Guaianases Sem Juros | EG Consórcios",
    description:
      "Conquiste sua motocicleta em Guaianases e na divisa com o Alto Tietê sem pagar juros de financiamento. Parcelas acessíveis, sem entrada e liberdade total de loja.",
    url: "https://egconsorcio.com.br/consorcio-de-moto/guaianases/",
    siteName: "EG Consórcios",
    locale: "pt_BR",
    type: "website",
  },
};

// =========================================================================
// 2. GRAFO SEMÂNTICO SCHEMA.ORG (CONSÓRCIO DE MOTO EM GUAIANASES)
// =========================================================================
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": "https://egconsorcio.com.br/consorcio-de-moto/guaianases/#service",
      "name": "Consórcio de Moto em Guaianases",
      "serviceType": "Consultoria e Simulação de Consórcio de Motocicletas em Guaianases",
      "url": "https://egconsorcio.com.br/consorcio-de-moto/guaianases/",
      "description":
        "Consultoria especializada em consórcio de moto em Guaianases para compra de motocicletas zero quilômetro ou seminovas de baixa, média e alta cilindrada no Lajeado, Jardim Gianetti, Jardim Soares, Vila Princesa Isabel, Parque Guaianases, Rua Salvador Gianetti, Av. Nordestina, Ferraz de Vasconcelos e Poá sem juros bancários.",
      "telephone": "+5511952835361",
      "priceRange": "$$",
      "provider": {
        "@id": "https://egconsorcio.com.br/#business"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": "-23.5419",
        "longitude": "-46.4158"
      },
      "hasMap": MAPS_URL,
      "areaServed": [
        { "@type": "Place", "name": "Guaianases, São Paulo - SP", "sameAs": "https://pt.wikipedia.org/wiki/Guaianases" },
        { "@type": "Place", "name": "Lajeado, São Paulo - SP" },
        { "@type": "Place", "name": "Cidade Tiradentes, São Paulo - SP" },
        { "@type": "Place", "name": "José Bonifácio, São Paulo - SP" },
        { "@type": "Place", "name": "Itaquera, São Paulo - SP" },
        { "@type": "Place", "name": "Itaim Paulista, São Paulo - SP" },
        { "@type": "Place", "name": "Jardim Gianetti, São Paulo - SP" },
        { "@type": "Place", "name": "Jardim Soares, São Paulo - SP" },
        { "@type": "Place", "name": "Vila Princesa Isabel, São Paulo - SP" },
        { "@type": "Place", "name": "Parque Guaianases, São Paulo - SP" },
        { "@type": "City", "name": "Ferraz de Vasconcelos" },
        { "@type": "City", "name": "Poá" }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Planos de Consórcio de Moto em Guaianases",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Consórcio de Moto Econômica 125cc a 160cc em Guaianases" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Consórcio de Moto para Entregas na Zona Leste e Alto Tietê em Guaianases" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Consórcio de Scooter e Moto Trail em Guaianases" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Consórcio de Moto 0km e Seminova com Lance Embutido em Guaianases" } }
        ]
      }
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://egconsorcio.com.br/consorcio-de-moto/guaianases/#breadcrumb",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Início", "item": "https://egconsorcio.com.br/" },
        { "@type": "ListItem", "position": 2, "name": "Consórcio de Moto", "item": "https://egconsorcio.com.br/consorcio-de-moto/" },
        { "@type": "ListItem", "position": 3, "name": "Guaianases", "item": "https://egconsorcio.com.br/consorcio-de-moto/guaianases/" }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://egconsorcio.com.br/consorcio-de-moto/guaianases/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Preciso dar entrada alta para começar um consórcio de moto em Guaianases?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Não precisa. No consórcio de moto em Guaianases você inicia pagando somente a primeira parcela mensal, sem entrada elevada de balcão como ocorre no financiamento de rua. Se juntar uma reserva depois, pode usá-la como lance para antecipar sua contemplação."
          }
        },
        {
          "@type": "Question",
          "name": "Onde a carta contemplada do consórcio de moto em Guaianases é aceita para compra?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Você tem liberdade total de marca e vendedor. O crédito do consórcio de moto em Guaianases compra moto 0km ou seminova em concessionárias Honda, Yamaha, Royal Enfield, Kawasaki, Triumph e multimarcas em Itaquera, São Miguel Paulista, Ferraz de Vasconcelos, Poá, Suzano, Guarulhos ou direto com vendedor particular."
          }
        },
        {
          "@type": "Question",
          "name": "O consórcio de moto em Guaianases tem lance fixo e lance embutido?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Sim! Além dos sorteios mensais pela Loteria Federal, trabalhamos com grupos que aceitam lance livre com recursos próprios, lance fixo e lance embutido (quando parte da própria carta de crédito é usada para ofertar lance sem comprometer toda a sua economia)."
          }
        }
      ]
    }
  ]
};

export default function ConsorcioDeMotoGuaianasesPage() {
  const steps = [
    {
      number: "01",
      title: "Escolha sua moto e uma parcela que caiba no mês",
      description:
        "Informe se procura 125cc/160cc pro serviço, trail resistente ou cilindrada maior. Comparamos tabelas de consórcio de moto em Guaianases sem cobrar juros abusivos.",
      tag: "Parcelas Leves",
    },
    {
      number: "02",
      title: "Grupo bem selecionado e plano de contemplação",
      description:
        "Avaliamos as médias reais das assembleias para indicar onde sua chance é maior entre sorteio, lance fixo, livre ou embutido na Zona Leste e Alto Tietê.",
      tag: "Sem Juros",
    },
    {
      number: "03",
      title: "Compra à vista em Itaquera, Ferraz ou Poá",
      description:
        "Com a carta contemplada em mãos, compre 0km ou seminova na Rua Salvador Gianetti, Itaquera, São Miguel, Ferraz, Poá ou particular com desconto à vista.",
      tag: "Regulado pelo BACEN",
    },
  ];

  const otherHubs = [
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
      name: "Consórcio de Caminhão",
      subtitle: "Pesados & Utilitários",
      badge: "Amplie sua Frota",
      href: "/consorcio-de-caminhao/",
      image: "/caminhao.jpg",
      accent: "text-amber-800",
    },
  ];

  const guarantees = [
    {
      icon: (
        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: "Garantia Auditada pelo BACEN",
      description: "Todo consórcio de moto em Guaianases segue a Lei 11.795/2008 em administradoras autorizadas pelo Banco Central.",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      title: "Sem Entrada e Zero Juros",
      description: "Fique longe dos juros de financeira que dobram o custo da moto: entre só com a parcela do mês e taxa clara.",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      ),
      title: "Da ZL ao Alto Tietê Sem Sufoco",
      description: "Agilidade pra cortar a Av. Nordestina, Estrada de Poá e Radial Leste ou fazer entregas sem depender de trem lotado.",
    },
    {
      icon: (
        <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: "Poder de Compra à Vista",
      description: "Carta contemplada paga o vendedor à vista, abrindo margem real para negociar capacete, baú ou desconto na loja.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col text-neutral-900 selection:bg-emerald-600 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Navbar />

      <main className="flex-1 flex flex-col">

        {/* ========================================================
            HERO SECTION (CONSÓRCIO DE MOTO EM GUAIANASES)
           ======================================================== */}
        <section className="relative pt-6 pb-12 md:py-14 lg:py-20 overflow-hidden bg-gradient-to-b from-white via-neutral-50/50 to-white">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[480px] bg-gradient-to-tr from-emerald-200/30 via-teal-100/30 to-slate-100/20 blur-3xl -z-10 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-14 items-center">
              
              {/* Coluna Esquerda */}
              <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-1">
                
                <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50/80 border border-emerald-200/70 shadow-xs mb-6 backdrop-blur-xs">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    EG Consórcios • Guaianases, Lajeado & Divisa Alto Tietê
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-black tracking-tight leading-[1.12] text-neutral-950">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-800">
                    Consórcio de Moto em Guaianases
                  </span>{" "}
                  sem juros abusivos com parcelas que cabem no seu mês.
                </h1>

                {/* Imagem Mobile */}
                <div className="w-full mt-7 mb-3 block lg:hidden order-2">
                  <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-[2rem] p-1.5 bg-gradient-to-b from-neutral-200/60 via-neutral-100 to-neutral-200/40 shadow-2xl shadow-neutral-950/10">
                    <div className="relative w-full h-full rounded-[1.6rem] overflow-hidden">
                      <img
                        src="/moto.jpg"
                        alt="Consórcio de Moto em Guaianases Sem Juros EG Consórcios"
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/65 via-transparent to-transparent pointer-events-none" />

                      <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-neutral-950/60 backdrop-blur-md border border-white/15 shadow-md text-white text-[9px] font-bold flex items-center gap-1">
                        <span className="text-emerald-400">★</span> GUAIANASES • ZL
                      </div>

                      <div className="absolute bottom-2.5 left-2.5 right-2.5 px-3 py-2 rounded-xl bg-white/85 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-between gap-2">
                        <div className="min-w-0 text-left">
                          <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-800 block truncate">
                            Guaianases & Lajeado
                          </span>
                          <span className="text-[11px] sm:text-xs font-extrabold text-neutral-950 block truncate">
                            Trabalho, Economia & Lazer
                          </span>
                        </div>
                        <span className="shrink-0 text-[8px] sm:text-[9px] font-black uppercase text-emerald-800 bg-emerald-500/15 border border-emerald-500/30 px-2 py-1 rounded-md">
                          SIMULAÇÃO ZL
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-neutral-600 font-normal mt-5 lg:mt-6 max-w-xl leading-relaxed order-3">
                  Cansado da baldeação lotada na Estação Guaianases da Linha 11-Coral ou dos juros pesados de loja na hora de financiar? No <strong>consórcio de moto em Guaianases</strong> você conquista sua 0km ou seminova sem entrada obrigatória e com compra livre.
                </p>

                <div className="grid grid-cols-2 gap-3 mt-6 pt-6 border-t border-neutral-200/80 w-full max-w-lg order-4">
                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/60 shadow-2xs">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-700 flex items-center justify-center shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-neutral-800">Sem Entrada Obrigatória</span>
                  </div>

                  <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-neutral-50 border border-neutral-200/60 shadow-2xs">
                    <div className="w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-700 flex items-center justify-center shrink-0">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-neutral-800">Regulado pelo BACEN</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3.5 mt-8 w-full sm:w-auto order-5">
                  <a
                    href="https://wa.me/5511952835361?text=Ol%C3%A1%21%20Vim%20pela%20p%C3%A1gina%20de%20Cons%C3%B3rcio%20de%20Moto%20em%20Guaianases%20da%20EG%20Cons%C3%B3rcios%20e%20gostaria%20de%20fazer%20uma%20simula%C3%A7%C3%A3o."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-extrabold uppercase tracking-wider text-white bg-neutral-950 hover:bg-neutral-900 rounded-2xl shadow-xl shadow-neutral-950/20 transition-all duration-200 transform hover:-translate-y-0.5 border border-neutral-800 group"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#25D366]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <svg className="w-4 h-4 fill-current text-[#25D366]" viewBox="0 0 24 24">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.102-.115.434-.506.549-.68.116-.173.232-.144.39-.086.159.058 1.011.477 1.184.564.173.087.289.13.332.202.043.073.043.419-.101.824z" />
                      </svg>
                    </div>
                    <span>Simular em Guaianases</span>
                  </a>
                </div>

              </div>

              {/* Imagem Desktop */}
              <div className="hidden lg:block lg:col-span-5">
                <div className="relative w-full aspect-[4/5] rounded-[2.5rem] p-2 bg-gradient-to-b from-neutral-200/60 via-neutral-100 to-neutral-200/40 shadow-2xl shadow-neutral-950/10">
                  <div className="relative w-full h-full rounded-[2rem] overflow-hidden group">
                    <img
                      src="/moto.jpg"
                      alt="Consórcio de Moto em Guaianases EG Consórcios"
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute top-3.5 right-3.5 px-3 py-1 rounded-lg bg-neutral-950/50 backdrop-blur-md border border-white/15 shadow-md text-white text-[10px] font-bold flex items-center gap-1.5">
                      <span className="text-emerald-400">★</span> GUAIANASES • ZL
                    </div>

                    <div className="absolute bottom-3.5 left-3.5 right-3.5 px-4 py-2.5 rounded-xl bg-white/75 backdrop-blur-md border border-white/50 shadow-lg flex items-center justify-between gap-3 transition-all duration-300 group-hover:bg-white/90">
                      <div className="min-w-0">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-800 block truncate">
                          Guaianases & Lajeado
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-neutral-950 block truncate">
                          Econômicas, Trail & Alta Cilindrada
                        </span>
                      </div>
                      <span className="shrink-0 text-[10px] font-black uppercase text-emerald-800 bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 rounded-lg">
                        ZERO JUROS
                      </span>
                    </div>

                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ========================================================
            HOW IT WORKS (CONSÓRCIO DE MOTO EM GUAIANASES)
           ======================================================== */}
        <section id="como-funciona" className="pt-10 sm:pt-12 pb-12 lg:pb-16 bg-white border-b border-neutral-200/80 relative overflow-hidden">
          <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 bg-emerald-100/30 rounded-full blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/70 shadow-2xs mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                  Passo a Passo da Moto Própria no Bairro
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950 leading-[1.15]">
                Como funciona o{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-800">
                  Consórcio de Moto em Guaianases
                </span>{" "}
                do início ao fim
              </h2>
              <p className="text-neutral-600 text-base sm:text-lg mt-4 font-normal max-w-xl mx-auto leading-relaxed">
                Sem juros escondidos e sem entrada pesada. Você entra no plano certo e retira sua moto pagando à vista.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              
              <div className="lg:col-span-5 order-2 lg:order-1">
                <div className="relative w-full max-w-md mx-auto aspect-square rounded-[2rem] p-1.5 bg-gradient-to-b from-neutral-200/70 to-neutral-200/30 shadow-xl group">
                  <div className="relative w-full h-full rounded-[1.7rem] overflow-hidden bg-neutral-950">
                    <img
                      src="/como-funciona-quadrada.jpg"
                      alt="Planejamento Estratégico no Consórcio de Moto em Guaianases"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/75 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-neutral-950/60 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-bold flex items-center gap-1.5 border border-white/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      CONSULTORIA DE MOTOS • GUAIANASES
                    </div>

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 p-2.5 sm:px-3.5 sm:py-2.5 rounded-xl bg-white/90 sm:bg-white/75 backdrop-blur-md border border-white/60 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-all duration-300 group-hover:bg-white/95">
                      <div className="min-w-0">
                        <span className="text-[9px] font-extrabold uppercase tracking-wider text-emerald-800 block">
                          Sorteio ou Lance na Zona Leste
                        </span>
                        <span className="text-[11px] sm:text-xs md:text-sm font-extrabold text-neutral-950 block leading-snug break-words">
                          Cartas de R$ 15 mil a R$ 120 mil
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 order-1 lg:order-2 space-y-7 relative">
                <div className="hidden sm:block absolute left-7 top-7 bottom-7 w-0.5 bg-gradient-to-b from-emerald-500 via-teal-500 to-neutral-200 -z-0" />

                {steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="relative flex items-start gap-5 sm:gap-6 group rounded-2xl p-3 -ml-3 sm:ml-0 transition-colors duration-200 hover:bg-neutral-50/80"
                  >
                    <div className="relative w-14 h-14 rounded-2xl bg-neutral-950 text-white flex items-center justify-center font-black text-lg shrink-0 shadow-lg border border-neutral-800 ring-4 ring-white group-hover:border-emerald-500/80 group-hover:scale-105 transition-all duration-300 z-10">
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

                <div className="pt-2 pl-0 sm:pl-20">
                  <a
                    href="https://wa.me/5511952835361?text=Ol%C3%A1%21%20Quero%20receber%20uma%20simula%C3%A7%C3%A3o%20de%20Cons%C3%B3rcio%20de%20Moto%20em%20Guaianases%20com%20parcelas%20leves."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-3 px-5 py-3 rounded-xl bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200/80 text-sm font-extrabold text-emerald-800 transition-all duration-200 group"
                  >
                    <span>Simular consórcio de moto em Guaianases</span>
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

        {/* ========================================================
            OUTRAS MODALIDADES (CROSS-LINKING ENTRE HUBS)
           ======================================================== */}
        <section id="modalidades" className="py-12 lg:py-16 bg-neutral-50/60 relative overflow-hidden border-b border-neutral-200/80">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-emerald-100/40 via-teal-50/20 to-transparent blur-3xl -z-10 pointer-events-none" />

          <div className="max-w-7xl mx-auto px-5 lg:px-10 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-12">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/70 shadow-2xs mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                  Outros Hubs Oficiais EG Consórcios
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950 leading-[1.15]">
                Além do{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-800">
                  Consórcio de Moto em Guaianases
                </span>
                , veja outras modalidades
              </h2>
              <p className="text-neutral-600 text-base sm:text-lg mt-4 max-w-xl mx-auto font-normal leading-relaxed">
                Conheça também nossas cartas de crédito para imóveis, automóveis e caminhões sem juros bancários.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-8">
              {otherHubs.map((hub, i) => (
                <Link
                  key={i}
                  href={hub.href}
                  className="group relative rounded-2xl sm:rounded-[2rem] p-1.5 bg-gradient-to-b from-neutral-200/70 to-neutral-200/30 shadow-lg overflow-hidden block"
                >
                  <div className="relative w-full aspect-[16/10] rounded-[13px] sm:rounded-[1.7rem] overflow-hidden bg-neutral-950">
                    <img
                      src={hub.image}
                      alt={`${hub.name} EG Consórcios`}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-neutral-950/55 backdrop-blur-md border border-white/15">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-200">
                        {hub.badge}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 px-3.5 py-2.5 rounded-xl bg-white/80 backdrop-blur-md border border-white/60 shadow-lg flex items-center justify-between gap-2 transition-all duration-300 group-hover:bg-white/95">
                      <div className="min-w-0">
                        <span className={`text-[9px] font-extrabold uppercase tracking-widest block truncate ${hub.accent}`}>
                          {hub.subtitle}
                        </span>
                        <h3 className="text-sm font-extrabold text-neutral-950 leading-tight truncate">
                          {hub.name} →
                        </h3>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================
            GUARANTEES & CTA (CONSÓRCIO DE MOTO EM GUAIANASES)
           ======================================================== */}
        <section id="vantagens" className="scroll-mt-24 py-12 lg:py-16 bg-white relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[450px] bg-gradient-to-tr from-emerald-100/30 via-teal-50/40 to-slate-100/30 blur-3xl pointer-events-none -z-10" />

          <div className="max-w-7xl mx-auto px-5 lg:px-10">
            <div className="text-center max-w-2xl mx-auto mb-10 lg:mb-12">
              <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-50/90 border border-emerald-200/70 shadow-2xs mb-4">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                  Vantagens em Guaianases e Lajeado
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-neutral-950 leading-[1.15]">
                Por que simular seu{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-800">
                  Consórcio de Moto em Guaianases
                </span>{" "}
                conosco
              </h2>
              <p className="text-neutral-600 text-base sm:text-lg mt-4 font-normal leading-relaxed">
                Comparamos grupos de verdade para moradores de Guaianases, Lajeado, Jardim Soares, Jardim Gianetti, Ferraz e Poá.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 mb-10 sm:mb-12">
              {guarantees.map((item, index) => (
                <div
                  key={index}
                  className="group relative p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white border border-neutral-200/80 hover:border-emerald-500/40 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-neutral-50 border border-neutral-200/60 flex items-center justify-center mb-3 sm:mb-4 group-hover:scale-105 transition-transform shrink-0">
                    {item.icon}
                  </div>
                  <h3 className="text-xs sm:text-base font-extrabold text-neutral-950 mb-1 sm:mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] sm:text-sm text-neutral-500 font-normal leading-relaxed mt-auto">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative max-w-4xl mx-auto rounded-3xl p-px bg-gradient-to-b from-white/20 via-neutral-700/40 to-neutral-800/10 shadow-xl shadow-neutral-950/15 overflow-hidden">
              <div className="relative rounded-[23px] bg-gradient-to-b from-neutral-900 to-neutral-950 px-5 py-7 sm:px-10 sm:py-10 text-center overflow-hidden">
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-80 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                <div className="absolute -bottom-16 right-10 w-60 h-28 bg-teal-500/10 rounded-full blur-2xl pointer-events-none" />

                <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4 backdrop-blur-xs">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-300">
                      Simulador de Consórcio de Moto • Guaianases
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl md:text-[1.75rem] font-bold text-white tracking-tight leading-snug">
                    Quer ver as parcelas de moto em Guaianases hoje?{" "}
                    <span className="text-neutral-300 font-normal">Mandamos tudo no WhatsApp.</span>
                  </h3>

                  <p className="text-neutral-400 text-xs sm:text-sm mt-2.5 font-normal max-w-md leading-relaxed">
                    Diga qual moto quer conquistar e enviamos o comparativo dos planos mais econômicos para Guaianases e Alto Tietê.
                  </p>

                  <div className="mt-6 w-full sm:w-auto">
                    <a
                      href="https://wa.me/5511952835361?text=Ol%C3%A1%21%20Vim%20pela%20p%C3%A1gina%20de%20Cons%C3%B3rcio%20de%20Moto%20em%20Guaianases%20e%20quero%20receber%20as%20tabelas%20atualizadas."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-neutral-950 bg-white hover:bg-neutral-100 rounded-full shadow-lg transition-all group"
                    >
                      <div className="w-6 h-6 text-[#25D366] shrink-0 group-hover:scale-110 transition-transform">
                        <svg className="w-full h-full fill-current" viewBox="0 0 24 24">
                          <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.007c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.861.174.086.275.072.376-.044.102-.115.434-.506.549-.68.116-.173.232-.144.39-.086.159.058 1.011.477 1.184.564.173.087.289.13.332.202.043.073.043.419-.101.824z" />
                        </svg>
                      </div>
                      <span>Simular em Guaianases</span>
                    </a>
                  </div>

                  <div className="mt-5 flex items-center justify-center gap-3 text-[11px] text-neutral-400 font-medium">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" />
                      Atendimento em Guaianases, Lajeado, Jardim Soares, Jardim Gianetti e Ferraz
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ========================================================
            FAQ SECTION (CONSÓRCIO DE MOTO EM GUAIANASES)
           ======================================================== */}
        <section id="faq" className="w-full py-12 md:py-16 px-5 lg:px-8 border-t border-neutral-200/80 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="mb-10 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50/90 border border-emerald-200/70 px-3 py-1 rounded-full inline-block mb-3.5 shadow-2xs">
                Dúvidas Frequentes • Guaianases (Zona Leste)
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-neutral-950 font-black tracking-tight leading-tight">
                Perguntas sobre{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                  Consórcio de Moto em Guaianases
                </span>
              </h2>
            </div>

            <div className="space-y-4">
              <details className="group rounded-2xl bg-white border border-neutral-200/80 p-5 sm:p-6 transition-all duration-200 hover:border-emerald-500/50 hover:shadow-md shadow-xs">
                <summary className="flex items-center justify-between cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-extrabold text-sm sm:text-base text-neutral-950 gap-4">
                  <span>Preciso dar entrada alta para começar um consórcio de moto em Guaianases?</span>
                  <div className="w-8 h-8 rounded-full border border-neutral-200/90 flex items-center justify-center bg-neutral-50 shrink-0 group-hover:bg-emerald-50 group-open:border-emerald-500 group-open:bg-emerald-50 transition-all">
                    <svg className="w-4 h-4 text-emerald-700 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>
                <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed mt-4 pt-4 border-t border-neutral-100">
                  Não precisa. No consórcio de moto em Guaianases você inicia pagando somente a primeira parcela mensal, sem entrada elevada de balcão como ocorre no financiamento de rua. Se juntar uma reserva depois, pode usá-la como lance para antecipar sua contemplação.
                </p>
              </details>

              <details className="group rounded-2xl bg-white border border-neutral-200/80 p-5 sm:p-6 transition-all duration-200 hover:border-emerald-500/50 hover:shadow-md shadow-xs">
                <summary className="flex items-center justify-between cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-extrabold text-sm sm:text-base text-neutral-950 gap-4">
                  <span>Onde a carta contemplada do consórcio de moto em Guaianases é aceita para compra?</span>
                  <div className="w-8 h-8 rounded-full border border-neutral-200/90 flex items-center justify-center bg-neutral-50 shrink-0 group-hover:bg-emerald-50 group-open:border-emerald-500 group-open:bg-emerald-50 transition-all">
                    <svg className="w-4 h-4 text-emerald-700 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>
                <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed mt-4 pt-4 border-t border-neutral-100">
                  Você tem liberdade total de marca e vendedor. O crédito do consórcio de moto em Guaianases compra moto 0km ou seminova em concessionárias Honda, Yamaha, Royal Enfield, Kawasaki, Triumph e multimarcas em Itaquera, São Miguel Paulista, Ferraz de Vasconcelos, Poá, Suzano, Guarulhos ou direto com vendedor particular.
                </p>
              </details>

              <details className="group rounded-2xl bg-white border border-neutral-200/80 p-5 sm:p-6 transition-all duration-200 hover:border-emerald-500/50 hover:shadow-md shadow-xs">
                <summary className="flex items-center justify-between cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden font-extrabold text-sm sm:text-base text-neutral-950 gap-4">
                  <span>O consórcio de moto em Guaianases tem lance fixo e lance embutido?</span>
                  <div className="w-8 h-8 rounded-full border border-neutral-200/90 flex items-center justify-center bg-neutral-50 shrink-0 group-hover:bg-emerald-50 group-open:border-emerald-500 group-open:bg-emerald-50 transition-all">
                    <svg className="w-4 h-4 text-emerald-700 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </summary>
                <p className="text-xs sm:text-sm text-neutral-600 font-normal leading-relaxed mt-4 pt-4 border-t border-neutral-100">
                  Sim! Além dos sorteios mensais pela Loteria Federal, trabalhamos com grupos que aceitam lance livre com recursos próprios, lance fixo e lance embutido (quando parte da própria carta de crédito é usada para ofertar lance sem comprometer toda a sua economia).
                </p>
              </details>
            </div>
          </div>
        </section>

        {/* ========================================================
            TESE DE AUTORIDADE (12 PILARES - CONSÓRCIO DE MOTO EM GUAIANASES)
           ======================================================== */}
        <section id="tese-autoridade" className="w-full max-w-7xl mx-auto pt-8 pb-10 px-4 md:px-6 relative z-10 text-left">
          <details className="group w-full text-left">
            <summary className="w-full cursor-pointer py-1 select-none list-none [&::-webkit-details-marker]:hidden block text-left">
              <div className="w-full flex flex-col items-start text-left">
                <span className="text-[10px] md:text-xs text-emerald-700 font-bold uppercase tracking-widest block mb-2 text-left">
                  Metodologia Exclusiva • EG Consórcios Guaianases
                </span>

                <div className="flex items-center gap-4 text-left">
                  <h2 className="text-2xl md:text-4xl text-neutral-900 font-extrabold uppercase tracking-tight leading-tight text-left">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">
                      Consórcio de Moto em Guaianases
                    </span>
                  </h2>

                  <div className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center bg-white shadow-sm group-hover:border-emerald-500 transition-all shrink-0">
                    <svg className="w-5 h-5 text-emerald-600 transition-transform duration-500 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>
            </summary>

            <div className="grid grid-rows-[0fr] group-open:grid-rows-[1fr] transition-[grid-template-rows] duration-700 ease-in-out">
              <div className="overflow-hidden">
                <div className="py-8 text-neutral-700 text-sm md:text-base leading-relaxed text-justify font-normal border-t border-neutral-200 mt-4">
                  <p className="mb-8 text-neutral-800">
                    Tradicional polo comercial da Zona Leste e ponto-chave da baldeação da Linha 11-Coral, <strong>Guaianases</strong> liga diariamente milhares de trabalhadores entre o centro da capital, Itaquera, Itaim Paulista e o Alto Tietê. Conheça os 12 pilares da <strong>EG Consórcios</strong> para estruturar seu <strong>consórcio de moto em Guaianases</strong>:
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
                    
                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        1. Consórcio de Moto em Guaianases Para Fugir da Baldeação da Linha 11-Coral
                      </h3>
                      <p className="text-neutral-600">
                        Quem troca todo dia de trem na Estação Guaianases rumo ao Expresso Leste (Tatuapé, Brás e Luz) ou segue para Ferraz, Poá e Suzano sabe o cansaço dos vagões cheios nos horários de pico. Uma 125cc ou 160cc pelo <strong>consórcio de moto em Guaianases</strong> corta o tempo perdido na plataforma e devolve liberdade ao seu dia.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        2. Consórcio de Moto em Guaianases Na Conexão Salvador Gianetti e Av. Nordestina
                      </h3>
                      <p className="text-neutral-600">
                        O comércio movimentado da Rua Salvador Gianetti, da Av. Nordestina, da Av. Professor João Batista Conti e da Estrada do Lajeado Velho trava carros e ônibus com frequência. Com o <strong>consórcio de moto em Guaianases</strong>, você se desloca rápido entre bairros gastando uma fração do combustível mensal.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        3. Consórcio de Moto em Guaianases Para Quem Cruza Rumo ao Alto Tietê
                      </h3>
                      <p className="text-neutral-600">
                        A ligação direta pela Estrada de Poá e pelas divisas com Ferraz de Vasconcelos, Poá e Suzano faz muita gente atravessar de uma cidade para outra todo dia para trabalhar. Ter moto própria planejada pelo <strong>consórcio de moto em Guaianases</strong> encurta essas viagens sem depender de transporte intermunicipal caro.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        4. Consórcio de Moto em Guaianases Para Entregadores e Aplicativos na Região
                      </h3>
                      <p className="text-neutral-600">
                        Entre o Mercado Municipal, Lajeado, Itaim Paulista, José Bonifácio e Itaquera, a demanda por entregas de comida e encomendas não para. Em vez de pagar aluguel semanal para terceiros, o <strong>consórcio de moto em Guaianases</strong> transforma seu esforço diário numa motocicleta quitada no seu nome.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        5. Consórcio de Moto em Guaianases Para Profissionais do Hospital Geral e Turnos Noturnos
                      </h3>
                      <p className="text-neutral-600">
                        Equipes da saúde do Hospital Geral de Guaianases, segurança, logística e comércio que entram muito cedo ou saem tarde sofrem com a pouca circulação de ônibus fora do pico. A independência conquistada pelo <strong>consórcio de moto em Guaianases</strong> traz pontualidade e tranquilidade no trajeto diário.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        6. Consórcio de Moto em Guaianases Sem Entrada Pesada e Sem Juros de Carnê
                      </h3>
                      <p className="text-neutral-600">
                        Nos financiamentos de rua, os juros compostos podem encarecer tanto o contrato que você quase paga duas motos pelo preço de uma. No <strong>consórcio de moto em Guaianases</strong>, você entra com apenas a primeira mensalidade e paga somente a taxa administrativa diluída com transparência total.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        7. Consórcio de Moto em Guaianases Para Motos 0km, Trail ou Seminovas
                      </h3>
                      <p className="text-neutral-600">
                        Tanto quem procura zero quilômetro econômica quanto quem prefere uma trail 160cc/250cc/300cc ou usada bem conservada pode usar o <strong>consórcio de moto em Guaianases</strong>. A carta contempla os dois perfis, exigindo apenas documentação regular e enquadramento simples de ano.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        8. Consórcio de Moto em Guaianases Com Compra à Vista em Qualquer Loja
                      </h3>
                      <p className="text-neutral-600">
                        A carta contemplada não prende você a uma concessionária única. Com o <strong>consórcio de moto em Guaianases</strong>, você pesquisa preço em Honda, Yamaha, Royal Enfield, Kawasaki, Triumph ou particulares em Itaquera, São Miguel, Ferraz, Poá ou Suzano — sempre pagando à vista para arrancar desconto.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        9. Consórcio de Moto em Guaianases Com Lance Livre, Fixo e Embutido
                      </h3>
                      <p className="text-neutral-600">
                        Antes de você assinar a proposta, olhamos o histórico recente das assembleias para escapar de grupos lentos. Assim o <strong>consórcio de moto em Guaianases</strong> combina sorteio mensal pela Loteria Federal, lance livre próprio, lance fixo ou lance embutido retirado da própria carta.
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        10. Consórcio de Moto em Guaianases Para Comércios e Frotas de Bairro
                      </h3>
                      <p className="text-neutral-600">
                        Pizzarias, farmácias, oficinas e distribuidoras do Jardim Soares, Jardim Gianetti, Vila Princesa Isabel e Parque Guaianases renovam entregas pelo <strong>consórcio de moto em Guaianases</strong> sem sufocar o caixa. Para carros ou caminhões, estruturamos também{" "}
                        <Link href="/consorcio-de-carro/" className="text-emerald-700 font-bold hover:underline">
                          consórcio de carro
                        </Link>{" "}
                        e{" "}
                        <Link href="/consorcio-de-caminhao/" className="text-emerald-700 font-bold hover:underline">
                          consórcio de caminhão
                        </Link>
                        .
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        11. Consórcio de Moto em Guaianases Auditado Pelo BACEN e EG Empório Digital
                      </h3>
                      <p className="text-neutral-600">
                        Todos os planos indicados no <strong>consórcio de moto em Guaianases</strong> seguem a Lei nº 11.795/2008 em administradoras autorizadas pelo Banco Central, sob governança técnica da <em>EG Empório Digital</em>. Quem comprova essa segurança costuma dar o próximo passo no{" "}
                        <Link href="/consorcio-de-imoveis/" className="text-emerald-700 font-bold hover:underline">
                          consórcio de imóveis
                        </Link>
                        .
                      </p>
                    </div>

                    <div>
                      <h3 className="text-neutral-900 font-bold uppercase text-base md:text-lg mb-3 border-l-4 border-emerald-500 pl-4">
                        12. Como Simular e Contratar seu Consórcio de Moto em Guaianases Hoje
                      </h3>
                      <p className="text-neutral-600">
                        Veja também nosso panorama geral da capital em{" "}
                        <Link href="/consorcio-de-moto/sao-paulo/" className="text-emerald-700 font-bold hover:underline">
                          consórcio de moto em São Paulo
                        </Link>
                        , acesse nossa página nacional de{" "}
                        <Link href="/consorcio-de-moto/" className="text-emerald-700 font-bold hover:underline">
                          consórcio de moto
                        </Link>{" "}
                        ou volte à{" "}
                        <Link href="/" className="text-emerald-700 font-bold hover:underline">
                          página inicial da EG Consórcios
                        </Link>{" "}
                        para falar direto com nossa equipe no WhatsApp.
                      </p>
                    </div>

                  </div>

                  <p className="mt-8 border-l-4 border-emerald-500 pl-4 italic text-neutral-500 text-xs md:text-sm">
                    Aviso de Transparência: A EG Consórcios atua sob governança técnica da EG Empório Digital, conectando clientes às principais administradoras de consórcios devidamente autorizadas pelo Banco Central do Brasil. Se você mora ou empreende em Guaianases e também busca soluções sem juros para automóveis, imóveis ou veículos pesados, conheça nossos hubs nacionais dedicados de{" "}
                    <Link href="/consorcio-de-carro/" className="text-emerald-700 font-semibold hover:underline">
                      consórcio de carro
                    </Link>
                    ,{" "}
                    <Link href="/consorcio-de-imoveis/" className="text-emerald-700 font-semibold hover:underline">
                      consórcio de imóveis
                    </Link>{" "}
                    e{" "}
                    <Link href="/consorcio-de-caminhao/" className="text-emerald-700 font-semibold hover:underline">
                      consórcio de caminhão
                    </Link>
                    .
                  </p>
                </div>
              </div>
            </div>
          </details>
        </section>

      </main>

      <Footer />
    </div>
  );
}