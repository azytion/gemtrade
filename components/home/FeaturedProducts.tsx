"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Diamond } from "lucide-react";
import { FEATURED_GEMSTONES } from "@/lib/gemstones-data";
import { Product } from "@/lib/types";
import ProductCard from "@/components/products/ProductCard";

const FILTER_TABS = [
  { id: "all", label: "All Curated Gems" },
  { id: "sapphires", label: "Royal Sapphires" },
  { id: "rubies", label: "Burmese Rubies" },
  { id: "emeralds", label: "Muzo Emeralds" },
  { id: "spinels", label: "Rare & Spinel" },
];

interface FeaturedProductsProps {
  initialProducts?: Product[];
}

export default function FeaturedProducts({ initialProducts }: FeaturedProductsProps) {
  const [activeTab, setActiveTab] = useState("all");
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
      console.error("Failed to load products from API:", err);
    }
  };

  useEffect(() => {
    if (!initialProducts || initialProducts.length === 0) {
      loadProducts();
    }
    window.addEventListener("focus", loadProducts);
    return () => window.removeEventListener("focus", loadProducts);
  }, [initialProducts]);

  const filtered = products.filter((gem) => {
    if (activeTab === "all") return true;
    if (activeTab === "sapphires") return gem.category === "sapphires";
    if (activeTab === "rubies") return gem.category === "rubies";
    if (activeTab === "emeralds") return gem.category === "emeralds";
    if (activeTab === "spinels") {
      return gem.category === "spinels" || gem.category === "tourmalines" || gem.category === "alexandrite";
    }
    return true;
  });

  return (
    <section className="py-20 sm:py-28 bg-slate-50/60 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-700">
              <Sparkles size={11} className="text-gold" />
              <span>Investment Grade Showcase</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
              Featured Certified Gemstones
            </h2>
            <p className="text-sm text-slate-600 max-w-xl font-normal leading-relaxed">
              Curated museum-grade unheated gems verified by international laboratories, currently available for global acquisition or private inspection.
            </p>
          </div>

          <Link
            href="/gemstones"
            className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs font-bold text-gold hover:text-[#A8832D] transition-colors group"
          >
            <span>View Full Vault</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 mb-10 pb-1">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 border ${
                activeTab === tab.id
                  ? "bg-[#0B192C] text-white border-[#0B192C] shadow-sm"
                  : "bg-white text-slate-600 border-slate-200 hover:border-gold hover:text-gold"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Gemstone Grid: 2 columns on mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {filtered.slice(0, 8).map((gem) => (
            <ProductCard key={gem.id} product={gem} />
          ))}
        </div>

        {/* Bottom Banner Prompt to Sell */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
              <Diamond size={22} className="text-gold" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-bold text-[#0F172A]">
                Do you own exceptional certified gemstones?
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                List them on Azytion GemTrade for free during our Global Launch phase. We handle verification, buyer inquiry, and escrow delivery.
              </p>
            </div>
          </div>

          <Link
            href="/sell"
            className="shrink-0 px-6 py-3 rounded-xl bg-[#0B192C] text-white hover:bg-gold hover:text-[#0B192C] text-xs font-bold transition-colors shadow-xs"
          >
            List Your Gem (Free)
          </Link>
        </div>
      </div>
    </section>
  );
}
