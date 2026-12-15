"use client";

import Link from "next/link";
import { MessageCircle, Heart, GitCompare, ShieldCheck, MapPin, Sparkles, ArrowRight } from "lucide-react";
import { cn, buildProductWhatsAppMessage } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useCompare } from "@/context/CompareContext";
import { useCurrency } from "@/context/CurrencyContext";
import { useWhatsApp } from "@/context/WhatsAppContext";
import QuickView from "@/components/ui/QuickView";
import { useState } from "react";
import { Product } from "@/lib/types";
import toast from "react-hot-toast";

export default function ProductCard({ product }: { product: Product }) {
  const { add, remove, isInWishlist } = useWishlist();
  const { add: addCompare, remove: removeCompare, isInCompare, items: compareItems } = useCompare();
  const { formatPrice } = useCurrency();
  const { openWhatsApp } = useWhatsApp();
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const inWishlist = isInWishlist(product.id);
  const inCompare = isInCompare(product.id);
  const displayImage = product.images?.[0] || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";

  const carat = product.carat;
  const origin = product.origin;
  const cutShape = product.cutShape || (product.specifications ? product.specifications["Shape & Cut"] || product.specifications["Shape"] : "");
  const certLab = product.certLab || product.badge || "Certified";

  const whatsappMessage = buildProductWhatsAppMessage(product);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inWishlist) {
      remove(product.id);
      toast("Removed from Private Vault", { icon: "🔒" });
    } else {
      add({
        id: product.id,
        name: product.name,
        slug: product.slug,
        image: displayImage,
        category: product.category,
      });
      toast.success(`${product.name} saved to Vault`);
    }
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (inCompare) {
      removeCompare(product.id);
      toast("Removed from Compare", { icon: "⚖️" });
    } else if (compareItems.length < 3) {
      addCompare({
        id: product.id,
        name: product.name,
        slug: product.slug,
        image: displayImage,
        category: product.category,
        specifications: product.specifications,
        features: product.features,
        shortDescription: product.shortDescription || product.short_description,
      });
      toast.success("Added to Spec Comparison");
    } else {
      toast.error("You can compare up to 3 gemstones at once");
    }
  };

  const handleWhatsApp = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    openWhatsApp({
      message: whatsappMessage,
      stone: {
        name: product.name,
        carat: product.carat,
        price: product.price,
        modelNumber: product.modelNumber,
        image: displayImage,
      },
    });
  };

  return (
    <>
      <div className="group rounded-2xl bg-white border border-slate-200/90 hover:border-gold/80 hover:shadow-[0_20px_60px_rgba(197,158,63,0.12)] hover:-translate-y-2 transition-all duration-500 flex flex-col overflow-hidden relative">
        {/* ── Image Container with subtle sheen ── */}
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
          <Link href={`/gemstones/${product.slug}`} className="block w-full h-full">
            <img
              src={displayImage}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              loading="lazy"
            />
          </Link>

          {/* Gentle vignette gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

          {/* Top-Left Lab Pill */}
          <div className="absolute top-2.5 left-2.5 z-10">
            <span className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md text-[9px] sm:text-[10px] font-bold text-slate-900 border border-slate-200/90 shadow-sm flex items-center gap-1">
              <ShieldCheck size={11} className="text-emerald-600" />
              <span>{certLab}</span>
            </span>
          </div>

          {/* Top-Right Wishlist & Compare Buttons */}
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
            <button
              onClick={handleCompare}
              className={cn(
                "w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-200 shadow-sm border cursor-pointer backdrop-blur-md",
                inCompare
                  ? "bg-[#0B192C] text-gold border-gold/40 shadow-gold/20"
                  : "bg-white/90 text-slate-700 border-slate-200 hover:text-gold hover:bg-white"
              )}
              title={inCompare ? "Remove from Compare" : "Compare Specs"}
            >
              <GitCompare size={12} />
            </button>

            <button
              onClick={handleWishlist}
              className={cn(
                "w-7 h-7 sm:w-8 sm:h-8 rounded-xl flex items-center justify-center transition-all duration-200 shadow-sm border cursor-pointer backdrop-blur-md",
                inWishlist
                  ? "bg-[#881337] text-white border-[#881337] shadow-rose-950/20"
                  : "bg-white/90 text-slate-700 border-slate-200 hover:text-[#881337] hover:bg-white"
              )}
              title={inWishlist ? "Remove from Vault" : "Save to Vault"}
            >
              <Heart size={12} className={inWishlist ? "fill-white" : ""} />
            </button>
          </div>

          {/* Carat & Shape Badge */}
          <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 z-10">
            {carat && (
              <span className="px-2 py-0.5 rounded-md bg-black/85 backdrop-blur-md text-white font-mono text-[10px] sm:text-[11px] font-bold border border-white/10 shadow-sm">
                {carat} ct
              </span>
            )}
            {cutShape && (
              <span className="hidden sm:inline-block px-2 py-0.5 rounded-md bg-white/95 backdrop-blur-md text-slate-800 text-[10px] font-semibold border border-slate-200 shadow-sm">
                {cutShape}
              </span>
            )}
          </div>
        </div>

        {/* ── Content Body ── */}
        <div className="p-3.5 sm:p-5 flex flex-col flex-1 justify-between bg-white space-y-2.5 sm:space-y-4">
          <div>
            {/* Origin & Lot Code */}
            <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-slate-500 font-medium mb-1">
              <span className="flex items-center gap-1 truncate mr-1">
                <MapPin size={11} className="text-gold shrink-0" />
                <span className="truncate">{origin || "Verified Origin"}</span>
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded border border-slate-200/60 shrink-0">
                {product.modelNumber || "AZ-GEM"}
              </span>
            </div>

            {/* Title */}
            <Link href={`/gemstones/${product.slug}`}>
              <h3 className="font-serif text-xs sm:text-[15px] font-bold text-[#0F172A] group-hover:text-gold transition-colors line-clamp-2 leading-snug">
                {product.name}
              </h3>
            </Link>

            {/* Spec Pills */}
            <div className="hidden sm:flex flex-wrap items-center gap-1.5 mt-2.5">
              {product.colorGrade && (
                <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium border border-slate-200/60">
                  {product.colorGrade}
                </span>
              )}
              {product.treatment && (
                <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-medium border border-emerald-200/70">
                  {product.treatment}
                </span>
              )}
            </div>
          </div>

          {/* Price & Primary Action Row */}
          <div className="pt-2.5 sm:pt-3 border-t border-slate-100 flex items-center justify-between mt-auto">
            <div>
              <span className="block text-[8.5px] sm:text-[9.5px] uppercase tracking-wider text-slate-400 font-bold hidden sm:block">
                Asking Value
              </span>
              <span className="font-serif text-sm sm:text-lg font-bold text-slate-900 group-hover:text-gold transition-colors">
                {formatPrice(product.price)}
              </span>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <button
                onClick={handleWhatsApp}
                className="p-1.5 sm:p-2 rounded-xl bg-slate-50 hover:bg-[#25D366] text-slate-600 hover:text-white border border-slate-200 hover:border-transparent transition-all cursor-pointer shadow-2xs hover:scale-105"
                title="Select Azytion WhatsApp Broker Desk"
              >
                <MessageCircle size={13} className="sm:hidden" />
                <MessageCircle size={15} className="hidden sm:block" />
              </button>

              <Link
                href={`/gemstones/${product.slug}`}
                className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-[#0B192C] text-white text-[10px] sm:text-xs font-bold hover:bg-gold hover:text-[#0B192C] transition-all duration-200 shadow-sm hover:shadow-gold/20 flex items-center gap-1 group/btn"
              >
                <span>Inspect</span>
                <ArrowRight size={11} className="hidden sm:inline-block group-hover/btn:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </div>

        {/* Subtle gold accent underline on hover */}
        <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-gold via-[#EBD8AC] to-gold transition-all duration-300" />
      </div>

      {quickViewOpen && (
        <QuickView
          product={product}
          isOpen={quickViewOpen}
          onClose={() => setQuickViewOpen(false)}
        />
      )}
    </>
  );
}
