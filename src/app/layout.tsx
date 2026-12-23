import type { Metadata } from "next";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

// 1. CONFIGURAÇÃO OFICIAL DE METADADOS (NEXT.JS APP ROUTER)
export const metadata: Metadata = {
  metadataBase: new URL("https://egconsorcio.com.br"),
  title: {
    default: "EG Consórcios | Simulação de Consórcio Sem Juros em Todo o Brasil",
    template: "%s | EG Consórcios",
  },
  description:
    "Consultoria especializada em consórcio de imóveis, carros, motos e caminhões. Simulação gratuita com cartas das principais administradoras autorizadas pelo Banco Central.",
  applicationName: "EG Consórcios",
  icons: {
    icon: [
      { url: "/logo.png", sizes: "800x800", type: "image/png" },
      { url: "/logo.png", sizes: "192x192", type: "image/png" },
      { url: "/logo.png", sizes: "48x48", type: "image/png" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  alternates: {
    canonical: "https://egconsorcio.com.br/",
  },
  openGraph: {
    title: "EG Consórcios | Consórcio Sem Juros e Compra Planejada Segura",
    description:
      "Economize até 50% frente ao financiamento bancário. Simule seu consórcio de imóveis, carros, motos e pesados com atendimento direto.",
    url: "https://egconsorcio.com.br/",
    siteName: "EG Consórcios",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "https://egconsorcio.com.br/logo.png",
        width: 800,
        height: 800,
        alt: "EG Consórcios - Consultoria Especializada em Consórcios",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EG Consórcios | Simulação de Consórcio Sem Juros",
    description:
      "Consórcio de imóveis, carros, motos e caminhões com atendimento consultivo e cartas autorizadas pelo Banco Central.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const MAPS_URL =
  "https://www.google.com/maps/place/EG+Emp%C3%B3rio+Digital/@-13.3685689,-73.1791875,4z/data=!3m1!4b1!4m6!3m5!1s0x45f5bf76cf980ba3:0x766b41d2a2e33a54!8m2!3d-14.4095262!4d-51.31668!16s%2Fg%2F11z518kqrq?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D";

// 2. GRAFO SEMÂNTICO JSON-LD (AMARRAÇÃO GOOGLE + HIERARQUIA EG EMPÓRIO DIGITAL)
const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://egconsorcio.com.br/#website",
      "url": "https://egconsorcio.com.br/",
      "name": "EG Consórcios",
      "alternateName": "EG Consórcio",
      "inLanguage": "pt-BR",
      "publisher": {
        "@id": "https://egconsorcio.com.br/#business"
      }
    },
    {
      "@type": "FinancialService",
      "@id": "https://egconsorcio.com.br/#business",
      "name": "EG Consórcios",
      "url": "https://egconsorcio.com.br/",
      "image": "https://egconsorcio.com.br/logo.png",
      "logo": "https://egconsorcio.com.br/logo.png",
      "telephone": "+5511952835361",
      "priceRange": "$$",
      "hasMap": MAPS_URL,
      "sameAs": [MAPS_URL],
      "description":
        "EG Consórcios: assessoria especializada em simulação e contratação de consórcio de imóveis, carros, motos e caminhões sem juros, com cartas das principais administradoras fiscalizadas pelo Banco Central.",
      "inLanguage": "pt-BR",
      "parentOrganization": {
        "@id": "https://egemporiodigital.com.br/#organization"
      },
      "areaServed": {
        "@type": "Country",
        "name": "Brasil"
      }
    },
    {
      "@type": "WebDesignCompany",
      "@id": "https://egemporiodigital.com.br/#organization",
      "name": "EG Empório Digital",
      "url": "https://egemporiodigital.com.br",
      "logo": {
        "@type": "ImageObject",
        "@id": "https://egemporiodigital.com.br/#logo",
        "url": "https://egemporiodigital.com.br/assets/images/logo.png",
        "caption": "EG Empório Digital"
      },
      "telephone": "+5511916053292",
      "taxID": "67.096.896/0001-25",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "São Paulo",
        "addressRegion": "SP",
        "addressCountry": "BR"
      },
      "sameAs": [
        MAPS_URL,
        "https://www.instagram.com/eg.emporio.digital/",
        "https://egkairos.com.br",
        "https://horizon.egemporiodigital.com.br"
      ]
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
      </head>
      <body>
        {children}

        {/* BOTÃO FLUTUANTE WHATSAPP EG OFICIAL */}
        <WhatsAppFloat />
      </body>
    </html>
  );
}