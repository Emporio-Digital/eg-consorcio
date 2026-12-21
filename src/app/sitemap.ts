import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://egconsorcio.com.br";
  const lastModified = new Date("2026-05-02T00:00:00.000Z");

  return [
    // =========================================================================
    // PÁGINA INICIAL
    // =========================================================================
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // =========================================================================
    // HUBS NACIONAIS (4 MODALIDADES)
    // =========================================================================
    {
      url: `${baseUrl}/consorcio-de-imoveis/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/consorcio-de-caminhao/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    // =========================================================================
    // SEO LOCAL • SÃO PAULO (CAPITAL & GRANDE SP)
    // =========================================================================
    {
      url: `${baseUrl}/consorcio-de-imoveis/sao-paulo/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/sao-paulo/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/sao-paulo/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/consorcio-de-caminhao/sao-paulo/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    // =========================================================================
    // SEO LOCAL • TATUAPÉ (ZONA LESTE - SP)
    // =========================================================================
    {
      url: `${baseUrl}/consorcio-de-imoveis/tatuape/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/tatuape/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/tatuape/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-caminhao/tatuape/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}