"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Package, MessageSquare, FolderOpen, Settings,
  Eye, ArrowRight, Star, TrendingUp, DollarSign, Gem,
  ShieldCheck, Quote, Plus, ExternalLink, Globe, Sparkles
} from "lucide-react";
import toast from "react-hot-toast";
import { Category } from "@/lib/types";
import { getProductImage, handleImageFallback } from "@/lib/image-utils";

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  modelNumber?: string;
  model_number?: string;
  shortDescription?: string;
  short_description?: string;
  price?: number;
  carat?: number;
  origin?: string;
  cutShape?: string;
  certLab?: string;
  images: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  is_featured?: boolean;
  is_new?: boolean;
  badge?: string;
  createdAt?: string;
}

function normalise(p: any): Product {
  return {
    ...p,
    id: String(p.id),
    modelNumber: p.modelNumber || p.model_number || "",
    isFeatured: !!(p.isFeatured ?? p.is_featured),
    isNew: !!(p.isNew ?? p.is_new),
    shortDescription: p.shortDescription || p.short_description || "",
    price: p.price !== null && p.price !== undefined ? parseFloat(p.price) : 0,
    carat: p.carat !== null && p.carat !== undefined ? parseFloat(p.carat) : undefined,
    origin: p.origin || "",
    cutShape: p.cutShape || p.cut_shape || "",
    certLab: p.certLab || p.cert_lab || "",
    images: Array.isArray(p.images) ? p.images : [],
  };
}

export default function AdminDashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [currencies, setCurrencies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [resP, resC, resCurr] = await Promise.all([
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" }),
        fetch("/api/currencies", { cache: "no-store" }),
      ]);
      if (resP.ok) {
        const raw = await resP.json();
        setProducts(Array.isArray(raw) ? raw.map(normalise) : []);
      }
      if (resC.ok) {
        const rawC = await resC.json();
        setCategories(Array.isArray(rawC) ? rawC : []);
      }
      if (resCurr.ok) {
        const rawCurr = await resCurr.json();
        setCurrencies(Array.isArray(rawCurr) ? rawCurr : []);
      }
    } catch {
      toast.error("Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const totalVaultValueUSD = products.reduce((acc, p) => acc + (p.price || 0), 0);
  const featuredCount = products.filter(p => p.isFeatured).length;
  const newArrivalsCount = products.filter(p => p.isNew).length;

  const statCards = [
    {
      label: "Gemstone Inventory",
      value: products.length,
      sub: "Active marketplace lots",
      icon: Gem,
      iconBg: "bg-blue-500/10 text-blue-400",
      trend: "Total listed lots",
      href: "/admin/products",
    },
    {
      label: "Total Vault Value",
      value: `$${totalVaultValueUSD.toLocaleString("en-US")}`,
      sub: "Cumulative asking price (USD)",
      icon: DollarSign,
      iconBg: "bg-gold/10 text-gold",
      trend: "Marketplace inventory",
      href: "/admin/products",
    },
    {
      label: "Gem Categories",
      value: categories.length,
      sub: "Precious, Rare & Rough Tiers",
      icon: FolderOpen,
      iconBg: "bg-emerald-500/10 text-emerald-400",
      trend: `${categories.length} active classifications`,
      href: "/admin/categories",
    },
    {
      label: "Currencies & Rates",
      value: currencies.length || 7,
      sub: "Active multi-currency rates",
      icon: Globe,
      iconBg: "bg-purple-500/10 text-purple-400",
      trend: "Auto calculated exchange",
      href: "/admin/currencies",
    },
  ];

  const quickActions = [
    { href: "/admin/products/new", label: "List New Gemstone Lot", icon: Plus, iconBg: "bg-gold/10 text-gold" },
    { href: "/admin/products", label: "Manage Inventory", icon: Package, iconBg: "bg-blue-500/10 text-blue-400" },
    { href: "/admin/categories", label: "Gem Categories", icon: FolderOpen, iconBg: "bg-emerald-500/10 text-emerald-400" },
    { href: "/admin/currencies", label: "Exchange Rates", icon: DollarSign, iconBg: "bg-amber-500/10 text-amber-400" },
    { href: "/admin/testimonials", label: "Buyer Testimonials", icon: Quote, iconBg: "bg-cyan-500/10 text-cyan-400" },
    { href: "/admin/settings", label: "Platform Settings", icon: Settings, iconBg: "bg-purple-500/10 text-purple-400" },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="relative rounded-2xl overflow-hidden p-8 bg-[#0B192C] border border-slate-800 text-center">
          <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-white/40 text-sm">Loading Azytion GemTrade Dashboard…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div
        className="relative rounded-3xl overflow-hidden p-6 sm:p-8 text-white border border-gold/30 shadow-2xl"
        style={{ background: "linear-gradient(135deg, #060F1A 0%, #0B192C 55%, #112642 100%)" }}
      >
        <div className="absolute top-0 right-0 w-80 h-80 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/15 text-gold text-[10px] font-bold uppercase tracking-wider border border-gold/30">
              <Sparkles size={11} />
              <span>Azytion GemTrade • Vault Admin Console</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Welcome back, Admin Desk 👋
            </h2>
            <p className="text-white/60 text-xs sm:text-sm max-w-xl leading-relaxed">
              Manage certified gemstone listings, seller onboarding, exchange rates, and marketplace categories.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/admin/products/new"
              className="px-5 py-2.5 rounded-xl bg-gold hover:bg-gold/90 text-[#151518] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all"
            >
              <Plus size={16} />
              <span>List Gemstone Lot</span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all"
            >
              <ExternalLink size={14} />
              <span>View Site</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="p-5 rounded-2xl bg-[#0B192C] border border-slate-800 hover:border-gold/50 shadow-md transition-all group flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">{stat.label}</span>
              <div className={`w-9 h-9 rounded-xl ${stat.iconBg} flex items-center justify-center shrink-0`}>
                <stat.icon size={18} />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white tracking-tight font-serif mb-1 group-hover:text-gold transition-colors">
                {stat.value}
              </div>
              <p className="text-[11px] text-white/40">{stat.sub}</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions Grid */}
      <div>
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3">
          Quick Management Actions
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="p-4 rounded-xl bg-[#0B192C] border border-slate-800 hover:border-gold/50 hover:bg-[#0E2038] shadow-sm transition-all group text-center flex flex-col items-center gap-2"
            >
              <div className={`w-10 h-10 rounded-xl ${action.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                <action.icon size={18} />
              </div>
              <span className="text-xs font-semibold text-slate-200 group-hover:text-gold transition-colors leading-tight">
                {action.label}
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Gemstone Lots Table */}
      <div className="bg-[#0B192C] rounded-2xl border border-slate-800 shadow-md overflow-hidden">
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="font-serif text-base font-bold text-white">Recent Gemstone Lots</h3>
            <p className="text-xs text-slate-400">Latest additions to the global certified gemstone catalog</p>
          </div>
          <Link
            href="/admin/products"
            className="text-xs font-semibold text-gold hover:underline flex items-center gap-1"
          >
            <span>View All ({products.length})</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-800 bg-[#060F1A]">
                <th className="text-left px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gemstone</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weight & Origin</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Asking Price</th>
                <th className="text-left px-4 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Certification</th>
                <th className="text-right px-5 py-3 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {products.slice(0, 6).map((product) => (
                <tr key={product.id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#0a0a0c] shrink-0 border border-white/8">
                        <img
                          src={getProductImage(product.images?.[0])}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          onError={handleImageFallback}
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-white/90 truncate max-w-[220px] group-hover:text-gold transition-colors">
                          {product.name}
                        </div>
                        <div className="text-[10px] text-white/35 font-mono">
                          {product.modelNumber || "AZ-GEM"}
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="text-[11px] text-white/60 capitalize bg-white/4 px-2 py-0.5 rounded border border-white/6">
                      {product.category?.replace(/-/g, " ")}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <div className="text-xs text-white/80 font-medium">
                      {product.carat ? `${product.carat} ct` : "—"}
                    </div>
                    <div className="text-[10px] text-white/35 truncate max-w-[140px]">
                      {product.origin || "Verified Origin"}
                    </div>
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="text-xs font-bold text-gold font-mono">
                      {product.price ? `$${product.price.toLocaleString("en-US")}` : "Inquire"}
                    </span>
                  </td>

                  <td className="px-4 py-3.5">
                    <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 inline-flex items-center gap-1">
                      <ShieldCheck size={11} />
                      {product.certLab || "Certified"}
                    </span>
                  </td>

                  <td className="px-5 py-3.5 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <Link
                        href={`/gemstones/${product.slug}`}
                        target="_blank"
                        className="p-1.5 text-white/30 hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                        title="View live"
                      >
                        <ExternalLink size={14} />
                      </Link>
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="px-2.5 py-1 text-xs font-semibold text-white/50 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all"
                      >
                        Edit
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
