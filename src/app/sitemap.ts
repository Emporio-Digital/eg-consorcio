import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://egconsorcio.com.br";
  const lastModified = new Date("2026-12-27T00:00:00.000Z");
  const lastModifiedImoveis = new Date("2026-12-27T00:00:00.000Z");
  const lastModifiedCarro = new Date("2027-01-01T00:00:00.000Z");
  const lastModifiedMoto = new Date("2026-12-30T00:00:00.000Z");
  const lastModifiedCaminhao = new Date("2026-12-27T00:00:00.000Z");

  return [
    // =========================================================================
    // PÁGINAS ESTÁTICAS PRINCIPAIS
    // =========================================================================
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },

    // =========================================================================
    // PROJETO CONSÓRCIO DE IMÓVEIS (HUB & SEO LOCAL)
    // =========================================================================
    // Hub Principal
    {
      url: `${baseUrl}/consorcio-de-imoveis/`,
      lastModified: lastModifiedImoveis,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // Páginas de Cidades/Bairros
    {
      url: `${baseUrl}/consorcio-de-imoveis/sao-paulo/`,
      lastModified: lastModifiedImoveis,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-imoveis/tatuape/`,
      lastModified: lastModifiedImoveis,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // =========================================================================
    // PROJETO CONSÓRCIO DE CARRO (HUB & SEO LOCAL)
    // =========================================================================
    // Hub Principal
    {
      url: `${baseUrl}/consorcio-de-carro/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // Páginas de Cidades/Bairros
    {
      url: `${baseUrl}/consorcio-de-carro/sao-paulo/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/tatuape/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/campinas/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/guarulhos/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/mogi-das-cruzes/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/osasco/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/itaquera/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/jardim-imperador/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/mooca/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/penha/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/teotonio-vilela/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-carro/vila-prudente/`,
      lastModified: lastModifiedCarro,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // =========================================================================
    // PROJETO CONSÓRCIO DE MOTO (HUB & SEO LOCAL)
    // =========================================================================
    // Hub Principal
    {
      url: `${baseUrl}/consorcio-de-moto/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // Páginas de Cidades/Bairros
    {
      url: `${baseUrl}/consorcio-de-moto/sao-paulo/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/tatuape/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/campinas/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/guarulhos/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/mogi-das-cruzes/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/osasco/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/itaquera/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/jardim-imperador/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/mooca/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/penha/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/teotonio-vilela/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/vila-prudente/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/santo-andre/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/sao-bernardo-do-campo/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/sao-caetano-do-sul/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/ipiranga/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/ribeirao-preto/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/capao-redondo/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/grajau/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/jardim-angela/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/cidade-tiradentes/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-moto/guaianases/`,
      lastModified: lastModifiedMoto,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    // =========================================================================
    // PROJETO CONSÓRCIO DE CAMINHÃO (HUB & SEO LOCAL)
    // =========================================================================
    // Hub Principal
    {
      url: `${baseUrl}/consorcio-de-caminhao/`,
      lastModified: lastModifiedCaminhao,
      changeFrequency: "weekly",
      priority: 0.95,
    },
    // Páginas de Cidades/Bairros
    {
      url: `${baseUrl}/consorcio-de-caminhao/sao-paulo/`,
      lastModified: lastModifiedCaminhao,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/consorcio-de-caminhao/tatuape/`,
      lastModified: lastModifiedCaminhao,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}