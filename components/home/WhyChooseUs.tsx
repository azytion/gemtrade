"use client";

import { ShieldCheck, Award, Lock, Globe, Sparkles, Scale, CheckCircle2 } from "lucide-react";
import Link from "next/link";

const PILLARS = [
  {
    icon: Award,
    title: "Dual Lab Report Verification",
    description: "Every gem must possess verified reports from recognized authorities (GIA, Gübelin, GRS, SSEF). We confirm authenticity before publishing.",
    badge: "Authenticity",
  },
  {
    icon: Lock,
    title: "Buyer & Seller Escrow Protection",
    description: "Funds are deposited into an independent, regulated escrow facility. Payout to the seller is only released after buyer physical inspection.",
    badge: "100% Secure",
  },
  {
    icon: Sparkles,
    title: "Free Concierge Listing Model",
    description: "During our Global Launch, dealers pay 0 listing fees and 0% commission. Sellers share stone specs and images; Azytion publishes the curated lot.",
    badge: "Launch Special",
  },
  {
    icon: Globe,
    title: "Armored Global Transit",
    description: "Door-to-door high-value insured transit handled exclusively by Malca-Amit and Ferrari Logistics with bonded vault viewing facilities.",
    badge: "Worldwide Logistics",
  },
  {
    icon: Scale,
    title: "Direct Mine-to-Market Pricing",
    description: "Eliminates redundant middleman tiers. High jewelry houses and private collectors acquire directly from primary dealers and cutters.",
    badge: "Transparent Trade",
  },
  {
    icon: ShieldCheck,
    title: "Private Viewing & Virtual Inspection",
    description: "High-definition 360° facet video, macro microscope imaging, and private viewing room bookings in Geneva, Dubai, and Colombo.",
    badge: "VIP Advisory",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 bg-white border-b border-slate-200/90 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FAF8F4] border border-[#E3D0B0] text-[10px] font-bold uppercase tracking-widest text-[#8A681F] shadow-2xs">
            <ShieldCheck size={12} className="text-gold" />
            <span>The Azytion Standard</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
            Architected for Confidence in the Global Gem Trade
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed font-normal">
            Whether listing unheated corundum from your mine or acquiring a museum-grade emerald, our protocol ensures provenance, escrow safety, and seamless international delivery.
          </p>
        </div>

        {/* 6-Grid Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group rounded-2xl bg-white p-7 border border-slate-200/90 hover:border-gold hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="w-12 h-12 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-gold group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300 shadow-2xs">
                      <Icon size={22} className="transition-colors duration-300" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#8A681F] bg-[#FAF8F4] border border-[#E3D0B0] px-2.5 py-1 rounded-full">
                      {pillar.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#0F172A] mb-2 group-hover:text-gold transition-colors">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-100 flex items-center gap-2 text-[11px] font-semibold text-slate-500">
                  <CheckCircle2 size={13} className="text-emerald-600" />
                  <span>Azytion Verified Protocol</span>
                </div>

                {/* Bottom gold accent reveal */}
                <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-gold via-[#EBD8AC] to-gold transition-all duration-300 absolute bottom-0 left-0" />
              </div>
            );
          })}
        </div>

        {/* Two-Sided Marketplace Workflow Breakdown */}
        <div className="mt-16 p-8 sm:p-12 rounded-3xl bg-[#FAF9F5] border border-slate-200/90 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* For Sellers */}
            <div className="space-y-4 pr-0 lg:pr-8 border-b lg:border-b-0 lg:border-r border-slate-200/90 pb-8 lg:pb-0">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                For Gemstone Sellers & Miners
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
                Showcase Your Inventory to International Buyers
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Connect directly with qualified private buyers, collectors, and jewelers worldwide. Submit your high-resolution images, video links, and gemological certificate details. Our team curates and publishes your lot.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span><strong>100% Free:</strong> No listing fee or commissions during launch</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span><strong>Seller Security:</strong> Guaranteed escrow payouts in USD / EUR / LKR</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/sell"
                  className="inline-flex items-center gap-2 text-xs font-bold px-5 py-2.5 rounded-xl bg-gold text-[#0B192C] hover:bg-[#A8832D] hover:text-white transition-all shadow-sm hover:scale-[1.02]"
                >
                  List a Gemstone Now (Free)
                </Link>
              </div>
            </div>

            {/* For Buyers */}
            <div className="space-y-4 pl-0 lg:pl-8">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#0B192C] bg-white border border-slate-200 px-3 py-1 rounded-full shadow-2xs">
                For Buyers & Collectors
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#0F172A]">
                Explore Verified Unheated & Rare Stones
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Filter by exact carat weight, origin, cut style, and certification laboratory. Request high-resolution 360° videos, make direct offers, or arrange private viewing appointments in secure freeports.
              </p>
              <ul className="space-y-2.5 text-xs text-slate-700 font-medium">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span><strong>Independent Reports:</strong> GIA, Gübelin, GRS, SSEF verified</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                  <span><strong>Inspection Window:</strong> 48-hour return escrow guarantee</span>
                </li>
              </ul>
              <div className="pt-2">
                <Link
                  href="/gemstones"
                  className="inline-flex items-center gap-2 text-xs font-bold px-5 py-2.5 rounded-xl bg-[#0B192C] text-white hover:bg-gold hover:text-[#0B192C] transition-all shadow-sm hover:scale-[1.02]"
                >
                  Explore Marketplace
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
