const WHATSAPP_NUMBER = "5511952835361";

const HUB_NAMES: Record<string, string> = {
  "consorcio-de-imoveis": "Consórcio de Imóveis",
  "consorcio-de-carro": "Consórcio de Carro",
  "consorcio-de-moto": "Consórcio de Moto",
  "consorcio-de-caminhao": "Consórcio de Caminhão",
};

const LOCATION_NAMES: Record<string, string> = {
  "sao-paulo": "São Paulo",
  "tatuape": "Tatuapé",
};

function formatSlug(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function getWhatsAppUrl(pathname: string | null): string {
  const segments = (pathname ?? "").split("/").filter(Boolean);
  const hubSlug = segments[0];
  const locationSlug = segments[1];

  let message =
    "Olá! Vim pelo site da EG Consórcios e gostaria de fazer uma simulação.";

  if (hubSlug && HUB_NAMES[hubSlug]) {
    const hubName = HUB_NAMES[hubSlug];

    if (locationSlug) {
      const locationName =
        LOCATION_NAMES[locationSlug] ?? formatSlug(locationSlug);
      message = `Olá! Vim pela página de ${hubName} - ${locationName} da EG Consórcios e gostaria de fazer uma simulação.`;
    } else {
      message = `Olá! Vim pela página de ${hubName} da EG Consórcios e gostaria de fazer uma simulação.`;
    }
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}