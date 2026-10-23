"use client";

import Link from "next/link";
import { MessageCircle, Diamond, ShieldCheck, ArrowRight, Sparkles, Building2 } from "lucide-react";
import { useWhatsApp } from "@/context/WhatsAppContext";

export default function CTASection() {
  const { openWhatsApp } = useWhatsApp();

  const handleListGemWhatsApp = () => {
    openWhatsApp({
      message: "Hello Azytion GemTrade Desk,\n\nI want to list my certified gemstones in the marketplace. Please guide me on sharing the gemological details, certificates, and photos for onboarding."
    });
  };

  const handleBrokerChat = () => {
    openWhatsApp({
      message: "Hello Azytion Concierge Desk,\n\nI am interested in listing/trading gemstones on Azytion GemTrade during the free launch tier."
    });
  };

  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Banner Box: Two Column Desktop (Content Left, Buttons Right) */}
        <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-[#0B192C] to-slate-900 text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-xl border border-slate-800">
          {/* Subtle gold facet glow overlay */}
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-gradient-to-br from-gold/15 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
            {/* Left Content */}
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[10px] font-bold uppercase tracking-widest text-[#E3D0B0]">
                <Sparkles size={11} className="text-gold" />
                <span>Global Launch Invitation</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                List Your Gemstones Worldwide With{" "}
                <span className="text-gold">0% Commission</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                Azytion GemTrade invites verified gemstone dealers, artisanal miners, and master lapidaries to take advantage of our limited-time free launch tier. Submit your lot specifications and lab reports; our concierge publishes your stone to global collectors.
              </p>
            </div>

            {/* Right Buttons Stack (placed on the right side of the CTA card as requested) */}
            <div className="flex flex-col sm:flex-row lg:flex-col shrink-0 gap-3.5 w-full sm:w-auto lg:min-w-[270px]">
              <button
                onClick={handleListGemWhatsApp}
                className="px-6 py-4 rounded-xl font-bold text-xs sm:text-sm bg-gold hover:bg-[#A8832D] text-slate-950 hover:text-white transition-all duration-200 flex items-center justify-center gap-2 shadow-lg hover:scale-[1.02] cursor-pointer"
              >
                <Sparkles size={16} />
                <span>List a Gemstone (WhatsApp)</span>
                <ArrowRight size={15} />
              </button>

              <button
                onClick={handleBrokerChat}
                className="px-6 py-4 rounded-xl font-semibold text-xs sm:text-sm bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all flex items-center justify-center gap-2 hover:border-gold/50 cursor-pointer"
              >
                <MessageCircle size={16} className="text-emerald-400" />
                <span>Chat with Broker Desk</span>
              </button>
            </div>
          </div>
        </div>

        {/* 3 Contact & Viewing Channels */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4 hover:border-gold/60 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-gold shrink-0">
              <Diamond size={18} />
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-slate-900">
                For Gemstone Sellers
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Concierge lot creation, 360° video uploading & certificate authenticity checks.
              </p>
              <Link href="/sell" className="inline-block mt-3 text-xs font-bold text-gold hover:underline">
                Start Free Submission →
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4 hover:border-emerald-400 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200/60 flex items-center justify-center text-emerald-700 shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-slate-900">
                Escrow & Trade Protection
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Learn how buyer funds are safely locked in escrow until physical stone inspection.
              </p>
              <Link href="/how-it-works" className="inline-block mt-3 text-xs font-bold text-gold hover:underline">
                Read Escrow Guide →
              </Link>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-4 hover:border-slate-400 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-800 shrink-0">
              <Building2 size={18} />
            </div>
            <div>
              <h4 className="font-serif text-sm font-bold text-slate-900">
                Private Viewing Rooms
              </h4>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Schedule an in-person gemological inspection in Colombo, Geneva, or Dubai.
              </p>
              <Link href="/contact" className="inline-block mt-3 text-xs font-bold text-gold hover:underline">
                Book Appointment →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
