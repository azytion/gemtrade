import { Metadata } from "next";
import { Diamond, ShieldCheck, Globe, Award, Sparkles, Scale, Lock, Heart, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Azytion GemTrade | Global Gemstone Marketplace",
  description: "Discover Azytion GemTrade — the premier global exchange connecting certified gemstone dealers and artisanal miners with international collectors and luxury jewelry houses.",
  openGraph: {
    title: "About Azytion GemTrade | Global Gemstone Marketplace",
    description: "The trusted digital gateway for unheated Ceylon sapphires, Mogok rubies, Muzo emeralds, and certified investment gems.",
  },
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Zero-Compromise Authenticity",
    description: "Every stone listed on our exchange is vetted with dual spectrometry and verified reports from GIA, Gübelin, GRS, or SSEF.",
  },
  {
    icon: Lock,
    title: "Institutional Escrow Security",
    description: "We protect both parties through independent Swiss and Sri Lankan escrow protocols with a 48-hour physical inspection window.",
  },
  {
    icon: Globe,
    title: "Direct Mine-to-Connoisseur Access",
    description: "Empowering miners in Ratnapura, Mogok, and Muzo to reach international private clients without multi-tier broker markups.",
  },
  {
    icon: Award,
    title: "Preserving Lapidary Heritage",
    description: "Championing generational master gem cutters and preserving ancestral facet cutting traditions alongside precision European standards.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FAFAF7] min-h-screen py-10 sm:py-16 border-b border-[#E9E3D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#7A7D87] mb-8 font-medium">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#151518] font-bold">About Azytion GemTrade</span>
        </div>

        {/* Hero Header */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#151518] via-[#1E1F24] to-[#2B2822] text-white p-8 sm:p-14 lg:p-16 overflow-hidden shadow-2xl border border-[#3E382A] mb-16">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-gold/20 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 text-[#E3D0B0] text-[10px] font-bold uppercase tracking-wider border border-gold/30">
              <Sparkles size={11} className="text-gold" />
              <span>The Global Gemstone Trade Reimagined</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              A Trusted Digital Gateway for the World&apos;s Rarest Earth Treasures
            </h1>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal">
              Azytion GemTrade was founded to eliminate opacity in the international colored gemstone trade. By uniting primary source dealers, artisanal miners, and master cutters with global jewelry houses through verified laboratory science and insured escrow logistics, we provide unprecedented transparency to high-value gem acquisitions.
            </p>
          </div>
        </div>

        {/* ── Mission & Vision Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-16">
          <div className="space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A681F] bg-white px-3 py-1 rounded-full border border-[#E9E3D5]">
              Our Founding Vision
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#151518]">
              Restoring Integrity, Provenance & Direct Trade to Colored Gemstones
            </h2>
            <p className="text-xs sm:text-sm text-[#555866] leading-relaxed">
              For centuries, the colored gemstone trade has been fragmented across secluded riverbanks in Ratnapura, deep jungle shafts in Mogok, and private salon networks in Geneva and London. Buyers faced layers of intermediary markups, undisclosed heat treatments, and fraudulent laboratory reports.
            </p>
            <p className="text-xs sm:text-sm text-[#555866] leading-relaxed">
              Azytion GemTrade establishes an authenticated digital salon where every lot is accompanied by legitimate gemological reports, micro-inspection videos, and guaranteed escrow protection.
            </p>

            <div className="pt-2">
              <Link
                href="/gemstones"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold text-[#151518] text-xs font-bold hover:bg-[#A8832D] hover:text-white transition-colors shadow-sm"
              >
                <span>Explore Certified Marketplace</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden bg-white border border-[#E9E3D5] p-3 shadow-md">
            <div className="relative h-80 sm:h-96 rounded-2xl overflow-hidden bg-[#FAF8F4]">
              <img
                src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85"
                alt="Ceylon Sapphire Inspection"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="text-[10px] font-mono text-gold uppercase tracking-wider block">
                  Gemological Salon
                </span>
                <p className="font-serif text-base font-bold text-white mt-0.5">
                  Inspection of Unheated Royal Blue Ceylon Corundum
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── 4 Core Pillars ── */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A681F] bg-white px-3 py-1 rounded-full border border-[#E9E3D5]">
              Guiding Principles
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#151518]">
              The Four Pillars of Azytion GemTrade
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div key={idx} className="p-6 rounded-2xl bg-white border border-[#E9E3D5] shadow-xs space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-gold">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#151518]">
                    {val.title}
                  </h3>
                  <p className="text-xs text-[#666974] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Global Trade Hubs ── */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E9E3D5] shadow-sm mb-16">
          <h2 className="font-serif text-2xl font-bold text-[#151518] mb-2 text-center">
            Global Trade Desks & Custody Vaults
          </h2>
          <p className="text-xs text-[#666974] text-center max-w-lg mx-auto mb-8">
            Operating across premier global gemstone exchanges and secure freeport jurisdictions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#525560]">
            <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] space-y-1.5">
              <span className="text-xs font-bold text-[#0F2C59] block">Colombo, Sri Lanka</span>
              <h4 className="font-serif text-base font-bold text-[#151518]">Global Trading Headquarters</h4>
              <p className="text-[11px] text-[#666974]">World Trade Center, Echelon Square, Colombo 01</p>
              <p className="text-[10px] text-gold font-semibold pt-1">Direct Ceylon Sourcing & Export Authority</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] space-y-1.5">
              <span className="text-xs font-bold text-[#0F2C59] block">Geneva, Switzerland</span>
              <h4 className="font-serif text-base font-bold text-[#151518]">European Advisory & Freeport</h4>
              <p className="text-[11px] text-[#666974]">Geneva Freeport Vault Facilities & Swiss Lab Relations</p>
              <p className="text-[10px] text-gold font-semibold pt-1">Gübelin & SSEF Inspection Appointments</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] space-y-1.5">
              <span className="text-xs font-bold text-[#0F2C59] block">Bangkok, Thailand</span>
              <h4 className="font-serif text-base font-bold text-[#151518]">Asian Lapidary & Exchange Hub</h4>
              <p className="text-[11px] text-[#666974]">Jewelry Trade Center (JTC), Silom Road, Bangkok</p>
              <p className="text-[10px] text-gold font-semibold pt-1">Mogok Corundum & Lotus Gemology Desk</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#FAF8F4] border border-[#E9E3D5] flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-serif text-xl font-bold text-[#151518]">
              Ready to Showcase Your Fine Gemstone Inventory?
            </h3>
            <p className="text-xs text-[#666974] mt-1">
              Join our limited-time launch campaign with 100% free listing and global concierge publishing.
            </p>
          </div>
          <Link
            href="/sell"
            className="shrink-0 px-6 py-3 rounded-xl bg-gold text-[#151518] text-xs font-bold hover:bg-[#A8832D] hover:text-white transition-colors shadow-sm"
          >
            List a Gemstone for Free
          </Link>
        </div>
      </div>
    </div>
  );
}
