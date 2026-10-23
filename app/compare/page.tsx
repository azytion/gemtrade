"use client";

import { useCompare } from "@/context/CompareContext";
import Link from "next/link";
import { GitCompare, X, ArrowLeft, Check, Minus, MessageCircle, Diamond } from "lucide-react";
import { buildProductWhatsAppMessage } from "@/lib/utils";

export default function ComparePage() {
  const { items, remove, clear } = useCompare();

  if (items.length < 2) {
    return (
      <div className="min-h-screen bg-white py-16 sm:py-24 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="w-16 h-16 bg-slate-50 rounded-3xl flex items-center justify-center mx-auto border border-slate-200 text-gold shadow-xs">
            <GitCompare size={32} />
          </div>
          <h1 className="font-serif text-3xl font-bold text-slate-900">
            Compare Precious Gemstones
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
            Select at least 2 gemstones from our marketplace vault to evaluate carats, dimensions, cuts, color grades, and laboratory certificates side-by-side.
          </p>
          <div>
            <Link
              href="/gemstones"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-gold hover:text-slate-950 text-white text-xs font-bold transition-colors shadow-xs"
            >
              <Diamond size={14} />
              <span>Browse Certified Gemstones</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Collect all unique specifications
  const allSpecKeys = Array.from(
    new Set(items.flatMap((item) => Object.keys(item.specifications || {})))
  );

  return (
    <div className="min-h-screen bg-white py-10 sm:py-16 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-medium">
              <Link href="/" className="hover:text-gold transition-colors">Home</Link>
              <span>/</span>
              <span className="text-slate-900 font-bold">Gemstone Comparison Matrix</span>
            </div>
            <h1 className="font-serif text-3xl font-bold text-slate-900">
              Side-by-Side Gemological Evaluation
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/gemstones"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-gold transition-colors"
            >
              <ArrowLeft size={14} /> Add More Gems
            </Link>
            <button
              onClick={clear}
              className="text-xs font-bold text-rose-600 hover:underline"
            >
              Clear Matrix
            </button>
          </div>
        </div>

        {/* Matrix Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xs overflow-x-auto">
          <div style={{ minWidth: "750px" }}>
            {/* Top Row: Cards */}
            <div
              className="grid border-b border-slate-200 bg-slate-50/70"
              style={{ gridTemplateColumns: `220px repeat(${items.length}, 1fr)` }}
            >
              <div className="p-6 border-r border-slate-200 flex items-end">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Selected Lots ({items.length})
                </span>
              </div>

              {items.map((gem) => (
                <div key={gem.id} className="p-6 border-r border-slate-200 last:border-r-0 relative">
                  <button
                    onClick={() => remove(gem.id)}
                    className="absolute top-4 right-4 w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-400 flex items-center justify-center transition-colors shadow-xs"
                    title="Remove from matrix"
                  >
                    <X size={13} />
                  </button>

                  <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-white border border-slate-200 mb-4 shadow-xs">
                    <img
                      src={gem.image}
                      alt={gem.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <span className="text-[10px] font-bold uppercase tracking-wider text-gold block mb-1">
                    {gem.category?.replace(/-/g, " ")}
                  </span>
                  <Link href={`/gemstones/${gem.slug}`}>
                    <h3 className="font-serif text-sm font-bold text-slate-900 hover:text-gold transition-colors line-clamp-2 leading-snug mb-3">
                      {gem.name}
                    </h3>
                  </Link>

                  <div className="flex gap-2">
                    <Link
                      href={`/gemstones/${gem.slug}`}
                      className="flex-1 text-center py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-gold hover:text-slate-950 transition-colors"
                    >
                      Dossier
                    </Link>
                    <a
                      href={`https://wa.me/94723344070?text=${encodeURIComponent(buildProductWhatsAppMessage(gem))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center hover:bg-emerald-700 transition-colors"
                      title="Inquire on WhatsApp (+94 72 3344 070)"
                    >
                      <MessageCircle size={14} />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Specifications Comparison Rows */}
            {allSpecKeys.map((key) => (
              <div
                key={key}
                className="grid border-b border-slate-100 hover:bg-slate-50/50 transition-colors text-xs"
                style={{ gridTemplateColumns: `220px repeat(${items.length}, 1fr)` }}
              >
                <div className="p-4 font-bold text-slate-900 border-r border-slate-200 bg-slate-50/40">
                  {key}
                </div>
                {items.map((gem) => (
                  <div key={gem.id} className="p-4 text-slate-600 border-r border-slate-200 last:border-r-0">
                    {gem.specifications?.[key] || <Minus size={13} className="text-slate-300" />}
                  </div>
                ))}
              </div>
            ))}

            {/* Features Row */}
            <div
              className="grid border-b border-slate-100 text-xs"
              style={{ gridTemplateColumns: `220px repeat(${items.length}, 1fr)` }}
            >
              <div className="p-4 font-bold text-slate-900 border-r border-slate-200 bg-slate-50/40">
                Key Highlights
              </div>
              {items.map((gem) => (
                <div key={gem.id} className="p-4 border-r border-slate-200 last:border-r-0 space-y-1.5">
                  {gem.features?.map((f, i) => (
                    <div key={i} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                      <Check size={12} className="text-emerald-700 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </div>
                  )) || <Minus size={13} className="text-slate-300" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
