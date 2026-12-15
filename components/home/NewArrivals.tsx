"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { FEATURED_GEMSTONES } from "@/lib/gemstones-data";
import { Product } from "@/lib/types";
import ProductCard from "@/components/products/ProductCard";

interface NewArrivalsProps {
  initialProducts?: Product[];
}

export default function NewArrivals({ initialProducts }: NewArrivalsProps) {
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
      console.error("Failed to load new arrivals:", err);
    }
  };

  useEffect(() => {
    if (!initialProducts || initialProducts.length === 0) {
      loadProducts();
    }
    window.addEventListener("focus", loadProducts);
    return () => window.removeEventListener("focus", loadProducts);
  }, [initialProducts]);

  const newGems = products.filter((g) => g.isNew || (g as any).is_new).slice(0, 4);
  const displayGems = newGems.length > 0 ? newGems : products.slice(0, 4);

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-slate-50 text-slate-700 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full mb-2.5 border border-slate-200">
              <Sparkles size={11} className="text-gold" />
              <span>Newly Published Lots</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900">
              Recent Direct-From-Mine Listings
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 font-normal">
              Freshly authenticated consignments and direct dealer submissions added this week.
            </p>
          </div>
          <Link
            href="/gemstones"
            className="inline-flex items-center gap-1.5 text-gold font-bold hover:text-[#A8832D] hover:gap-2 transition-all duration-200 shrink-0 text-xs tracking-wider uppercase"
          >
            Explore All New <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {displayGems.map((gem) => (
            <ProductCard key={gem.id} product={gem} />
          ))}
        </div>
      </div>
    </section>
  );
}
