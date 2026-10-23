"use client";

import Link from "next/link";
import { Sparkles, Check, ArrowRight, ShieldCheck, HelpCircle, Clock, Zap } from "lucide-react";
import { LISTING_PLANS } from "@/lib/gemstones-data";

export default function PricingPage() {
  return (
    <div className="bg-[#FAFAF7] min-h-screen py-10 sm:py-16 border-b border-[#E9E3D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#7A7D87] mb-8 font-medium">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#151518] font-bold">Seller Pricing & Listing Tiers</span>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E3D0B0] text-[10px] font-bold uppercase tracking-widest text-[#8A681F]">
            <Sparkles size={11} className="text-gold" />
            <span>Launch Special Active</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#151518] tracking-tight">
            Transparent Listing Models for Fine Gemstones
          </h1>
          <p className="text-sm text-[#666974] leading-relaxed">
            Azytion GemTrade listing fees are structured around active duration and global featuring. <strong className="text-[#0A4D3C]">During our current Global Launch phase, all listing tiers and concierge publishing services are 100% free!</strong>
          </p>
        </div>

        {/* ── Global Launch Banner ── */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#151518] via-[#2A2B32] to-[#151518] text-white border border-[#3E382A] shadow-xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <span className="px-3 py-1 rounded-full bg-gold/20 text-[#E3D0B0] text-[10px] font-bold uppercase tracking-wider border border-gold/30">
              Limited-Time Founder Dealer Program
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-2">
              All Listing Tiers Waived to $0.00
            </h3>
            <p className="text-xs text-white/80 max-w-xl">
              Founding miners, cutters, and dealers receive complimentary 180-day verified listings, concierge publishing by our gemologists, and zero sales commissions.
            </p>
          </div>

          <Link
            href="/sell"
            className="shrink-0 px-6 py-3.5 rounded-xl bg-gold text-[#151518] text-xs font-bold hover:bg-[#A8832D] hover:text-white transition-colors shadow-md flex items-center gap-2"
          >
            <Sparkles size={14} />
            <span>Claim Free Launch Listing</span>
          </Link>
        </div>

        {/* ── Pricing Tiers Grid ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {LISTING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 relative ${
                plan.isPopular
                  ? "bg-white border-2 border-gold shadow-xl scale-[1.02]"
                  : "bg-white border border-[#E9E3D5] shadow-xs hover:border-gold hover:shadow-md"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-gold text-[#151518] text-[9.5px] font-bold tracking-wider uppercase shadow-sm">
                  {plan.badge}
                </span>
              )}

              <div>
                <h3 className="font-serif text-xl font-bold text-[#151518] mb-1">
                  {plan.name}
                </h3>
                <p className="text-xs text-[#7A7D87] min-h-[36px] leading-relaxed mb-4">
                  {plan.tagline}
                </p>

                {/* Price Display */}
                <div className="mb-6 pb-4 border-b border-[#F2EDE4]">
                  {plan.isFreeLaunch ? (
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-4xl font-bold text-[#0A4D3C]">$0</span>
                      <span className="text-xs text-[#8E909A] font-semibold uppercase">/ Free Launch</span>
                    </div>
                  ) : (
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="font-serif text-4xl font-bold text-[#151518] line-through text-[#8E909A]/60">
                          ${plan.priceUSD}
                        </span>
                        <span className="font-serif text-3xl font-bold text-[#0A4D3C]">
                          $0 Free
                        </span>
                      </div>
                      <span className="text-[10px] text-gold font-bold uppercase tracking-wider block mt-1">
                        Regular price waived during launch
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-1.5 text-xs text-[#525560] mt-2 font-medium">
                    <Clock size={13} className="text-gold" />
                    <span>Duration: <strong>{plan.durationDays} Days Active</strong></span>
                  </div>
                </div>

                {/* Features List */}
                <ul className="space-y-3 text-xs text-[#2D2F36] mb-6">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check size={14} className="text-[#0A4D3C] shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <Link
                  href="/sell"
                  className={`w-full py-3 rounded-xl text-xs font-bold text-center block transition-colors ${
                    plan.isPopular
                      ? "bg-gold text-[#151518] hover:bg-[#A8832D] hover:text-white shadow-sm"
                      : "bg-[#FAF8F4] text-[#151518] border border-[#E9E3D5] hover:border-gold hover:bg-white"
                  }`}
                >
                  List Under This Tier (Free)
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* ── Duration & Featuring Breakdown ── */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E9E3D5] shadow-sm mb-16">
          <h3 className="font-serif text-2xl font-bold text-[#151518] mb-4">
            How Duration & Featuring Concepts Work on Azytion GemTrade
          </h3>
          <p className="text-xs text-[#666974] leading-relaxed mb-6 max-w-3xl">
            As our marketplace evolves, listing costs will be calculated strictly based on duration and optional prominence features, giving sellers flexibility to control their marketing investments.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-[#555866]">
            <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] space-y-2">
              <h4 className="font-serif font-bold text-sm text-[#151518] flex items-center gap-1.5">
                <Clock size={15} className="text-gold" /> Flexible Listing Durations
              </h4>
              <p>
                Choose from 30, 90, 180, or 365 days active duration. Unsold stones can be renewed with fresh market pricing or archived at any time from your seller dashboard.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] space-y-2">
              <h4 className="font-serif font-bold text-sm text-[#151518] flex items-center gap-1.5">
                <Sparkles size={15} className="text-gold" /> Homepage & Hero Featuring
              </h4>
              <p>
                Featured listings rotate on the Azytion homepage hero slider, category header banners, and weekly private intelligence dispatches sent to vetted high-jewelry ateliers.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] space-y-2">
              <h4 className="font-serif font-bold text-sm text-[#151518] flex items-center gap-1.5">
                <Zap size={15} className="text-gold" /> VIP Broker Presentation
              </h4>
              <p>
                High-carat investment lots ($50K+) receive personal representation by our licensed gemologists at trade salons and private viewing vaults in Geneva, Dubai, and Bangkok.
              </p>
            </div>
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="max-w-3xl mx-auto space-y-4">
          <h3 className="font-serif text-2xl font-bold text-[#151518] text-center mb-6">
            Pricing FAQ
          </h3>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E3D5] text-xs">
            <h4 className="font-bold text-[#151518] mb-1">When will regular listing fees begin?</h4>
            <p className="text-[#666974] leading-relaxed">
              Our free launch promotion is locked in for all founding sellers for at least 6 months. Any stones submitted during the launch will remain free for their full 180-day duration even after fees are introduced.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-[#E9E3D5] text-xs">
            <h4 className="font-bold text-[#151518] mb-1">Are there any hidden escrow or wire fees?</h4>
            <p className="text-[#666974] leading-relaxed">
              None. During the launch campaign, escrow handling and inspection verification are subsidized by Azytion GemTrade.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
