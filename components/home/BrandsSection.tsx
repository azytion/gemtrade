"use client";

import { Award, ShieldCheck } from "lucide-react";
import { TRUST_LABS } from "@/lib/gemstones-data";

const INSTITUTIONS = [
  ...TRUST_LABS,
  { name: "Malca-Amit", full: "Armored Secure Logistics", flag: "🔒" },
  { name: "Ferrari Express", full: "High-Value Courier Network", flag: "🛡️" },
  { name: "Geneva Freeport", full: "Bonded Inspection Vaults", flag: "🇨🇭" },
  { name: "Dubai DMCC", full: "Almas Tower Gem Vault", flag: "🇦🇪" },
];

export default function BrandsSection() {
  const marqueeItems = [...INSTITUTIONS, ...INSTITUTIONS];

  return (
    <section className="py-14 bg-white border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-700 mb-3">
          <Award size={12} className="text-gold" />
          <span>Institutional Verification & Custody</span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
          Recognized Global Gemological Laboratories & Custody Partners
        </h2>
        <p className="text-xs text-slate-500 mt-2 max-w-lg mx-auto font-normal">
          Every lot on Azytion GemTrade is verified by internationally accredited gemological laboratories and transported via insured secure vaults.
        </p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex gap-3.5 animate-marquee" style={{ width: "max-content" }}>
          {marqueeItems.map((inst, index) => (
            <div
              key={`${inst.name}-${index}`}
              className="shrink-0 flex items-center gap-2.5 h-11 px-4 rounded-xl border border-slate-200 bg-white hover:border-gold hover:shadow-xs transition-all duration-300 group cursor-default"
            >
              <ShieldCheck size={14} className="text-emerald-700" />
              <span className="font-serif font-bold text-xs text-slate-900 group-hover:text-gold transition-colors whitespace-nowrap">
                {inst.name}
              </span>
              <span className="text-[10px] text-slate-400 font-medium hidden sm:inline">
                • {inst.full}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
