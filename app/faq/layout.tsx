import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) | Azytion GemTrade",
  description:
    "Find answers to common questions about Ceylon sapphire authentication, certified gemstones, international insured shipping, escrow payments, and selling with Azytion GemTrade.",
  keywords: [
    "Gemstone FAQ",
    "Ceylon Sapphire certification",
    "GIA certified gemstones",
    "Sri Lanka gemstone export",
    "GemTrade escrow process",
    "Natural untreated sapphires",
  ],
  alternates: { canonical: "https://azytiongemtrade.com/faq" },
  openGraph: {
    title: "Frequently Asked Questions (FAQ) | Azytion GemTrade",
    description:
      "Frequently asked questions regarding lab-certified Ceylon sapphires, rubies, spinels, insured global transit, and authentication protocols.",
    url: "https://azytiongemtrade.com/faq",
    siteName: "Azytion GemTrade",
    images: [{ url: "https://azytiongemtrade.com/azytion-logo.png", alt: "Azytion GemTrade FAQ" }],
  },
};

const faqs = [
  {
    question: "Are all gemstones on Azytion GemTrade 100% natural and certified?",
    answer: "Yes. Every single gemstone listed on Azytion GemTrade undergoes thorough gemological verification. Each stone is accompanied by recognized laboratory certificates (such as GIA, GRS, Gübelin, SSEF, or certified National Gem & Jewellery Authority reports) verifying carat weight, color grade, origin, and thermal treatment status.",
  },
  {
    question: "How do you guarantee Ceylon origin?",
    answer: "Our Ceylon sapphires and fine gems are sourced directly from verified mining syndicates and master cutters in Ratnapura, Elahera, and Pelmadulla. Origin determination is independently verified using spectroscopic analysis and microscopic inclusion profiling by world-class gemological laboratories.",
  },
  {
    question: "How does international shipping and insurance work?",
    answer: "We offer worldwide insured transit through specialized secure armored carriers including Brinks, Malca-Amit, and FedEx International Priority Secured. Shipments are 100% insured for their full declared appraisal value from dispatch until physical handover and signature verification.",
  },
  {
    question: "Can I inspect a gemstone in person before finalizing purchase?",
    answer: "Yes. We arrange private viewing appointments at our primary offices at the World Trade Center in Colombo, Sri Lanka, as well as partner private vault facilities in Dubai and Singapore for investment-grade stones upon pre-qualification.",
  },
  {
    question: "What payment methods and escrow options are supported?",
    answer: "We accept verified international wire transfers (SWIFT/IBAN), accredited bank drafts, and secure multi-sign escrow arrangements for high-value transactions to ensure complete buyer and seller protection.",
  },
  {
    question: "How can I sell my certified gemstones through Azytion GemTrade?",
    answer: "You can apply via our 'Sell Gemstones' portal. You will submit your lab certification report number, high-resolution photography/360-degree video, and gemological specifications. Our curation board evaluates submissions within 24 to 48 hours.",
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 7-day inspection period upon receipt of the gemstone. If the gemstone does not match the accompanying certificate specifications or condition report, you may initiate a return for a full refund through our secured logistics network.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer,
    },
  })),
};

export default function FAQLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {children}
    </>
  );
}
