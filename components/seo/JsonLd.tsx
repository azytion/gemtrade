interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: "Azytion GemTrade",
    description:
      "Global Gemstone Marketplace connecting certified miners, lapidaries, and fine gem dealers with international collectors and jewelry houses.",
    url: "https://azytiongemtrade.com",
    logo: "https://azytiongemtrade.com/logo.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: "World Trade Center, Echelon Square",
      addressLocality: "Colombo",
      addressRegion: "Western Province",
      addressCountry: "LK",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+94112345678",
      contactType: "concierge trade desk",
      availableLanguage: ["English", "French", "German", "Sinhala", "Tamil"],
    },
  };
}

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    name: "Azytion GemTrade",
    description: "International Gemological Marketplace & Custody Exchange",
    url: "https://azytiongemtrade.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "World Trade Center, Echelon Square",
      addressLocality: "Colombo",
      addressCountry: "LK",
    },
    priceRange: "$$$$",
    currenciesAccepted: "USD, EUR, GBP, LKR",
    paymentAccepted: "Escrow, Wire Transfer, Crypto USDT",
  };
}
