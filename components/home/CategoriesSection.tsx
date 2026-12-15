"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Diamond, ShieldCheck } from "lucide-react";
import { GEMSTONE_CATEGORIES } from "@/lib/gemstones-data";
import { Category } from "@/lib/types";

interface CategoriesSectionProps {
  initialCategories?: Category[];
}

export default function CategoriesSection({ initialCategories }: CategoriesSectionProps) {
  const [categories, setCategories] = useState<Category[]>(
    initialCategories && initialCategories.length > 0 ? initialCategories : GEMSTONE_CATEGORIES
  );

  const loadCategories = async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setCategories(data);
        }
      }
    } catch (err) {
      console.error("Failed to load categories from API:", err);
    }
  };

  useEffect(() => {
    if (!initialCategories || initialCategories.length === 0) {
      loadCategories();
    }
    window.addEventListener("focus", loadCategories);
    return () => window.removeEventListener("focus", loadCategories);
  }, [initialCategories]);

  return (
    <section className="py-20 sm:py-28 bg-[#FAFAF7] border-b border-slate-200/90 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E3D0B0] text-[10px] font-bold uppercase tracking-widest text-[#8A681F] shadow-2xs">
              <Sparkles size={11} className="text-gold" />
              <span>Certified Collections</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Explore Certified Gemstone Varieties
            </h2>
            <p className="text-sm text-slate-600 max-w-xl font-normal leading-relaxed">
              Direct access to authenticated loose precious stones, investment corundum, and rare collector crystals from premier global mines.
            </p>
          </div>

          <Link
            href="/gemstones"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-800 hover:border-gold hover:text-gold transition-all shadow-xs group"
          >
            <span>Browse All Collections</span>
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-gold" />
          </Link>
        </div>

        {/* Categories Grid: 2 columns on mobile, 2 on sm, 4 on lg */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id || cat.slug}
              href={`/gemstones?category=${cat.slug}`}
              className="group rounded-2xl bg-white border border-slate-200/90 hover:border-gold hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={cat.image || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"}
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                  loading="lazy"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Top-Right Category Icon */}
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-6 h-6 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl bg-white/95 backdrop-blur-md flex items-center justify-center text-xs sm:text-sm shadow-sm border border-white/40 group-hover:scale-110 transition-transform">
                  {cat.icon || "💎"}
                </div>

                {/* Bottom Carat/Lot Count Pill */}
                <div className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-md sm:rounded-lg bg-black/70 backdrop-blur-md text-white text-[9px] sm:text-[11px] font-semibold flex items-center gap-1 sm:gap-1.5 border border-white/10">
                  <Diamond size={10} className="text-gold" />
                  <span>{cat.productCount ?? cat.product_count ?? 0} Lots</span>
                </div>
              </div>

              <div className="p-3 sm:p-5 flex flex-col flex-1 justify-between bg-white">
                <div>
                  <h3 className="font-serif text-xs sm:text-base font-bold text-[#0F172A] group-hover:text-gold transition-colors mb-1 sm:mb-1.5 line-clamp-1 leading-snug">
                    {cat.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-slate-500 line-clamp-2 leading-relaxed font-normal hidden sm:block">
                    {cat.description}
                  </p>
                </div>

                <div className="mt-2 sm:mt-4 pt-2 sm:pt-3 border-t border-slate-100 flex items-center justify-between text-[10px] sm:text-xs">
                  <span className="font-bold text-gold group-hover:text-[#A8832D] flex items-center gap-1">
                    <span>Inspect</span> <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="text-[9px] sm:text-[10px] text-slate-400 font-mono hidden sm:flex items-center gap-1">
                    <ShieldCheck size={11} className="text-emerald-600" /> GIA / GRS
                  </span>
                </div>
              </div>

              {/* Hover gold reveal bottom line */}
              <div className="h-0.5 w-0 group-hover:w-full bg-gradient-to-r from-gold via-[#EBD8AC] to-gold transition-all duration-300" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
