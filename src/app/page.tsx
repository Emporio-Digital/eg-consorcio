import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Categories from "@/components/Categories";
import GuaranteesCTA from "@/components/GuaranteesCTA";
import FAQ from "@/components/FAQ";
import AuthorityPillars from "@/components/AuthorityPillars";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    absolute: "EG Consórcios | Simulação de Consórcio Sem Juros em Todo o Brasil",
  },
  description:
    "Simule seu consórcio de imóveis, carros, motos e caminhões sem juros abusivos. Consultoria especializada com cartas das principais administradoras autorizadas pelo Banco Central.",
  alternates: {
    canonical: "https://egconsorcio.com.br/",
  },
};

const homeFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://egconsorcio.com.br/#faq",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Como funciona a simulação e contratação de um consórcio na EG Consórcios?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Você informa pelo WhatsApp o valor da carta de crédito desejada e a parcela ideal para o seu orçamento. Nossa equipe compara grupos das principais administradoras autorizadas pelo Banco Central e apresenta o plano com menor taxa e maior chance de contemplação."
      }
    },
    {
      "@type": "Question",
      "name": "O consórcio realmente não tem juros como o financiamento bancário?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sim. Diferente do financiamento tradicional que cobra juros compostos elevados, o consórcio possui apenas uma taxa de administração diluída no prazo, gerando uma economia que pode superar 40% a 50% no valor final do bem."
      }
    },
    {
      "@type": "Question",
      "name": "Como posso ser contemplado mais rápido no meu consórcio?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Além dos sorteios mensais pela Loteria Federal, você pode ofertar lances (com recursos próprios, lance embutido da própria carta ou uso do FGTS para imóveis) em grupos selecionados com histórico favorável de contemplação."
      }
    }
  ]
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#fafafa] flex flex-col text-neutral-900 selection:bg-emerald-600 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />

      <Navbar />

      <main className="flex-1 flex flex-col">
        <Hero />
        <HowItWorks />
        <Categories />
        <GuaranteesCTA />
        <FAQ />
        <AuthorityPillars />
      </main>

      <Footer />
    </div>
  );
}