"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Plus, Search, Edit, Trash2, Eye, Star, Package, X, Filter, ToggleLeft, ToggleRight, Gem, ExternalLink } from "lucide-react";
import { Category } from "@/lib/types";
import { toggleFeatured, toggleNew } from "@/lib/admin-actions";
import toast from "react-hot-toast";
import { cn } from "@/lib/utils";
import { getProductImage, handleImageFallback } from "@/lib/image-utils";
import { motion, AnimatePresence } from "framer-motion";

interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  modelNumber?: string;
  model_number?: string;
  shortDescription?: string;
  short_description?: string;
  description?: string;
  images: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  is_featured?: boolean;
  is_new?: boolean;
  badge?: string;
  price?: number;
  carat?: number;
  origin?: string;
  cutShape?: string;
  cut_shape?: string;
  treatment?: string;
  certLab?: string;
  cert_lab?: string;
}

function normalise(p: any): Product {
  return {
    ...p,
    id: String(p.id),
    modelNumber: p.modelNumber || p.model_number || "",
    isFeatured: !!(p.isFeatured ?? p.is_featured),
    isNew: !!(p.isNew ?? p.is_new),
    shortDescription: p.shortDescription ?? p.short_description ?? p.description ?? "",
    price: p.price !== null && p.price !== undefined ? parseFloat(p.price) : 0,
    carat: p.carat !== null && p.carat !== undefined ? parseFloat(p.carat) : undefined,
    origin: p.origin || "",
    cutShape: p.cutShape || p.cut_shape || "",
    treatment: p.treatment || "",
    certLab: p.certLab || p.cert_lab || "",
  };
}

function ConfirmModal({ name, onConfirm, onCancel }: { name: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onCancel}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95 }}
        className="bg-[#0B192C] border border-slate-700 rounded-2xl p-6 max-w-sm w-full shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="w-12 h-12 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Trash2 size={22} className="text-red-400" />
        </div>
        <h3 className="font-semibold text-white text-center mb-2">Delete Gemstone Lot?</h3>
        <p className="text-white/40 text-sm text-center mb-6 leading-relaxed">
          &ldquo;<span className="text-white/70">{name}</span>&rdquo; will be permanently removed from the marketplace. This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 border border-white/8 text-white/50 hover:text-white hover:border-white/20 font-semibold py-2.5 rounded-xl text-sm transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-2.5 rounded-xl text-sm transition-all"
          >
            Delete
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmItem, setConfirmItem] = useState<Product | null>(null);
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetch("/api/products", { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" }),
      ]);

      if (productsRes.ok) {
        const data = await productsRes.json();
        setProducts(Array.isArray(data) ? data.map(normalise) : []);
      } else {
        toast.error("Failed to load gemstone inventory");
      }

      if (categoriesRes.ok) {
        const data = await categoriesRes.json();
        setCategories(Array.isArray(data) ? data : []);
      }
    } catch {
      toast.error("Network error loading inventory");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDeleteConfirm = async () => {
    if (!confirmItem) return;
    const { id, name } = confirmItem;
    setConfirmItem(null);
    setDeletingId(id);

    setProducts(p => p.filter(x => x.id !== id));

    try {
      const res = await fetch(`/api/products?id=${id}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error(`Failed to delete "${name}"`);
        fetchData();
      } else {
        toast.success(`"${name}" removed from marketplace`);
      }
    } catch {
      toast.error("Failed to delete product");
      fetchData();
    }
    setDeletingId(null);
  };

  const handleToggleFeatured = async (product: Product) => {
    setTogglingId(product.id);
    const newVal = !product.isFeatured;

    setProducts(p => p.map(x => x.id === product.id ? { ...x, isFeatured: newVal } : x));

    const { error } = await toggleFeatured(product.id, !!product.isFeatured);
    if (error) {
      toast.error("Failed to update featured status");
      setProducts(p => p.map(x => x.id === product.id ? { ...x, isFeatured: !newVal } : x));
    } else {
      toast.success(newVal ? "Marked as Featured Lot" : "Removed from Featured Lots");
    }
    setTogglingId(null);
  };

  const handleToggleNew = async (product: Product) => {
    setTogglingId(product.id);
    const newVal = !product.isNew;
    setProducts(p => p.map(x => x.id === product.id ? { ...x, isNew: newVal } : x));

    const { error } = await toggleNew(product.id, !!product.isNew);
    if (error) {
      toast.error("Failed to update status");
      setProducts(p => p.map(x => x.id === product.id ? { ...x, isNew: !newVal } : x));
    } else {
      toast.success(newVal ? "Marked as New Arrival" : "Removed from New Arrivals");
    }
    setTogglingId(null);
  };

  const filtered = products.filter(p => {
    const q = search.toLowerCase();
    const matchesSearch =
      !q ||
      p.name?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q) ||
      p.modelNumber?.toLowerCase().includes(q) ||
      p.origin?.toLowerCase().includes(q);
    const matchesCat = catFilter === "all" || p.category === catFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <>
      <AnimatePresence>
        {confirmItem && (
          <ConfirmModal
            name={confirmItem.name}
            onConfirm={handleDeleteConfirm}
            onCancel={() => setConfirmItem(null)}
          />
        )}
      </AnimatePresence>

      <div className="space-y-5">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Gem size={22} className="text-gold" />
              <h2 className="font-serif text-2xl font-bold text-white tracking-tight">Gemstone Inventory</h2>
            </div>
            <p className="text-slate-400 text-xs sm:text-sm mt-1">
              {products.length} certified gemstone lots currently managed in the vault
            </p>
          </div>
          <Link
            href="/admin/products/new"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C59E3F] to-[#DFC27F] hover:from-[#DFC27F] hover:to-[#C59E3F] text-[#0B192C] font-bold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-gold/20 shrink-0 cursor-pointer"
          >
            <Plus size={17} /> List Gemstone Lot
          </Link>
        </div>

        {/* Filter bar */}
        <div className="bg-[#0B192C] rounded-2xl border border-slate-800 shadow-sm p-4 flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <div className="relative flex-1 max-w-sm w-full">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by gem name, lot ref, origin…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-8 py-2.5 bg-[#060F1A] text-white border border-slate-700/80 rounded-xl text-sm outline-none focus:border-gold transition-all placeholder:text-slate-500"
            />
            {search && (
              <button onClick={() => setSearch("")} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
                <X size={13} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Filter size={13} className="text-slate-400 shrink-0" />
            <select
              value={catFilter}
              onChange={e => setCatFilter(e.target.value)}
              className="bg-[#060F1A] text-slate-200 border border-slate-700/80 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-gold transition-all cursor-pointer"
            >
              <option value="all">All Gem Categories</option>
              {categories.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
            </select>
          </div>

          <p className="text-white/25 text-sm ml-auto shrink-0 font-mono">
            <span className="text-white font-semibold">{filtered.length}</span> / {products.length} lots
          </p>
        </div>

        {loading ? (
          <div className="bg-[#0B192C] rounded-2xl border border-slate-800 p-16 text-center">
            <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-slate-400 mt-3 text-sm">Loading gemstone catalog…</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-[#0B192C] rounded-2xl border border-slate-800 p-16 text-center">
            <Package size={36} className="mx-auto mb-3 text-slate-500" />
            <p className="text-slate-400">No gemstone lots match your filters.</p>
            {(search || catFilter !== "all") && (
              <button
                onClick={() => { setSearch(""); setCatFilter("all"); }}
                className="mt-2 text-gold text-sm hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="bg-[#0B192C] rounded-2xl border border-slate-800 shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[750px]">
                <thead>
                  <tr className="border-b border-slate-800 bg-[#060F1A]">
                    <th className="text-left px-5 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gemstone Lot</th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Category</th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Carat / Cut</th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Asking Price</th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Featured</th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">New</th>
                    <th className="text-left px-4 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Badge</th>
                    <th className="text-right px-5 py-3.5 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80">
                  {filtered.map(product => (
                    <tr
                      key={product.id}
                      className={cn(
                        "transition-colors group",
                        deletingId === product.id ? "opacity-40 pointer-events-none" : "hover:bg-white/[0.02]"
                      )}
                    >
                      {/* Gem details */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-[#0a0a0c] shrink-0 border border-white/8">
                            <img
                              src={getProductImage(product.images?.[0])}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                              referrerPolicy="no-referrer"
                              onError={handleImageFallback}
                            />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm font-medium text-white/90 truncate max-w-[240px] group-hover:text-gold transition-colors">
                              {product.name}
                            </div>
                            <div className="text-[11px] text-white/30 truncate max-w-[240px] flex items-center gap-1.5 mt-0.5">
                              {product.modelNumber && <span className="font-mono text-gold/60">{product.modelNumber}</span>}
                              {product.origin && <span>• {product.origin}</span>}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-4 py-3.5">
                        <span className="text-xs text-white/60 capitalize bg-white/4 px-2 py-0.5 rounded-md border border-white/6">
                          {product.category?.replace(/-/g, " ")}
                        </span>
                      </td>

                      {/* Carat / Cut */}
                      <td className="px-4 py-3.5">
                        <div className="text-xs text-white/80 font-medium">
                          {product.carat ? `${product.carat} ct` : "—"}
                        </div>
                        <div className="text-[10px] text-white/35">
                          {product.cutShape || "Unspecified"}
                        </div>
                      </td>

                      {/* Price */}
                      <td className="px-4 py-3.5">
                        <span className="text-xs font-semibold text-gold font-mono">
                          {product.price ? `$${product.price.toLocaleString("en-US")}` : "Inquire"}
                        </span>
                      </td>

                      {/* Featured */}
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => handleToggleFeatured(product)}
                          disabled={togglingId === product.id}
                          title={product.isFeatured ? "Remove from featured" : "Mark as featured"}
                          className="transition-all disabled:opacity-40"
                        >
                          {product.isFeatured ? (
                            <ToggleRight size={22} className="text-gold" />
                          ) : (
                            <ToggleLeft size={22} className="text-white/20 hover:text-white/50" />
                          )}
                        </button>
                      </td>

                      {/* New */}
                      <td className="px-4 py-3.5">
                        <button
                          onClick={() => handleToggleNew(product)}
                          disabled={togglingId === product.id}
                          title={product.isNew ? "Remove from new arrivals" : "Mark as new"}
                          className="transition-all disabled:opacity-40"
                        >
                          {product.isNew ? (
                            <ToggleRight size={22} className="text-green-400" />
                          ) : (
                            <ToggleLeft size={22} className="text-white/20 hover:text-white/50" />
                          )}
                        </button>
                      </td>

                      {/* Badge */}
                      <td className="px-4 py-3.5">
                        {product.badge ? (
                          <span className="text-[10px] bg-gold/10 text-gold/90 font-semibold px-2 py-0.5 rounded-full border border-gold/20">
                            {product.badge}
                          </span>
                        ) : (
                          <span className="text-white/20 text-xs">—</span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-end gap-1">
                          <Link
                            href={`/gemstones/${product.slug}`}
                            target="_blank"
                            className="p-2 text-white/30 hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                            title="View on marketplace"
                          >
                            <ExternalLink size={15} />
                          </Link>
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="p-2 text-white/30 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-colors"
                            title="Edit gemstone details"
                          >
                            <Edit size={15} />
                          </Link>
                          <button
                            onClick={() => setConfirmItem(product)}
                            disabled={deletingId === product.id}
                            className="p-2 text-white/30 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-30"
                            title="Delete"
                          >
                            {deletingId === product.id ? (
                              <div className="w-3.5 h-3.5 border border-red-400/30 border-t-red-400 rounded-full animate-spin" />
                            ) : (
                              <Trash2 size={15} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="px-5 py-3 border-t border-white/5 flex items-center justify-between">
              <p className="text-[11px] text-white/30">
                Showing {filtered.length} of {products.length} gemstone lots
              </p>
              <div className="flex items-center gap-3 text-[11px] text-white/30">
                <span className="flex items-center gap-1">
                  <Star size={11} className="text-gold" /> {products.filter(p => p.isFeatured).length} featured
                </span>
                <span className="flex items-center gap-1 text-green-400">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full" /> {products.filter(p => p.isNew).length} new arrivals
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
