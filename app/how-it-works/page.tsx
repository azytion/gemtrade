"use client";

import Link from "next/link";
import {
  ShieldCheck, Lock, Globe, Scale, FileText, CheckCircle2,
  Sparkles, ArrowRight, Truck, Eye, Award, MessageCircle, ChevronRight,
  Diamond, Building2, HelpCircle
} from "lucide-react";
import { useWhatsApp } from "@/context/WhatsAppContext";

const ESCROW_STEPS = [
  {
    step: "01",
    title: "Offer & Agreement",
    desc: "Buyer and consigning seller agree on price through Azytion Concierge. Binding gemological specifications & terms are formalized.",
    icon: Scale,
    highlight: "Mutual Agreement",
  },
  {
    step: "02",
    title: "Escrow Deposit",
    desc: "Buyer deposits purchase funds into an independent, regulated escrow facility (Colombo / Geneva). Funds are locked safely.",
    icon: Lock,
    highlight: "100% Capital Protected",
  },
  {
    step: "03",
    title: "Armored Transit",
    desc: "The gemstone is dispatched under 100% full-value insurance via Malca-Amit or Ferrari Express armored logistics directly to buyer or vault.",
    icon: Truck,
    highlight: "Insured Transit",
  },
  {
    step: "04",
    title: "48-Hour Inspection",
    desc: "Buyer receives the stone and has 48 hours to examine in person or submit to an accredited laboratory (GIA, Gübelin, SSEF) for verification.",
    icon: Eye,
    highlight: "Independent Verification",
  },
  {
    step: "05",
    title: "Escrow Release",
    desc: "Upon buyer's formal digital sign-off and satisfaction, escrow releases payment directly to the seller's verified bank account.",
    icon: Award,
    highlight: "Guaranteed Payout",
  },
];

export default function HowItWorksPage() {
  const { openWhatsApp } = useWhatsApp();

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-10 sm:py-16 border-b border-[#E9E3D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#7A7D87] mb-8 font-medium">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#151518] font-bold">How It Works & Escrow Guarantee</span>
        </div>

        {/* Hero Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#E3D0B0] text-[10px] font-bold uppercase tracking-widest text-[#8A681F] shadow-2xs">
            <ShieldCheck size={13} className="text-gold" />
            <span>Institutional Marketplace Protocol</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#151518] tracking-tight leading-tight">
            How Azytion GemTrade Protects Every Trade
          </h1>

          <p className="text-sm sm:text-base text-[#666974] leading-relaxed max-w-2xl mx-auto font-normal">
            The global gemstone trade demands absolute trust, verified optical provenance, and institutional financial security. Here is our step-by-step escrow & authentication protocol.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/gemstones"
              className="px-6 py-3 rounded-xl bg-[#0B192C] text-white text-xs font-bold hover:bg-gold hover:text-[#0B192C] transition-all shadow-md flex items-center gap-2"
            >
              <Diamond size={14} />
              <span>Explore Marketplace</span>
              <ArrowRight size={13} />
            </Link>

            <button
              onClick={() => openWhatsApp({
                message: "Hello Azytion GemTrade Trade Desk,\n\nI would like more information regarding your 5-stage escrow protection protocol and gemstone authentication procedure."
              })}
              className="px-5 py-3 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-gold hover:text-gold transition-all shadow-2xs flex items-center gap-2 cursor-pointer"
            >
              <MessageCircle size={14} className="text-emerald-600" />
              <span>Consult Trade Desk</span>
            </button>
          </div>
        </div>

        {/* ── Visual 5-Stage Escrow Journey ── */}
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-[#E9E3D5] shadow-sm mb-16 relative overflow-hidden">
          {/* Subtle gold watermark */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/5 rounded-full blur-3xl pointer-events-none" />

          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gold">Security Framework</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#151518]">
              The 5-Stage Insured Escrow Cycle
            </h2>
            <p className="text-xs text-[#666974] leading-relaxed">
              No stone leaves the seller until funds are confirmed. No funds release to the seller until the buyer inspects and approves.
            </p>
          </div>

          {/* 5-Step Milestone Grid with connecting track */}
          <div className="grid grid-cols-1 md:grid-cols-5 gap-5 relative">
            {ESCROW_STEPS.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.step}
                  className="group p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] hover:border-gold hover:bg-white hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between relative"
                >
                  <div>
                    {/* Top Step Number & Icon */}
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-serif font-black text-2xl text-gold/50 group-hover:text-gold transition-colors">
                        {s.step}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#E3D0B0] flex items-center justify-center text-gold group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all shadow-2xs">
                        <Icon size={18} />
                      </div>
                    </div>

                    <h3 className="font-serif font-bold text-sm text-[#151518] mb-2 group-hover:text-gold transition-colors">
                      {s.title}
                    </h3>

                    <p className="text-xs text-[#666974] leading-relaxed font-normal">
                      {s.desc}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#E9E3D5]/80">
                    <span className="inline-block px-2 py-0.5 rounded-md bg-white border border-[#E9E3D5] text-[9.5px] font-bold text-slate-700">
                      {s.highlight}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Two-Column Buyer vs Seller Guide ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 mb-16">
          {/* Buyer Assurance Guide */}
          <div className="p-8 rounded-3xl bg-white border border-[#E9E3D5] shadow-xs space-y-6 hover:border-gold/60 transition-colors">
            <div className="flex items-center gap-3.5 pb-4 border-b border-[#F2EDE4]">
              <div className="w-12 h-12 rounded-2xl bg-[#0B192C] text-gold flex items-center justify-center font-bold shadow-sm">
                <Eye size={22} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#151518]">Buyer Assurance Guide</h3>
                <p className="text-xs text-[#7A7D87]">Acquire fine gemstones with zero fraud exposure</p>
              </div>
            </div>

            <ul className="space-y-4 text-xs text-[#525560]">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 size={13} />
                </div>
                <span><strong>No Counterfeit Certifications:</strong> We cross-verify all report serial numbers directly with GIA, Gübelin, GRS, and SSEF databases before publishing any lot.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 size={13} />
                </div>
                <span><strong>High-Resolution Facet Imaging:</strong> Macro photography and daylight-balanced 360° videos ensure what you inspect on screen is identical to the stone in hand.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 size={13} />
                </div>
                <span><strong>Private Viewing Rooms:</strong> High-value lots can be inspected physically at secure bonded facilities in Geneva, Dubai, and Colombo prior to final acquisition.</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/gemstones"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs font-bold text-[#151518] hover:border-gold hover:text-gold transition-all"
              >
                <span>Browse Available Gemstones</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Seller Concierge Guide */}
          <div className="p-8 rounded-3xl bg-white border border-[#E9E3D5] shadow-xs space-y-6 hover:border-gold/60 transition-colors">
            <div className="flex items-center gap-3.5 pb-4 border-b border-[#F2EDE4]">
              <div className="w-12 h-12 rounded-2xl bg-gold/15 text-gold border border-gold/30 flex items-center justify-center font-bold shadow-sm">
                <Sparkles size={22} />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-[#151518]">Seller Concierge Guide</h3>
                <p className="text-xs text-[#7A7D87]">Sell direct to global collectors without risk</p>
              </div>
            </div>

            <ul className="space-y-4 text-xs text-[#525560]">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 size={13} />
                </div>
                <span><strong>100% Free Launch Program:</strong> Zero listing fees, zero setup costs, and zero sales commissions during our limited-time launch tier.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 size={13} />
                </div>
                <span><strong>Guaranteed Payment:</strong> No gemstone is dispatched until buyer funds are verified and held safely in escrow. Your payment is 100% guaranteed.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0 mt-0.5">
                  <CheckCircle2 size={13} />
                </div>
                <span><strong>Concierge Lot Formatting:</strong> You provide stone specs, origin, and photos; Azytion gemologists handle professional curation and international presentation.</span>
              </li>
            </ul>

            <div className="pt-2">
              <Link
                href="/sell"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs font-bold text-[#151518] hover:border-gold hover:text-gold transition-all"
              >
                <span>List Your Gemstone for Free</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>

        {/* ── Bottom VIP Concierge Support Banner ── */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-950 via-[#0B192C] to-slate-900 text-white p-8 sm:p-12 border border-slate-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-gold text-[10px] font-bold uppercase tracking-wider border border-white/10">
              <Sparkles size={11} className="text-gold" />
              <span>Direct Trade Advisory</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Questions About an Acquisition or Consignment?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Our licensed gemologists and trade advisors are available on direct WhatsApp to answer questions regarding escrow, lab testing, and private vault viewings.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <button
              onClick={() => openWhatsApp({
                message: "Hello Azytion GemTrade Concierge,\n\nI have questions regarding escrow protection and gemstone consignment."
              })}
              className="px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Trade Desks</span>
            </button>

            <Link
              href="/contact"
              className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <span>Contact Directory</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
