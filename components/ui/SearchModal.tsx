"use client";

import { useState, useEffect, useRef } from "react";
import { Search, X, ArrowRight, Diamond, ShieldCheck, MapPin } from "lucide-react";
import Link from "next/link";
import { FEATURED_GEMSTONES, GEMSTONE_CATEGORIES } from "@/lib/gemstones-data";
import { useCurrency } from "@/context/CurrencyContext";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategories?: any[];
  initialProducts?: any[];
}

export default function SearchModal({ isOpen, onClose, initialCategories, initialProducts }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { formatPrice } = useCurrency();
  const [products, setProducts] = useState<any[]>(
    initialProducts && initialProducts.length > 0 ? initialProducts : FEATURED_GEMSTONES
  );
  const [categories, setCategories] = useState<any[]>(
    initialCategories && initialCategories.length > 0 ? initialCategories : GEMSTONE_CATEGORIES
  );

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      // Fetch fresh data when opened
      Promise.all([
        fetch("/api/products", { cache: "no-store" }).then((r) => r.ok ? r.json() : null),
        fetch("/api/categories", { cache: "no-store" }).then((r) => r.ok ? r.json() : null)
      ]).then(([p, c]) => {
        if (Array.isArray(p) && p.length > 0) setProducts(p);
        if (Array.isArray(c) && c.length > 0) setCategories(c);
      }).catch(() => {});
    } else {
      setQuery("");
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedGems = q
    ? products.filter(
        (g) =>
          g.name?.toLowerCase().includes(q) ||
          g.origin?.toLowerCase().includes(q) ||
          g.category?.toLowerCase().includes(q) ||
          g.cutShape?.toLowerCase().includes(q) ||
          (g as any).cut_shape?.toLowerCase().includes(q) ||
          g.modelNumber?.toLowerCase().includes(q) ||
          (g as any).model_number?.toLowerCase().includes(q)
      ).slice(0, 5)
    : products.slice(0, 4);

  const matchedCategories = q
    ? categories.filter((c) => c.name?.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q)).slice(0, 4)
    : categories.slice(0, 4);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#E9E3D5] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center gap-3 bg-slate-50/80">
          <Search size={18} className="text-gold shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by gem variety, origin, shape, or certificate..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none font-medium"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="p-1 text-slate-400 hover:text-slate-900 transition-colors"
            >
              <X size={15} />
            </button>
          )}
          <button
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-bold rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-slate-900"
          >
            ESC
          </button>
        </div>

        {/* Results Container */}
        <div className="p-5 max-h-[70vh] overflow-y-auto space-y-6">
          {/* Quick Category Chips */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-2">
              Gemstone Categories
            </span>
            <div className="flex flex-wrap gap-2">
              {matchedCategories.map((c) => (
                <Link
                  key={c.id}
                  href={`/gemstones?category=${c.slug}`}
                  onClick={onClose}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-800 hover:border-gold hover:text-gold transition-colors flex items-center gap-1.5"
                >
                  <span>{c.icon}</span>
                  <span>{c.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Matched Gemstones List */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {q ? "Matching Lots" : "Featured Certified Lots"}
              </span>
              <Link
                href="/gemstones"
                onClick={onClose}
                className="text-xs text-gold font-bold hover:underline"
              >
                View Vault →
              </Link>
            </div>

            <div className="space-y-2">
              {matchedGems.map((gem) => (
                <Link
                  key={gem.id}
                  href={`/gemstones/${gem.slug}`}
                  onClick={onClose}
                  className="p-3 rounded-2xl bg-white hover:bg-slate-50/60 border border-slate-200 hover:border-gold hover:shadow-xs transition-all flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={gem.images[0]}
                      alt={gem.name}
                      className="w-12 h-12 rounded-xl object-cover border border-[#E3D0B0] shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[10px] text-[#7A7D87] font-medium">
                        <span className="font-bold text-gold">{gem.carat} ct</span>
                        <span>•</span>
                        <span>{gem.cutShape}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <MapPin size={10} /> {gem.origin}
                        </span>
                      </div>
                      <h4 className="font-serif text-xs font-bold text-[#151518] group-hover:text-gold transition-colors truncate">
                        {gem.name}
                      </h4>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="font-serif text-xs font-bold text-[#151518] block">
                      {formatPrice(gem.price)}
                    </span>
                    <span className="text-[9px] text-[#0A4D3C] font-semibold bg-[#E6F3EE] px-1.5 py-0.5 rounded">
                      {gem.certLab}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
