"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FEATURED_GEMSTONES } from "@/lib/gemstones-data";
import { Product } from "@/lib/types";
import { useCurrency } from "@/context/CurrencyContext";
import { MapPin, Sparkles, ArrowRight } from "lucide-react";

interface ProductMarqueeProps {
  initialProducts?: Product[];
}

export default function ProductMarquee({ initialProducts }: ProductMarqueeProps) {
  const { formatPrice } = useCurrency();
  const [products, setProducts] = useState<Product[]>(
    initialProducts && initialProducts.length > 0 ? initialProducts : FEATURED_GEMSTONES
  );

  const loadProducts = async () => {
    try {
      const res = await fetch("/api/products", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      }
    } catch (err) {
      console.error("Failed to load marquee products:", err);
    }
  };

  useEffect(() => {
    if (!initialProducts || initialProducts.length === 0) {
      loadProducts();
    }
    window.addEventListener("focus", loadProducts);
    return () => window.removeEventListener("focus", loadProducts);
  }, [initialProducts]);

  const items = [...products, ...products];

  return (
    <section className="py-7 bg-[#FAF9F5] border-b border-slate-200 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-gold animate-pulse" />
          <h2 className="text-[11px] sm:text-xs uppercase tracking-[0.22em] font-bold text-slate-800 flex items-center gap-1.5">
            <Sparkles size={13} className="text-gold" />
            <span>Curated Museum-Grade Lots • Live Ticker</span>
          </h2>
        </div>
        <Link
          href="/gemstones"
          className="text-xs font-bold text-gold hover:text-[#A8832D] transition-colors flex items-center gap-1 group"
        >
          <span>View All Vault Lots</span>
          <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      <div className="relative w-full overflow-hidden">
        {/* Soft edge gradient fades */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#FAF9F5] via-[#FAF9F5]/80 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#FAF9F5] via-[#FAF9F5]/80 to-transparent z-10 pointer-events-none" />

        <div className="flex gap-4 animate-marquee py-2 w-max">
          {items.map((gem, idx) => (
            <Link
              key={`${gem.id}-${idx}`}
              href={`/gemstones/${gem.slug}`}
              className="group shrink-0 flex items-center gap-3.5 p-3 rounded-2xl border border-slate-200/90 bg-white hover:border-gold hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 w-[330px] sm:w-[350px] h-[100px] overflow-hidden shadow-xs border-l-4 border-l-gold/80"
            >
              {/* Image Box with Lab overlay */}
              <div className="w-[76px] h-[76px] rounded-xl overflow-hidden bg-slate-100 border border-slate-200/80 shrink-0 relative">
                <img
                  src={gem.images?.[0] || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85"}
                  alt={gem.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=85";
                  }}
                />
                {(gem.certLab || (gem as any).cert_lab) && (
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/80 backdrop-blur-xs text-white text-[8px] font-bold font-mono">
                    {gem.certLab || (gem as any).cert_lab}
                  </span>
                )}
              </div>

              {/* Complete Content Specifications */}
              <div className="min-w-0 flex-1 flex flex-col justify-between h-[76px]">
                {/* Line 1: Carat & Shape & Unheated Pill */}
                <div className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-1.5 font-mono text-gold font-bold">
                    <span>{gem.carat || (gem as any).specifications?.["Carat Weight"] || "—"} ct</span>
                    <span>•</span>
                    <span className="truncate max-w-[105px] text-slate-700 font-sans font-medium">
                      {gem.cutShape || (gem as any).cut_shape || (gem as any).specifications?.["Shape & Cut"] || "Natural"}
                    </span>
                  </div>
                  {gem.treatment?.toLowerCase().includes("unheated") && (
                    <span className="px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold text-[8.5px] border border-emerald-200">
                      Unheated
                    </span>
                  )}
                </div>

                {/* Line 2: Full Gemstone Title */}
                <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 truncate group-hover:text-gold transition-colors leading-tight">
                  {gem.name}
                </h3>

                {/* Line 3: Origin & Asking Price */}
                <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 truncate max-w-[140px]">
                    <MapPin size={10} className="text-gold shrink-0" />
                    <span className="truncate">{gem.origin || "Verified Origin"}</span>
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-950 font-sans group-hover:text-gold transition-colors">
                    {formatPrice(gem.price || 0)}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
