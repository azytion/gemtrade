"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Diamond, ShieldCheck, Globe, Mail, Phone,
  Lock, Award, Sparkles, ArrowRight, MessageCircle,
} from "lucide-react";
import { GEMSTONE_CATEGORIES, TRUST_LABS } from "@/lib/gemstones-data";
import { useWhatsApp } from "@/context/WhatsAppContext";

interface FooterProps {
  initialCategories?: any[];
}

export default function Footer({ initialCategories }: FooterProps) {
  const { openWhatsApp } = useWhatsApp();
  const [categories, setCategories] = useState<any[]>(
    initialCategories && initialCategories.length > 0 ? initialCategories : GEMSTONE_CATEGORIES
  );

  const loadFooterCategories = async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      }
    } catch (err) {
      console.error("Footer categories fetch error:", err);
    }
  };

  useEffect(() => {
    if (!initialCategories || initialCategories.length === 0) {
      loadFooterCategories();
    }
    window.addEventListener("focus", loadFooterCategories);
    return () => window.removeEventListener("focus", loadFooterCategories);
  }, [initialCategories]);
  return (
    <footer className="bg-white border-t border-slate-200 text-slate-900 mt-20">
      {/* ── Trust & Verification Highlights Ribbon ── */}
      <div className="bg-slate-50/70 border-b border-slate-200/80 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs text-emerald-700">
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Authenticated Provenance
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Every listed gemstone is vetted with independent reports from GIA, Gübelin, GRS, or SSEF.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs text-slate-800">
                <Lock size={18} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Insured Escrow Protection
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Funds held securely in escrow until buyer physical inspection and lab verification window closes.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs text-gold">
                <Globe size={18} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Armored Global Logistics
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Fully insured worldwide transit through Malca-Amit, Ferrari Express, and customs bonded vaults.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-xs text-gold">
                <Sparkles size={18} />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Free Seller Onboarding
                </h4>
                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">
                  Limited-time launch offer: 0 listing fees and 0% marketplace commission for verified dealers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Footer Directory ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand & Direct Contact Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl overflow-hidden bg-white border border-slate-200 p-0.5 flex items-center justify-center shadow-xs group-hover:border-gold transition-colors shrink-0">
                <img
                  src="/azytion-logo.png"
                  alt="Azytion GemTrade"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col">
                <div className="flex items-baseline tracking-tight">
                  <span className="font-sans text-lg font-black text-slate-950 leading-none">
                    AZYTION
                  </span>
                  <span className="font-sans text-lg font-bold text-gold ml-1 leading-none">
                    GEMTRADE
                  </span>
                </div>
                <span className="text-[10px] font-semibold tracking-normal text-slate-500 block leading-tight mt-0.5">
                  Global Gemstone Marketplace
                </span>
              </div>
            </Link>

            <p className="text-xs text-slate-600 leading-relaxed max-w-sm">
              The premier international digital trade salon connecting certified gemstone miners, dealers, and master lapidaries with high jewelry houses and discerning collectors worldwide.
            </p>

            <div className="space-y-2 pt-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Phone size={13} className="text-gold shrink-0" />
                <span className="font-semibold text-slate-900">Phone:</span>
                <span className="space-x-1">
                  <a href="tel:+94723344070" className="hover:text-gold transition-colors font-medium text-slate-800">
                    +94 72 3344 070
                  </a>
                  <span>/</span>
                  <a href="tel:+94755331445" className="hover:text-gold transition-colors font-medium text-slate-800">
                    +94 75 533 1445
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-2">
                <Mail size={13} className="text-gold shrink-0" />
                <span className="font-semibold text-slate-900">Email:</span>
                <a href="mailto:azytionlk@gmail.com" className="hover:text-gold transition-colors font-medium text-slate-800">
                  azytionlk@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-2">
                <MessageCircle size={13} className="text-emerald-600 shrink-0" />
                <span className="font-semibold text-slate-900">WhatsApp Desk:</span>
                <button
                  onClick={() => openWhatsApp({
                    message: "Hello Azytion GemTrade Desk,\n\nI would like to inquire about certified gemstones and trading services."
                  })}
                  className="text-emerald-700 font-medium hover:underline cursor-pointer text-left"
                >
                  Direct VIP Lines (+94 72 3344 070 / +94 75 533 1445)
                </button>
              </div>

              <div className="flex items-center gap-2 pt-1 text-slate-500">
                <span className="font-semibold text-slate-900">Global Hub:</span>
                <span>World Trade Center, Echelon Square, Colombo 01, Sri Lanka</span>
              </div>
            </div>

            {/* Newsletter */}
            <div className="pt-3">
              <h5 className="text-[11px] font-bold uppercase tracking-wider text-slate-900 mb-2">
                Gemological Intelligence Dispatch
              </h5>
              <form onSubmit={(e) => e.preventDefault()} className="flex items-center max-w-sm gap-2">
                <input
                  type="email"
                  placeholder="Enter email for private lot notifications"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-gold focus:bg-white transition-colors text-slate-900 placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white hover:bg-gold hover:text-slate-950 text-xs font-bold shrink-0 transition-colors"
                >
                  Join
                </button>
              </form>
            </div>
          </div>

          {/* Gemstone Varieties */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Precious Varieties
            </h4>
            <ul className="space-y-2 text-xs">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id || cat.slug}>
                  <Link
                    href={`/gemstones?category=${cat.slug}`}
                    className="text-slate-600 hover:text-gold transition-colors flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                    <span className="text-[10px] text-slate-400">({cat.productCount ?? cat.product_count ?? 0})</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/gemstones"
                  className="text-gold font-semibold hover:underline inline-flex items-center gap-1 pt-1"
                >
                  View All Gemstones <ArrowRight size={11} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Seller Services */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Seller Concierge
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/sell" className="hover:text-gold transition-colors font-medium text-slate-900 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  List a Gemstone (Free)
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-gold transition-colors">
                  Listing Plans & Duration
                </Link>
              </li>
              <li>
                <Link href="/sell#concierge" className="hover:text-gold transition-colors">
                  Gemological Verification Process
                </Link>
              </li>
              <li>
                <Link href="/how-it-works#seller-guide" className="hover:text-gold transition-colors">
                  Seller Payout & Escrow Terms
                </Link>
              </li>
              <li>
                <Link href="/sell#faq" className="hover:text-gold transition-colors">
                  Dealer Onboarding FAQ
                </Link>
              </li>
              <li>
                <button
                  onClick={() => openWhatsApp({
                    message: "Hello Azytion GemTrade Desk,\n\nI am a gemstone dealer/miner interested in listing lots in the marketplace during the free launch tier."
                  })}
                  className="hover:text-gold transition-colors text-emerald-700 font-medium inline-flex items-center gap-1 cursor-pointer"
                >
                  <MessageCircle size={12} />
                  <span>WhatsApp Dealer Desk</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Trust & Company */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 mb-4">
              Trust & Advisory
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link href="/how-it-works" className="hover:text-gold transition-colors">
                  How Escrow Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold transition-colors">
                  About Azytion GemTrade
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-gold transition-colors">
                  Gemstone Comparison Matrix
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-gold transition-colors">
                  Private Vault / Saved Lots
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold transition-colors">
                  Contact & Viewing Rooms
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-gold transition-colors">
                  Marketplace Terms of Trade
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-gold transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Trust Labs Seal Bar ── */}
        <div className="mt-12 pt-7 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Award size={15} className="text-gold" />
            <span>Recognized Independent Gemological Authorities:</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            {TRUST_LABS.map((lab) => (
              <span
                key={lab.name}
                className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-bold text-slate-700 hover:border-gold/60 transition-colors"
                title={lab.full}
              >
                {lab.name} <span className="opacity-60 font-normal">{lab.flag}</span>
              </span>
            ))}
          </div>
        </div>

        {/* ── Bottom Copyright ── */}
        <div className="mt-7 pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Azytion GemTrade. All rights reserved. Global Gemstone Marketplace.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms" className="hover:text-gold transition-colors">Terms of Trade</Link>
            <Link href="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-gold transition-colors">Concierge Desk</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
