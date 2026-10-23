"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import {
  Diamond, Filter, SlidersHorizontal, RotateCcw,
  ShieldCheck, MapPin, Search, Grid, List, Sparkles, X, Flame, Check
} from "lucide-react";
import { FEATURED_GEMSTONES, GEMSTONE_CATEGORIES, TRUST_LABS } from "@/lib/gemstones-data";
import ProductCard from "@/components/products/ProductCard";
import { Product } from "@/lib/types";
import { useCurrency } from "@/context/CurrencyContext";
import Link from "next/link";

/* ──────────────────────────────────────
   Shared filter-panel content (used in
   both desktop sidebar and mobile drawer)
   ────────────────────────────────────── */
function FilterContent({
  selectedCategory, setSelectedCategory,
  selectedOrigin, setSelectedOrigin,
  selectedShape, setSelectedShape,
  selectedLab, setSelectedLab,
  unheatedOnly, setUnheatedOnly,
  minCarat, setMinCarat,
  maxCarat, setMaxCarat,
  resetFilters,
  categories,
  totalCount,
  onClose,
}: {
  selectedCategory: string; setSelectedCategory: (v: string) => void;
  selectedOrigin: string;   setSelectedOrigin: (v: string) => void;
  selectedShape: string;    setSelectedShape: (v: string) => void;
  selectedLab: string;      setSelectedLab: (v: string) => void;
  unheatedOnly: boolean;    setUnheatedOnly: (v: boolean) => void;
  minCarat: string;         setMinCarat: (v: string) => void;
  maxCarat: string;         setMaxCarat: (v: string) => void;
  resetFilters: () => void;
  categories: any[];
  totalCount: number;
  onClose?: () => void;
}) {
  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F2EDE4]">
        <div className="flex items-center gap-2 font-serif font-bold text-base text-[#151518]">
          <SlidersHorizontal size={16} className="text-gold" />
          <span>Filter Gemstones</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={resetFilters}
            className="text-[11px] text-[#8E909A] hover:text-gold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <RotateCcw size={11} /> Reset All
          </button>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden w-7 h-7 rounded-full bg-[#F2EDE4] flex items-center justify-center text-[#525560] hover:text-[#151518] transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Gem Variety */}
      <div>
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-2">
          Gem Variety
        </label>
        <div className="space-y-1 text-xs">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between cursor-pointer ${
              selectedCategory === "all"
                ? "bg-[#FAF8F4] font-bold text-gold border-l-3 border-gold shadow-2xs"
                : "text-[#525560] hover:bg-[#FAF8F4]"
            }`}
          >
            <span>All Gemstones</span>
            <span className="text-[10px] text-[#A0A3AE] font-mono">{totalCount}</span>
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setSelectedCategory(c.slug)}
              className={`w-full text-left px-3 py-2 rounded-xl transition-all flex items-center justify-between cursor-pointer ${
                selectedCategory === c.slug
                  ? "bg-[#FAF8F4] font-bold text-gold border-l-3 border-gold shadow-2xs"
                  : "text-[#525560] hover:bg-[#FAF8F4]"
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{c.icon || "💎"}</span>
                <span>{c.name}</span>
              </span>
              <span className="text-[10px] text-[#A0A3AE] font-mono">{c.productCount ?? c.product_count ?? 0}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Geographic Origin */}
      <div className="pt-4 border-t border-[#F2EDE4]">
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-2">
          Geographic Origin
        </label>
        <select
          value={selectedOrigin}
          onChange={(e) => setSelectedOrigin(e.target.value)}
          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold cursor-pointer"
        >
          <option value="all">All Global Origins</option>
          <option value="Sri Lanka">Sri Lanka (Ceylon)</option>
          <option value="Burma">Myanmar (Burma)</option>
          <option value="Colombia">Colombia (Muzo / Chivor)</option>
          <option value="Tanzania">Tanzania (Mahenge / Merelani)</option>
          <option value="Mozambique">Mozambique</option>
          <option value="Brazil">Brazil (Paraíba)</option>
        </select>
      </div>

      {/* Cut & Shape */}
      <div className="pt-4 border-t border-[#F2EDE4]">
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-2">
          Cut & Shape
        </label>
        <select
          value={selectedShape}
          onChange={(e) => setSelectedShape(e.target.value)}
          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold cursor-pointer"
        >
          <option value="all">All Facet Cuts</option>
          <option value="Cushion">Cushion</option>
          <option value="Oval">Oval</option>
          <option value="Emerald Cut">Emerald Cut</option>
          <option value="Round">Round Brilliant</option>
          <option value="Pear">Pear Shape</option>
          <option value="Heart">Heart Shape</option>
        </select>
      </div>

      {/* Enhancement Status */}
      <div className="pt-4 border-t border-[#F2EDE4]">
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-2">
          Enhancement Status
        </label>
        <label className="flex items-center gap-2 cursor-pointer p-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] hover:border-gold/60 transition-colors">
          <input
            type="checkbox"
            checked={unheatedOnly}
            onChange={(e) => setUnheatedOnly(e.target.checked)}
            className="rounded border-[#E9E3D5] text-gold focus:ring-gold h-4 w-4 accent-[#C59E3F] cursor-pointer"
          />
          <span className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
            <Flame size={13} className="text-emerald-600" />
            <span>Unheated / Untreated Only</span>
          </span>
        </label>
      </div>

      {/* Carat Weight Range */}
      <div className="pt-4 border-t border-[#F2EDE4]">
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-2">
          Carat Weight Range
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min ct"
            value={minCarat}
            onChange={(e) => setMinCarat(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
          />
          <input
            type="number"
            placeholder="Max ct"
            value={maxCarat}
            onChange={(e) => setMaxCarat(e.target.value)}
            className="px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
          />
        </div>
      </div>

      {/* Lab Report */}
      <div className="pt-4 border-t border-[#F2EDE4]">
        <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-2">
          Laboratory Report
        </label>
        <select
          value={selectedLab}
          onChange={(e) => setSelectedLab(e.target.value)}
          className="w-full px-3 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold cursor-pointer"
        >
          <option value="all">All Accredited Labs</option>
          {TRUST_LABS.map((lab) => (
            <option key={lab.name} value={lab.name}>
              {lab.name} ({lab.full})
            </option>
          ))}
        </select>
      </div>

      {/* Apply Button (mobile only) */}
      {onClose && (
        <div className="pt-4 border-t border-[#F2EDE4] lg:hidden">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#0B192C] text-white text-sm font-bold hover:bg-gold hover:text-[#0B192C] transition-colors"
          >
            Apply Filters
          </button>
        </div>
      )}
    </div>
  );
}

interface GemstonesClientProps {
  initialProducts?: Product[];
  initialCategories?: any[];
}

/* ──────────────────────────────────────
   Main Page Component
   ────────────────────────────────────── */
export default function GemstonesClient({ initialProducts, initialCategories }: GemstonesClientProps = {}) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialOrigin   = searchParams.get("origin")   || "all";
  const initialShape    = searchParams.get("shape")    || "all";
  const initialUnheated = searchParams.get("unheated") === "true";

  const [searchQuery, setSearchQuery]       = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedOrigin, setSelectedOrigin]     = useState(initialOrigin);
  const [selectedShape, setSelectedShape]       = useState(initialShape);
  const [selectedLab, setSelectedLab]           = useState("all");
  const [unheatedOnly, setUnheatedOnly]         = useState(initialUnheated);
  const [minCarat, setMinCarat]                 = useState("");
  const [maxCarat, setMaxCarat]                 = useState("");
  const [sortBy, setSortBy]                     = useState("featured");
  const [viewMode, setViewMode]                 = useState<"grid" | "list">("grid");
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [allProducts, setAllProducts]           = useState<Product[]>(initialProducts && initialProducts.length > 0 ? initialProducts : FEATURED_GEMSTONES);
  const [categories, setCategories]             = useState<any[]>(initialCategories && initialCategories.length > 0 ? initialCategories : GEMSTONE_CATEGORIES);

  // Sync state if server component passes updated props
  useEffect(() => {
    if (initialProducts && initialProducts.length > 0) {
      setAllProducts(initialProducts);
    }
  }, [initialProducts]);

  useEffect(() => {
    if (initialCategories && initialCategories.length > 0) {
      setCategories(initialCategories);
    }
  }, [initialCategories]);

  // Sync filter selections when URL params change
  useEffect(() => {
    setSelectedCategory(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    setSelectedOrigin(initialOrigin);
  }, [initialOrigin]);

  useEffect(() => {
    setSelectedShape(initialShape);
  }, [initialShape]);

  useEffect(() => {
    setUnheatedOnly(initialUnheated);
  }, [initialUnheated]);

  // Fetch fresh data with cache: 'no-store' on mount and on window focus
  const fetchMarketplaceData = useCallback(async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" })
      ]);
      if (prodRes.ok) {
        const prodData = await prodRes.json();
        if (Array.isArray(prodData) && prodData.length > 0) {
          setAllProducts(prodData);
        }
      }
      if (catRes.ok) {
        const catData = await catRes.json();
        if (Array.isArray(catData) && catData.length > 0) {
          setCategories(catData);
        }
      }
    } catch (err) {
      console.error("Failed to fetch gemstones marketplace data:", err);
    }
  }, []);

  useEffect(() => {
    fetchMarketplaceData();
    window.addEventListener("focus", fetchMarketplaceData);
    return () => {
      window.removeEventListener("focus", fetchMarketplaceData);
    };
  }, [fetchMarketplaceData]);

  const { formatPrice } = useCurrency();

  // Lock body scroll when filter drawer is open on mobile
  useEffect(() => {
    if (mobileFilterOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileFilterOpen]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedOrigin("all");
    setSelectedShape("all");
    setSelectedLab("all");
    setUnheatedOnly(false);
    setMinCarat("");
    setMaxCarat("");
    setSortBy("featured");
  };

  const filteredGemstones = useMemo(() => {
    return allProducts.filter((gem) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName     = gem.name?.toLowerCase().includes(q);
        const matchOrigin   = gem.origin?.toLowerCase().includes(q);
        const matchCategory = gem.category?.toLowerCase().includes(q);
        const matchCode     = (gem.modelNumber || (gem as any).model_number)?.toLowerCase().includes(q);
        if (!matchName && !matchOrigin && !matchCategory && !matchCode) return false;
      }
      if (selectedCategory !== "all") {
        const gemCat = (gem.category || "").toLowerCase();
        const selCat = selectedCategory.toLowerCase();
        const matchDirect = gemCat === selCat;
        const matchSlug = gemCat.replace(/[^a-z0-9]/g, "") === selCat.replace(/[^a-z0-9]/g, "");
        const matchIncludes = gemCat.includes(selCat) || selCat.includes(gemCat);
        if (!matchDirect && !matchSlug && !matchIncludes) return false;
      }
      if (selectedOrigin !== "all" && !gem.origin?.toLowerCase().includes(selectedOrigin.toLowerCase())) return false;
      if (selectedShape !== "all") {
        const shape = gem.cutShape || (gem as any).cut_shape || (gem.specifications ? gem.specifications["Shape & Cut"] : "");
        if (!shape?.toLowerCase().includes(selectedShape.toLowerCase())) return false;
      }
      if (selectedLab !== "all") {
        const lab = gem.certLab || (gem as any).cert_lab || "";
        if (!lab.toLowerCase().includes(selectedLab.toLowerCase())) return false;
      }
      if (unheatedOnly) {
        const treatment = gem.treatment?.toLowerCase() || "";
        if (!treatment.includes("unheated") && !treatment.includes("untreated") && !treatment.includes("no heat")) return false;
      }
      const caratVal = typeof gem.carat === "string" ? parseFloat(gem.carat) : gem.carat;
      if (minCarat && caratVal !== undefined && caratVal < parseFloat(minCarat)) return false;
      if (maxCarat && caratVal !== undefined && caratVal > parseFloat(maxCarat)) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === "price-asc")   return (a.price || 0) - (b.price || 0);
      if (sortBy === "price-desc")  return (b.price || 0) - (a.price || 0);
      if (sortBy === "carat-desc")  return (Number(b.carat) || 0) - (Number(a.carat) || 0);
      if (sortBy === "carat-asc")   return (Number(a.carat) || 0) - (Number(b.carat) || 0);
      return 0;
    });
  }, [allProducts, searchQuery, selectedCategory, selectedOrigin, selectedShape, selectedLab, unheatedOnly, minCarat, maxCarat, sortBy]);

  const filterProps = {
    selectedCategory, setSelectedCategory,
    selectedOrigin,   setSelectedOrigin,
    selectedShape,    setSelectedShape,
    selectedLab,      setSelectedLab,
    unheatedOnly,     setUnheatedOnly,
    minCarat,         setMinCarat,
    maxCarat,         setMaxCarat,
    resetFilters,
    categories,
    totalCount: allProducts.length,
  };

  // Active filters list for quick tags
  const hasActiveFilters = Boolean(
    selectedCategory !== "all" ||
    selectedOrigin !== "all" ||
    selectedShape !== "all" ||
    selectedLab !== "all" ||
    unheatedOnly ||
    minCarat ||
    maxCarat ||
    searchQuery.trim()
  );

  return (
    <div className="bg-[#FAF9F5] min-h-screen py-10 sm:py-14 border-b border-[#E9E3D5]">

      {/* ── Mobile Filter Drawer Overlay ── */}
      {mobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          onClick={() => setMobileFilterOpen(false)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          {/* Drawer panel sliding up from bottom */}
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl max-h-[85dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag handle indicator */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-[#D1C9BD]" />
            </div>

            <div className="px-5 pb-8 pt-3">
              <FilterContent
                {...filterProps}
                onClose={() => setMobileFilterOpen(false)}
              />
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Breadcrumb & Page Title ── */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-[#7A7D87] mb-2 font-medium">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span>/</span>
            <span className="text-[#151518] font-bold">Marketplace Vault</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#151518]">
                Certified Gemstone Marketplace
              </h1>
              <p className="text-sm text-[#666974] mt-1 max-w-xl font-normal leading-relaxed">
                Direct access to authenticated unheated sapphires, rubies, emeralds, and rare investment-grade minerals with verified gemological reports.
              </p>
            </div>

            <Link
              href="/sell"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-[#E3D0B0] text-xs font-semibold text-[#151518] hover:border-gold hover:shadow-sm transition-all shadow-xs"
            >
              <Sparkles size={13} className="text-gold" />
              <span>Are you a seller? <strong>List for Free</strong></span>
            </Link>
          </div>
        </div>

        {/* ── Filter Bar Header ── */}
        <div className="bg-white rounded-2xl p-4 border border-[#E9E3D5] shadow-sm mb-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Search Box */}
          <div className="relative w-full sm:w-80 md:w-96">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8E909A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by gem name, origin, or lot code..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] placeholder:text-[#8E909A] outline-none focus:border-gold transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Right Controls */}
          <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-3">
            {/* Mobile filter trigger */}
            <button
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#0B192C] text-white text-xs font-bold hover:bg-gold hover:text-[#0B192C] transition-all cursor-pointer"
            >
              <Filter size={13} />
              <span>Filters</span>
              {/* Active filter count badge */}
              {(selectedCategory !== "all" || selectedOrigin !== "all" || selectedShape !== "all" || selectedLab !== "all" || unheatedOnly || minCarat || maxCarat) && (
                <span className="w-4 h-4 rounded-full bg-gold text-[#0B192C] text-[9px] font-black flex items-center justify-center">
                  {[selectedCategory !== "all", selectedOrigin !== "all", selectedShape !== "all", selectedLab !== "all", unheatedOnly, !!minCarat, !!maxCarat].filter(Boolean).length}
                </span>
              )}
            </button>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#7A7D87] font-medium hidden sm:inline">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs font-medium text-[#151518] outline-none focus:border-gold cursor-pointer"
              >
                <option value="featured">Featured Curations</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="carat-desc">Carat: High to Low</option>
                <option value="carat-asc">Carat: Low to High</option>
              </select>
            </div>

            {/* Grid / List toggle */}
            <div className="flex items-center bg-[#FAF8F4] p-1 rounded-xl border border-[#E9E3D5]">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === "grid" ? "bg-white shadow-xs text-gold" : "text-[#7A7D87] hover:text-[#151518]"}`}
                title="Grid View"
              >
                <Grid size={15} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-lg transition-colors cursor-pointer ${viewMode === "list" ? "bg-white shadow-xs text-gold" : "text-[#7A7D87] hover:text-[#151518]"}`}
                title="List View"
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* ── Active Filter Tag Pills (One-Click Dismiss) ── */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6 p-3 bg-white rounded-2xl border border-[#E9E3D5] text-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mr-1">Active:</span>

            {selectedCategory !== "all" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-slate-900 font-semibold border border-gold/30">
                <span>Variety: <strong className="capitalize">{selectedCategory}</strong></span>
                <button onClick={() => setSelectedCategory("all")} className="hover:text-rose-600"><X size={12} /></button>
              </span>
            )}

            {selectedOrigin !== "all" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-900 font-semibold border border-slate-200">
                <span>Origin: <strong>{selectedOrigin}</strong></span>
                <button onClick={() => setSelectedOrigin("all")} className="hover:text-rose-600"><X size={12} /></button>
              </span>
            )}

            {selectedShape !== "all" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-900 font-semibold border border-slate-200">
                <span>Cut: <strong>{selectedShape}</strong></span>
                <button onClick={() => setSelectedShape("all")} className="hover:text-rose-600"><X size={12} /></button>
              </span>
            )}

            {selectedLab !== "all" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 font-semibold border border-emerald-200">
                <span>Lab: <strong>{selectedLab}</strong></span>
                <button onClick={() => setSelectedLab("all")} className="hover:text-rose-600"><X size={12} /></button>
              </span>
            )}

            {unheatedOnly && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-semibold border border-emerald-300">
                <span>🔥 Unheated Only</span>
                <button onClick={() => setUnheatedOnly(false)} className="hover:text-rose-600"><X size={12} /></button>
              </span>
            )}

            {(minCarat || maxCarat) && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-900 font-semibold border border-slate-200">
                <span>Weight: {minCarat || "0"} – {maxCarat || "∞"} ct</span>
                <button onClick={() => { setMinCarat(""); setMaxCarat(""); }} className="hover:text-rose-600"><X size={12} /></button>
              </span>
            )}

            {searchQuery.trim() && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-900 font-semibold border border-slate-200">
                <span>Query: &ldquo;{searchQuery}&rdquo;</span>
                <button onClick={() => setSearchQuery("")} className="hover:text-rose-600"><X size={12} /></button>
              </span>
            )}

            <button
              onClick={resetFilters}
              className="text-[11px] text-gold hover:text-[#A8832D] font-bold ml-auto underline cursor-pointer"
            >
              Clear All
            </button>
          </div>
        )}

        {/* ── Main Content Grid (Desktop Sidebar + Product Grid) ── */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* ── Desktop Filter Sidebar ── */}
          <aside className="hidden lg:block sticky top-24 h-fit bg-white p-6 rounded-2xl border border-[#E9E3D5] shadow-sm">
            <FilterContent {...filterProps} />
          </aside>

          {/* ── Main Gemstone Results ── */}
          <main className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-semibold text-[#7A7D87]">
                Showing <strong className="text-[#151518]">{filteredGemstones.length}</strong> certified gemstones
              </span>
            </div>

            {filteredGemstones.length === 0 ? (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E9E3D5] space-y-4">
                <div className="w-16 h-16 rounded-full bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center mx-auto text-gold">
                  <Diamond size={28} />
                </div>
                <h3 className="font-serif text-xl font-bold text-[#151518]">
                  No gemstones matched your criteria
                </h3>
                <p className="text-xs text-[#666974] max-w-sm mx-auto">
                  Try broadening your carat weight, shape, or origin filters to view available vault inventory.
                </p>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-xl bg-gold text-[#151518] text-xs font-bold hover:bg-[#A8832D] hover:text-white transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>

            ) : viewMode === "grid" ? (
              /* Grid View — 2 columns on mobile, 2 on sm, 3 on lg */
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
                {filteredGemstones.map((gem) => (
                  <ProductCard key={gem.id} product={gem} />
                ))}
              </div>

            ) : (
              /* List View */
              <div className="space-y-4">
                {filteredGemstones.map((gem) => (
                  <div
                    key={gem.id}
                    className="p-5 rounded-2xl bg-white border border-[#E9E3D5] hover:border-gold transition-all duration-300 shadow-sm flex flex-col md:flex-row items-center gap-6"
                  >
                    <div className="w-full md:w-44 h-40 rounded-xl overflow-hidden bg-[#FAF8F4] border border-[#E9E3D5] shrink-0">
                      <img
                        src={gem.images[0]}
                        alt={gem.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2 py-0.5 rounded bg-[#FAF8F4] text-[10px] font-bold text-[#8A681F] border border-[#E9E3D5]">
                          {gem.carat} ct
                        </span>
                        <span className="px-2 py-0.5 rounded bg-white text-[10px] font-semibold text-[#0F2C59] border border-[#0F2C59]/20">
                          {gem.certLab || "Certified"}
                        </span>
                        <span className="text-xs text-[#7A7D87] flex items-center gap-1">
                          <MapPin size={11} className="text-gold" /> {gem.origin}
                        </span>
                      </div>
                      <Link href={`/gemstones/${gem.slug}`}>
                        <h3 className="font-serif text-lg font-bold text-[#151518] hover:text-gold transition-colors">
                          {gem.name}
                        </h3>
                      </Link>
                      <p className="text-xs text-[#666974] line-clamp-2 font-light">
                        {gem.shortDescription}
                      </p>
                      <div className="flex flex-wrap gap-3 text-xs text-[#525560] pt-1">
                        <span><strong>Cut:</strong> {gem.cutShape}</span>
                        <span>•</span>
                        <span><strong>Dimensions:</strong> {gem.dimensions}</span>
                        <span>•</span>
                        <span><strong>Treatment:</strong> {gem.treatment}</span>
                      </div>
                    </div>
                    <div className="w-full md:w-48 text-right md:border-l md:border-[#F2EDE4] md:pl-6 space-y-2 shrink-0">
                      <div>
                        <span className="text-[10px] text-[#8E909A] font-bold uppercase block">Price</span>
                        <span className="font-serif text-xl font-bold text-[#151518]">
                          {formatPrice(gem.price)}
                        </span>
                      </div>
                      <Link
                        href={`/gemstones/${gem.slug}`}
                        className="w-full py-2 px-4 rounded-xl bg-gold text-[#151518] text-xs font-bold hover:bg-[#A8832D] hover:text-white transition-colors block text-center"
                      >
                        Inspect Dossier
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
