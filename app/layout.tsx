import type { Metadata } from "next"
import "./globals.css"
import LayoutShell from "@/components/layout/LayoutShell"
import { WishlistProvider } from "@/context/WishlistContext"
import { CompareProvider } from "@/context/CompareContext"
import { CurrencyProvider } from "@/context/CurrencyContext"
import { WhatsAppProvider } from "@/context/WhatsAppContext"
import { SiteSettings } from "@/lib/types"
import { unstable_cache } from "next/cache"
import ToastProvider from "@/components/ui/ToastProvider"
import { query } from "@/lib/mysql"

const DEFAULT_COMPANY_NAME = "Azytion GemTrade"
const DEFAULT_TAGLINE = "Global Gemstone Marketplace"
const DEFAULT_META_DESCRIPTION = "Azytion GemTrade – The premier global marketplace for certified investment-grade gemstones. Explore unheated Ceylon sapphires, Mogok rubies, Muzo emeralds, and rare collector gems. List your gemstone free during our global launch."

const DEFAULT_SETTINGS_OBJ: SiteSettings = {
  companyName: DEFAULT_COMPANY_NAME,
  tagline: DEFAULT_TAGLINE,
  address: "World Trade Center, Colombo, Sri Lanka • Global Gem Trade Exchange",
  email: "azytionlk@gmail.com",
  website: "www.azytiongemtrade.com",
  telephone: "+94 72 3344 070",
  mobile: "+94 75 533 1445",
  whatsapp: "94723344070",
  businessHours: {
    weekdays: "24/7 Global Broker Desk (Mon – Fri)",
    saturday: "Saturday: 9:00 AM – 6:00 PM GMT",
    sunday: "Sunday: Private Vault Inspection by Appointment",
  },
  heroTitle: "The World's Trusted Gateway for Certified Gemstones",
  heroSubtitle: "Direct marketplace connecting premier gemstone dealers, artisanal miners, and master lapidaries with global collectors and jewelry houses.",
  aboutText: "Azytion GemTrade is an international luxury gemstone exchange and concierge marketplace providing authenticated provenance, GIA/Gübelin lab certification verification, insured escrow handling, and worldwide armored logistics.",
  metaDescription: DEFAULT_META_DESCRIPTION,
}

// Server-side cache: reads DB directly, cached for 60 s with Next.js unstable_cache
const fetchSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    try {
      const rows = await query("SELECT `key`, `value` FROM site_settings") as any[]
      const map: Record<string, any> = { ...DEFAULT_SETTINGS_OBJ }
      for (const row of rows) {
        try { map[row.key] = JSON.parse(row.value) } catch { map[row.key] = row.value }
      }
      // Guarantee companyName and contact info are always Azytion GemTrade
      if (!map.companyName || map.companyName.includes("Ocean")) {
        map.companyName = DEFAULT_COMPANY_NAME;
      }
      map.email = "azytionlk@gmail.com";
      map.telephone = "+94 72 3344 070";
      map.mobile = "+94 75 533 1445";
      map.whatsapp = "94723344070";
      return map as SiteSettings
    } catch {
      return DEFAULT_SETTINGS_OBJ
    }
  },
  ["site-settings"],
  { revalidate: 60, tags: ["site-settings"] }
)

export async function generateMetadata(): Promise<Metadata> {
  const settings = await fetchSettings()
  const companyName = settings.companyName || DEFAULT_COMPANY_NAME
  const metaDescription = settings.metaDescription || DEFAULT_META_DESCRIPTION

  return {
    metadataBase: new URL("https://azytiongemtrade.com"),
    title: {
      default: `${companyName} | Global Gemstone Marketplace & Certified Gem Exchange`,
      template: `%s | ${companyName}`,
    },
    description: metaDescription,
    keywords: [
      "Gemstone marketplace",
      "Buy certified sapphires online",
      "Unheated Ceylon Sapphire",
      "Burmese pigeon blood ruby",
      "Colombian Muzo emerald",
      "Mahenge neon spinel",
      "GIA certified gemstones",
      "Sell gemstones global marketplace",
      "Precious gem dealer portal",
      "Investment grade loose gems",
      "Azytion GemTrade",
      "Padparadscha sapphire auction",
    ],
    authors: [{ name: companyName, url: "https://azytiongemtrade.com" }],
    creator: companyName,
    publisher: companyName,
    formatDetection: {
      email: true,
      address: true,
      telephone: true,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: "https://azytiongemtrade.com",
      siteName: companyName,
      title: `${companyName} – Global Gemstone Marketplace`,
      description: metaDescription,
      images: [
        {
          url: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
          width: 1200,
          height: 630,
          alt: `${companyName} – Certified Gemstones from Global Origins`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${companyName} – Global Gemstone Marketplace`,
      description: metaDescription,
      images: ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85"],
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
    alternates: { canonical: "https://azytiongemtrade.com" },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/azytion-logo.png", type: "image/png", sizes: "192x192" },
      ],
      apple: [{ url: "/azytion-logo.png", sizes: "180x180", type: "image/png" }],
      shortcut: "/favicon.ico",
    },
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const settings = await fetchSettings()
  const companyName = settings.companyName || DEFAULT_COMPANY_NAME

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "JewelryStore",
    "@id": "https://azytiongemtrade.com/#marketplace",
    name: companyName,
    description: settings.metaDescription || DEFAULT_META_DESCRIPTION,
    url: "https://azytiongemtrade.com",
    telephone: settings.telephone || "+94 72 3344 070",
    email: settings.email || "azytionlk@gmail.com",
    priceRange: "$$$$",
    currenciesAccepted: "USD, EUR, GBP, LKR",
    paymentAccepted: "Escrow, Wire Transfer, Crypto USDT, Letter of Credit",
    address: {
      "@type": "PostalAddress",
      streetAddress: "World Trade Center, Echelon Square",
      addressLocality: "Colombo",
      addressCountry: "LK",
    },
  }

  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-white text-[#0F172A]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ToastProvider />
        <CurrencyProvider>
          <WishlistProvider>
            <CompareProvider>
              <WhatsAppProvider>
                <LayoutShell>
                  {children}
                </LayoutShell>
              </WhatsAppProvider>
            </CompareProvider>
          </WishlistProvider>
        </CurrencyProvider>
      </body>
    </html>
  )
}

