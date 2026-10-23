import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Azytion GemTrade",
  description: "Learn how Azytion GemTrade protects your privacy, personal information, and transaction security.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#060F1A] text-slate-200">
      <div className="bg-gradient-to-b from-[#0B192C] to-[#060F1A] text-white py-16 border-b border-slate-800/80">
        <div className="container-custom">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
            Trust & Security
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-white tracking-wide">
            Privacy Policy
          </h1>
          <p className="text-slate-400 mt-2 text-sm">Last updated: October 2026</p>
        </div>
      </div>

      <div className="container-custom py-14 max-w-4xl">
        <div className="bg-[#0B192C]/70 backdrop-blur-md rounded-2xl border border-slate-800/80 p-8 md:p-12 space-y-8 shadow-2xl">
          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-[#D4AF37]">1.</span> Introduction
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base font-light">
              Welcome to <strong className="text-white">Azytion GemTrade</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). We are committed to protecting the privacy, confidentiality, and security of our high-value clientele, collectors, and certified gem merchants. This Privacy Policy outlines how we collect, handle, and safeguard your personal details and purchase inquiries.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-[#D4AF37]">2.</span> Information We Collect
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base font-light mb-3">
              To facilitate private viewings, certificate verifications, and direct transactions, we may collect:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-300 text-sm font-light">
              <li><strong className="text-white">Contact Credentials:</strong> Full name, verified email address, phone number, and WhatsApp contact.</li>
              <li><strong className="text-white">Gemstone Inquiries:</strong> Specific gem specifications, carat preferences, lab certification requests, and bespoke sourcing criteria.</li>
              <li><strong className="text-white">Seller Submissions:</strong> Gemstone origin certificates (GIA, GRS, Gübelin, SSEF), laboratory report numbers, cut/clarity data, and valuation documents.</li>
              <li><strong className="text-white">Technical Usage Data:</strong> Anonymized browser signatures, IP coordinates, and marketplace navigation patterns for anti-fraud validation.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-[#D4AF37]">3.</span> How We Protect & Utilize Your Data
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base font-light mb-3">
              Your sensitive data is strictly utilized to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-slate-300 text-sm font-light">
              <li>Facilitate private escrows and concierge gemstone acquisitions.</li>
              <li>Verify gemological authenticity directly with certified testing laboratories.</li>
              <li>Coordinate insured global transit (e.g., via Brinks or Malca-Amit) and customs declarations.</li>
              <li>Prevent fraudulent listings and preserve trust in the marketplace.</li>
            </ul>
            <p className="text-slate-300 leading-relaxed text-sm font-light mt-4">
              We <strong className="text-white">never sell, rent, or monetize</strong> your personal client identity or transaction history to third-party advertising brokers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-[#D4AF37]">4.</span> Discretion & Confidentiality
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base font-light">
              We understand that rare gemstone investments require utmost discretion. Non-disclosure agreements (NDAs) and private vault appointments are available upon request for high-value transactions.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl font-bold text-white mb-3 flex items-center gap-2">
              <span className="text-[#D4AF37]">5.</span> Contact Privacy Officer
            </h2>
            <p className="text-slate-300 leading-relaxed text-sm md:text-base font-light">
              If you have any questions or data removal requests regarding this policy, please reach our compliance desk:
            </p>
            <div className="mt-4 p-5 rounded-xl bg-[#060F1A] border border-slate-800 text-sm space-y-1 text-slate-300">
              <p><strong className="text-white">Azytion GemTrade Compliance Desk</strong></p>
              <p>Email: <a href="mailto:azytionlk@gmail.com" className="text-[#D4AF37] hover:underline">azytionlk@gmail.com</a></p>
              <p>Address: World Trade Center, Echelon Square, Colombo 01, Sri Lanka</p>
              <p>Direct Inquiries: +94 77 990 0657</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
