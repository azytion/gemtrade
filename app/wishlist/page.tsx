"use client";

import { useWishlist } from "@/context/WishlistContext";
import Link from "next/link";
import { Heart, X, MessageCircle, Diamond } from "lucide-react";
import { buildProductWhatsAppMessage } from "@/lib/utils";

export default function WishlistPage() {
  const { items, remove, clear } = useWishlist();

  return (
    <div className="min-h-screen bg-white py-10 sm:py-16 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-8 font-medium">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <span className="text-slate-900 font-bold">Private Gemstone Vault</span>
        </div>

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 pb-6 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-700 mb-2">
              <Heart size={11} className="text-rose-600 fill-rose-600" />
              <span>Saved Lots</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
              Private Gemstone Vault
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {items.length === 0
                ? "Your private vault is empty"
                : `${items.length} precious stone${items.length > 1 ? "s" : ""} saved for review`}
            </p>
          </div>

          {items.length > 0 && (
            <button
              onClick={clear}
              className="text-xs font-bold text-rose-600 hover:underline"
            >
              Clear Entire Vault
            </button>
          )}
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="bg-slate-50/60 rounded-3xl p-14 text-center border border-slate-200 space-y-5 max-w-xl mx-auto shadow-xs">
            <div className="w-16 h-16 rounded-3xl bg-white border border-slate-200 flex items-center justify-center mx-auto text-rose-600 shadow-xs">
              <Heart size={28} />
            </div>
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              No Gemstones Saved Yet
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-normal">
              Explore our global marketplace and click the heart icon on any certified sapphire, ruby, or emerald to save lots to your private vault.
            </p>
            <div>
              <Link
                href="/gemstones"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 hover:bg-gold hover:text-slate-950 text-white text-xs font-bold transition-colors shadow-xs"
              >
                <Diamond size={14} />
                <span>Explore Certified Gemstones</span>
              </Link>
            </div>
          </div>
        ) : (
          /* Grid of Saved Gemstones */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((gem) => (
              <div
                key={gem.id}
                className="group relative rounded-2xl bg-white border border-slate-200 hover:border-gold hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-50">
                  <img
                    src={gem.image}
                    alt={gem.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <button
                    onClick={() => remove(gem.id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-slate-200 text-slate-500 hover:text-rose-600 hover:border-rose-400 flex items-center justify-center transition-colors shadow-xs"
                    title="Remove from vault"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gold block mb-1">
                      {gem.category?.replace(/-/g, " ")}
                    </span>
                    <Link href={`/gemstones/${gem.slug}`}>
                      <h3 className="font-serif text-sm font-bold text-slate-900 hover:text-gold transition-colors line-clamp-2 leading-snug mb-3">
                        {gem.name}
                      </h3>
                    </Link>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                    <Link
                      href={`/gemstones/${gem.slug}`}
                      className="flex-1 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-gold hover:text-slate-950 transition-colors text-center"
                    >
                      Inspect Dossier
                    </Link>
                    <a
                      href={`https://wa.me/94723344070?text=${encodeURIComponent(buildProductWhatsAppMessage(gem))}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors"
                      title="Inquire on WhatsApp (+94 72 3344 070)"
                    >
                      <MessageCircle size={15} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
