"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Diamond, ShieldCheck, Sparkles, ArrowRight,
  Search, Lock, Globe, MessageCircle, ChevronRight, MapPin, Layers, Flame,
} from "lucide-react";
import { useWhatsApp } from "@/context/WhatsAppContext";

export default function HeroSection() {
  const router = useRouter();
  const { openWhatsApp } = useWhatsApp();

  // Quick filter states
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedOrigin, setSelectedOrigin] = useState("all");
  const [selectedShape, setSelectedShape] = useState("all");
  const [unheatedOnly, setUnheatedOnly] = useState(false);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (selectedCategory !== "all") params.set("category", selectedCategory);
    if (selectedOrigin !== "all") params.set("origin", selectedOrigin);
    if (selectedShape !== "all") params.set("shape", selectedShape);
    if (unheatedOnly) params.set("unheated", "true");
    router.push(`/gemstones?${params.toString()}`);
  };

  const handleQuickTagClick = (category: string, origin?: string, unheated?: boolean) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (origin) params.set("origin", origin);
    if (unheated) params.set("unheated", "true");
    router.push(`/gemstones?${params.toString()}`);
  };

  return (
    <section className="relative w-full bg-slate-950 text-white overflow-hidden">
      {/* Full Width Background Image & Balanced Scrim Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.jpg"
          alt="Azytion GemTrade - Global Gemstone Marketplace"
          className="w-full h-full object-cover object-center scale-105 animate-[scale-in_20s_ease-in-out_infinite_alternate] opacity-90"
        />
        {/* Balanced scrim overlay allowing rich gem facets to shine through */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/75 to-[#0B192C]/85" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/65" />
        
        {/* Ambient gold & sapphire jewel refractions */}
        <div className="absolute -top-32 right-1/4 w-[520px] h-[520px] bg-[#C59E3F]/25 rounded-full blur-[140px] pointer-events-none animate-orb-float" />
        <div className="absolute bottom-10 left-10 w-[420px] h-[420px] bg-[#0055FE]/18 rounded-full blur-[130px] pointer-events-none animate-orb-float" style={{ animationDelay: '4s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-14 sm:pb-20 flex flex-col justify-between">
        {/* ── Top Announcement Banner ── */}
        <div className="flex items-center justify-center mb-6 sm:mb-8">
          <Link
            href="/sell"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-xs text-white transition-all shadow-lg group hover:border-gold/50"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-gold font-bold">Limited Launch Program:</span>
            <span className="text-slate-200">100% Free Listing & 0% Marketplace Fee for Sellers</span>
            <ChevronRight size={13} className="text-gold group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* ── Center Content: Dedicated Entirely to Azytion GemTrade Marketplace ── */}
        <div className="max-w-4xl mx-auto text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 border border-gold/40 text-gold text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em] shadow-sm">
            <Sparkles size={12} className="text-gold" />
            <span>Global Gemstone Marketplace & Verified Exchange</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12]">
            The World&apos;s Premier Digital Exchange for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-[#F0D590] to-gold">
              Certified Gemstones
            </span>
          </h1>

          <p className="text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
            Azytion GemTrade connects primary artisanal miners, licensed dealers, and master lapidaries directly with high jewelry houses and discerning collectors worldwide. Authenticated by GIA, Gübelin, GRS & SSEF with complete escrow protection.
          </p>

          {/* Action CTAs with Sharp Visual Hierarchy */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-4">
            {/* Primary Action Button: Dominant Gold Gradient with subtle glow */}
            <Link
              href="/gemstones"
              className="group px-7 sm:px-9 py-4 rounded-xl font-bold text-sm sm:text-base bg-gradient-to-r from-[#D4AF37] via-[#C59E3F] to-[#B0892A] text-slate-950 hover:text-white transition-all duration-300 flex items-center gap-2.5 shadow-2xl shadow-gold/30 hover:shadow-gold/50 hover:-translate-y-1 cursor-pointer ring-1 ring-gold/50 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <Diamond size={18} className="relative z-10" />
              <span className="relative z-10">Explore Marketplace Vault</span>
              <ArrowRight size={16} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            </Link>

            {/* Secondary Action Button: Frosted Glass with Gold Border */}
            <Link
              href="/sell"
              className="group px-7 sm:px-8 py-4 rounded-xl font-semibold text-sm sm:text-base bg-white/10 hover:bg-white/15 backdrop-blur-xl border border-white/30 hover:border-gold/70 text-white transition-all duration-300 flex items-center gap-2.5 shadow-lg hover:shadow-xl hover:-translate-y-1 cursor-pointer"
            >
              <Sparkles size={17} className="text-gold group-hover:rotate-12 transition-transform" />
              <span>List Your Gemstones (Free)</span>
            </Link>

            {/* Tertiary Action Button: Emerald Concierge Styling */}
            <button
              onClick={() => openWhatsApp({
                message: "Hello Azytion GemTrade Broker Desk,\n\nI am interested in exploring certified gemstone acquisitions and trading procedures. Please connect me with a trade advisor."
              })}
              className="group px-6 py-4 rounded-xl font-semibold text-sm sm:text-base bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white transition-all duration-300 flex items-center gap-2.5 border border-emerald-400/50 cursor-pointer shadow-lg shadow-emerald-900/30 hover:shadow-emerald-500/40 hover:-translate-y-1"
              title="Select VIP Broker Line (+94 72 3344 070 / +94 75 533 1445)"
            >
              <MessageCircle size={17} className="group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">WhatsApp Broker Desks</span>
              <span className="sm:hidden">WhatsApp</span>
            </button>
          </div>
        </div>

        {/* ── Elevated Product Filter Console ── */}
        <div className="mt-10 sm:mt-12 max-w-5xl mx-auto w-full">
          <div className="p-4 sm:p-5 rounded-3xl bg-white/95 backdrop-blur-xl border border-white/60 shadow-2xl text-slate-900">
            <form onSubmit={handleQuickSearch}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {/* Field 1: Gem Variety */}
                <div className="bg-slate-50 hover:bg-slate-100/80 p-2.5 rounded-2xl border border-slate-200/80 transition-colors">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <Diamond size={12} className="text-gold" />
                    <span>Gem Variety</span>
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="all">All Precious Varieties</option>
                    <option value="sapphires">Ceylon & Kashmir Sapphires</option>
                    <option value="rubies">Burmese & Mozambique Rubies</option>
                    <option value="emeralds">Colombian & Zambian Emeralds</option>
                    <option value="spinels">Mahenge & Mogok Spinels</option>
                    <option value="alexandrites">Chrysoberyl & Alexandrite</option>
                    <option value="tourmalines">Paraíba & Fine Tourmaline</option>
                  </select>
                </div>

                {/* Field 2: Mining Origin */}
                <div className="bg-slate-50 hover:bg-slate-100/80 p-2.5 rounded-2xl border border-slate-200/80 transition-colors">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <MapPin size={12} className="text-gold" />
                    <span>Mining Origin</span>
                  </label>
                  <select
                    value={selectedOrigin}
                    onChange={(e) => setSelectedOrigin(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="all">All Certified Origins</option>
                    <option value="Sri Lanka">Sri Lanka (Ceylon / Ratnapura)</option>
                    <option value="Myanmar">Myanmar (Burma / Mogok)</option>
                    <option value="Colombia">Colombia (Muzo / Chivor)</option>
                    <option value="Madagascar">Madagascar (Ilakaka)</option>
                    <option value="Mozambique">Mozambique (Montepuez)</option>
                    <option value="Tanzania">Tanzania (Mahenge)</option>
                  </select>
                </div>

                {/* Field 3: Cut & Shape */}
                <div className="bg-slate-50 hover:bg-slate-100/80 p-2.5 rounded-2xl border border-slate-200/80 transition-colors">
                  <label className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                    <Layers size={12} className="text-gold" />
                    <span>Cut & Shape</span>
                  </label>
                  <select
                    value={selectedShape}
                    onChange={(e) => setSelectedShape(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-slate-900 outline-none cursor-pointer"
                  >
                    <option value="all">All Master Cuts</option>
                    <option value="Cushion">Cushion Brilliant</option>
                    <option value="Oval">Oval Mixed Cut</option>
                    <option value="Emerald Cut">Emerald Step Cut</option>
                    <option value="Round">Round Brilliant</option>
                    <option value="Pear">Pear Shape</option>
                  </select>
                </div>

                {/* Search Action Column */}
                <div className="flex flex-col justify-between gap-1.5">
                  <label className="flex items-center gap-2 cursor-pointer px-2 py-1 bg-slate-50 rounded-xl border border-slate-200/80 hover:bg-slate-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={unheatedOnly}
                      onChange={(e) => setUnheatedOnly(e.target.checked)}
                      className="w-3.5 h-3.5 rounded text-gold focus:ring-gold accent-[#C59E3F] cursor-pointer"
                    />
                    <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                      <Flame size={12} className="text-emerald-600" />
                      <span>Unheated / Untreated</span>
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-gold hover:text-slate-950 text-white text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer hover:shadow-gold/20"
                  >
                    <Search size={14} />
                    <span>Search Vault</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Quick Trending Filter Tags */}
            <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
              <span className="font-semibold text-slate-700">Quick Filters:</span>
              <button
                type="button"
                onClick={() => handleQuickTagClick("sapphires", "Sri Lanka", true)}
                className="px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-gold/20 hover:text-slate-900 font-medium transition-colors cursor-pointer"
              >
                Ceylon Royal Blue (Unheated)
              </button>
              <button
                type="button"
                onClick={() => handleQuickTagClick("rubies", "Myanmar", true)}
                className="px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-gold/20 hover:text-slate-900 font-medium transition-colors cursor-pointer"
              >
                Mogok Pigeon&apos;s Blood
              </button>
              <button
                type="button"
                onClick={() => handleQuickTagClick("emeralds", "Colombia")}
                className="px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-gold/20 hover:text-slate-900 font-medium transition-colors cursor-pointer"
              >
                Muzo Vivid Green
              </button>
              <button
                type="button"
                onClick={() => handleQuickTagClick("spinels")}
                className="px-2.5 py-0.5 rounded-full bg-slate-100 hover:bg-gold/20 hover:text-slate-900 font-medium transition-colors cursor-pointer"
              >
                Mahenge Neon Spinel
              </button>
            </div>
          </div>
        </div>

        {/* ── Bottom Trust Pillars Ribbon: Center Aligned & Rich Badge Styling ── */}
        <div className="mt-12 sm:mt-14 pt-7 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center justify-items-center">
          {/* Pillar 1 */}
          <div className="flex flex-col items-center text-center max-w-[210px] group">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-gold/40 flex items-center justify-center text-gold mb-2.5 shadow-md shadow-gold/10 group-hover:scale-110 group-hover:bg-gold/20 transition-all duration-300">
              <ShieldCheck size={22} className="text-gold" />
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Independent Labs
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              GIA • Gübelin • SSEF • GRS
            </div>
          </div>

          {/* Pillar 2 */}
          <div className="flex flex-col items-center text-center max-w-[210px] group">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-emerald-400/40 flex items-center justify-center text-emerald-400 mb-2.5 shadow-md shadow-emerald-500/10 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300">
              <Lock size={21} className="text-emerald-400" />
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              100% Insured Escrow
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Funds held until inspection
            </div>
          </div>

          {/* Pillar 3 */}
          <div className="flex flex-col items-center text-center max-w-[210px] group">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-gold/40 flex items-center justify-center text-gold mb-2.5 shadow-md shadow-gold/10 group-hover:scale-110 group-hover:bg-gold/20 transition-all duration-300">
              <Globe size={21} className="text-gold" />
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Bonded Custody
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Geneva • Dubai • Colombo
            </div>
          </div>

          {/* Pillar 4 */}
          <div className="flex flex-col items-center text-center max-w-[210px] group">
            <div className="w-12 h-12 rounded-2xl bg-white/10 border border-gold/40 flex items-center justify-center text-gold mb-2.5 shadow-md shadow-gold/10 group-hover:scale-110 group-hover:bg-gold/20 transition-all duration-300">
              <Sparkles size={21} className="text-gold" />
            </div>
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              0% Launch Fee
            </div>
            <div className="text-[11px] text-slate-300 mt-0.5 leading-snug">
              Free dealer consignment
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
