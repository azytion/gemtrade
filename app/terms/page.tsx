import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Azytion GemTrade",
  description: "Terms of Service for Azytion GemTrade — the premier global marketplace for certified investment-grade gemstones.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#060F1A]">
      <div className="bg-gradient-to-br from-[#0B192C] to-[#060F1A] text-white py-20 relative overflow-hidden border-b border-gold/10">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(197,158,63,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(197,158,63,0.6) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="font-serif text-4xl font-bold tracking-tight text-white">Terms of Service</h1>
          <p className="text-gold mt-2 font-medium text-sm">Last updated: October 2026</p>
        </div>
      </div>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#0B192C] rounded-2xl border border-slate-800 p-8 space-y-8">
          <section>
            <h2 className="font-serif text-xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              By accessing and using the Azytion GemTrade website and marketplace platform, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-xl font-bold text-white mb-3">2. Marketplace Services</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              Azytion GemTrade operates as an international gemstone marketplace connecting certified sellers and verified buyers. All gemstone lot listings are subject to verification. We provide authenticated provenance documentation, GIA/Gübelin lab certification verification, insured escrow handling, and worldwide armored logistics facilitation.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-xl font-bold text-white mb-3">3. Product Information & Certifications</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              All gemstone information, specifications, certifications, and images are provided for informational purposes. Certified laboratory reports (GIA, Gübelin, GRS, SSEF, Lotus Gemology) are referenced as provided by sellers. Buyers are encouraged to perform independent laboratory verification. Prices and availability are subject to change without notice.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-xl font-bold text-white mb-3">4. Intellectual Property</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              All content on this website, including text, gemstone images, logos, trade descriptions, and marketplace data, is the intellectual property of Azytion GemTrade or its licensed content providers and is protected by applicable intellectual property laws.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-xl font-bold text-white mb-3">5. Confidentiality & Privacy</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              All buyer and seller information, transaction details, and private lot inquiries are treated with strict confidentiality. We do not share personal data with third parties without express consent, except as required by applicable law.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-xl font-bold text-white mb-3">6. Escrow & Transaction Policy</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              All high-value transactions are facilitated through secure escrow arrangements. Azytion GemTrade is not responsible for disputes arising from transactions conducted outside of our supervised escrow protocols. We recommend all buyers and sellers utilize our official escrow services.
            </p>
          </section>
          <section>
            <h2 className="font-serif text-xl font-bold text-white mb-3">7. Contact Information</h2>
            <p className="text-slate-400 font-light text-sm leading-relaxed">
              For questions about these Terms, contact us at{" "}
              <a href="mailto:azytionlk@gmail.com" className="text-gold hover:underline">
                azytionlk@gmail.com
              </a>{" "}
              or visit our concierge desk at the World Trade Center, Colombo, Sri Lanka.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
