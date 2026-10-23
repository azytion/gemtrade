"use client";

import { useState, useEffect, useCallback } from "react";
import { Plus, Edit, Trash2, Gem, Sparkles, Image, Check, X, Loader2 } from "lucide-react";
import { Category } from "@/lib/types";
import toast from "react-hot-toast";
import { motion, AnimatePresence } from "framer-motion";

const inputCls = "w-full px-4 py-2.5 bg-[#060F1A] text-white border border-slate-700/80 rounded-xl text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all placeholder:text-slate-500";
const labelCls = "block text-[10.5px] font-bold text-slate-300 uppercase tracking-wider mb-2";

const MAIN_CATEGORY_OPTIONS = [
  { value: "precious-gems", label: "Precious Gemstones (Sapphire, Ruby, Emerald, Padparadscha)" },
  { value: "rare-collector", label: "Rare Collector & Exotic (Alexandrite, Spinel, Paraíba, Tanzanite)" },
  { value: "rough-specimens", label: "Rough & Mineral Specimens" },
  { value: "fine-jewelry", label: "Fine Jewelry & Mounted Lots" },
  { value: "other", label: "Other Gemstone Varieties" }
];

export default function AdminCategoriesPage() {
  const [cats, setCats] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    description: "",
    icon: "",
    image: "",
    mainCategory: "precious-gems"
  });

  const fetchCategories = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setCats(Array.isArray(data) ? data : []);
      } else {
        toast.error("Failed to load categories");
      }
    } catch {
      toast.error("Failed to load categories");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const openAdd = () => {
    setForm({
      name: "",
      slug: "",
      description: "",
      icon: "💎",
      image: "",
      mainCategory: "precious-gems"
    });
    setEditingId(null);
    setShowForm(true);
  };

  const openEdit = (cat: Category) => {
    setForm({
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      icon: cat.icon || "💎",
      image: cat.image || "",
      mainCategory: cat.mainCategory ?? cat.main_category ?? "precious-gems",
    });
    setEditingId(cat.id);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const handleNameChange = (name: string) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    setForm(p => ({
      ...p,
      name,
      slug: editingId ? p.slug : slug
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error("Category name is required");
      return;
    }
    setSubmitting(true);

    const slug = form.slug.trim() || form.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const mainCat = form.mainCategory || "precious-gems";
    const defaultImg = "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=800&q=80";

    try {
      if (editingId) {
        const currentCat = cats.find(c => c.id === editingId);
        const res = await fetch("/api/categories", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            id: editingId,
            name: form.name.trim(),
            slug,
            main_category: mainCat,
            description: form.description.trim(),
            icon: form.icon || "💎",
            image: form.image.trim() || currentCat?.image || defaultImg,
          }),
        });
        const json = await res.json();
        if (!res.ok) {
          toast.error(json.error || "Failed to update category");
          return;
        }
        if (json?.data) {
          setCats(p => p.map(c => c.id === editingId ? json.data : c));
        } else {
          fetchCategories();
        }
        toast.success("Category updated successfully");
      } else {
        const res = await fetch("/api/categories", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: form.name.trim(),
            slug,
            main_category: mainCat,
            description: form.description.trim(),
            icon: form.icon || "💎",
            image: form.image.trim() || defaultImg,
          }),
        });
        const json = await res.json();
        if (!res.ok || !json.data) {
          toast.error(json.error || "Failed to create category");
          return;
        }
        setCats(p => [...p, json.data as Category]);
        toast.success("New gemstone category added");
      }
      closeForm();
    } catch {
      toast.error("Request failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete category "${name}"? Existing gemstones under this category will need reassignment.`)) return;
    try {
      const res = await fetch(`/api/categories?id=${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) {
        toast.error(json.error || "Failed to delete category");
        return;
      }
      setCats(p => p.filter(c => c.id !== id));
      toast.success(`Category "${name}" deleted`);
    } catch {
      toast.error("Request failed");
    }
  };

  const preciousGems = cats.filter(c => (c.mainCategory ?? c.main_category) === "precious-gems");
  const rareCollector = cats.filter(c => (c.mainCategory ?? c.main_category) === "rare-collector");
  const roughSpecimens = cats.filter(c => (c.mainCategory ?? c.main_category) === "rough-specimens");
  const otherCats = cats.filter(c => {
    const mc = c.mainCategory ?? c.main_category;
    return mc !== "precious-gems" && mc !== "rare-collector" && mc !== "rough-specimens";
  });

  function CatGrid({ items, label }: { items: Category[]; label: string }) {
    if (items.length === 0) return null;
    return (
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-white/40 uppercase tracking-widest flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold/60 inline-block" />
          {label} · <span className="text-white/60 font-mono">{items.length}</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map(cat => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0B192C] rounded-2xl border border-slate-800 overflow-hidden hover:border-gold/50 shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="h-32 overflow-hidden relative bg-[#060F1A]">
                  <img
                    src={cat.image || "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=800&q=80"}
                    alt={cat.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/40 to-transparent" />
                  <div className="absolute top-2.5 left-2.5 text-2xl filter drop-shadow">{cat.icon || "💎"}</div>
                  <div className="absolute top-2.5 right-2.5 text-[10px] font-mono px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-md text-gold border border-gold/30">
                    /{cat.slug}
                  </div>
                </div>
                <div className="p-4 space-y-1.5">
                  <h4 className="font-semibold text-white text-sm group-hover:text-gold transition-colors flex items-center gap-2">
                    {cat.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">{cat.description || "Certified natural gemstone lots."}</p>
                </div>
              </div>
              <div className="px-4 pb-4 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-medium">
                  {cat.productCount ?? cat.product_count ?? 0} lots listed
                </span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => openEdit(cat)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-white/40 hover:text-gold hover:bg-gold/10 px-2.5 py-1 rounded-lg transition-all"
                  >
                    <Edit size={12} /> Edit
                  </button>
                  <button
                    onClick={() => handleDelete(cat.id, cat.name)}
                    className="flex items-center gap-1 text-[11px] font-semibold text-white/40 hover:text-red-400 hover:bg-red-500/10 px-2.5 py-1 rounded-lg transition-all"
                  >
                    <Trash2 size={12} /> Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <Loader2 size={32} className="text-gold animate-spin" />
        <p className="text-white/40 text-sm">Loading gemstone categories…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-white tracking-tight">Gemstone Categories</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-1">
            {cats.length} active marketplace categories for rough, cut & certified gemstones
          </p>
        </div>
        <button
          onClick={openAdd}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-[#C59E3F] to-[#DFC27F] hover:from-[#DFC27F] hover:to-[#C59E3F] text-[#0B192C] font-bold px-5 py-2.5 rounded-xl transition-all shadow-md shadow-gold/20 cursor-pointer"
        >
          <Plus size={17} /> Add Gem Category
        </button>
      </div>

      {/* Add / Edit Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="bg-[#0B192C] rounded-2xl border border-slate-700 shadow-2xl overflow-hidden"
          >
            <div className="h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
            <div className="p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-2">
                  <Gem size={17} className="text-gold" />
                  <h3 className="font-semibold text-white text-base">{editingId ? "Edit Gemstone Category" : "New Gemstone Category"}</h3>
                </div>
                <button onClick={closeForm} className="text-white/30 hover:text-white p-1 rounded-lg">
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className={labelCls}>Category Tier / Classification *</label>
                    <select
                      value={form.mainCategory}
                      onChange={e => setForm(p => ({ ...p, mainCategory: e.target.value }))}
                      className={`${inputCls} cursor-pointer`}
                      required
                    >
                      {MAIN_CATEGORY_OPTIONS.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Category Name *</label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={e => handleNameChange(e.target.value)}
                      required
                      placeholder="e.g. Royal Blue Ceylon Sapphires"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label className={labelCls}>URL Slug *</label>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={e => setForm(p => ({ ...p, slug: e.target.value }))}
                      required
                      placeholder="e.g. sapphires"
                      className={`${inputCls} font-mono text-xs`}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelCls}>Emoji Icon</label>
                    <input
                      type="text"
                      value={form.icon}
                      onChange={e => setForm(p => ({ ...p, icon: e.target.value }))}
                      placeholder="e.g. 💎, 🔴, 🟢, 🌸"
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Banner / Card Image URL</label>
                    <input
                      type="url"
                      value={form.image}
                      onChange={e => setForm(p => ({ ...p, image: e.target.value }))}
                      placeholder="https://images.unsplash.com/..."
                      className={inputCls}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelCls}>Short Description & Mineral Characteristics</label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                    placeholder="Brief description of optical characteristics, origin, and rarity shown to buyers."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                {form.image && (
                  <div className="w-36 h-20 rounded-xl overflow-hidden border border-white/10 relative">
                    <img src={form.image} alt="Preview" className="w-full h-full object-cover" />
                    <span className="absolute bottom-1 right-1 text-[9px] bg-black/70 px-1.5 py-0.5 rounded text-white/70">Preview</span>
                  </div>
                )}

                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-gold hover:bg-gold/90 text-[#151518] font-bold px-6 py-2.5 rounded-xl transition-all text-sm disabled:opacity-60 flex items-center gap-2"
                  >
                    {submitting ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
                    {submitting ? "Saving…" : (editingId ? "Update Category" : "Save Category")}
                  </button>
                  <button
                    type="button"
                    onClick={closeForm}
                    className="border border-white/10 text-white/50 hover:text-white hover:border-white/20 font-semibold px-5 py-2.5 rounded-xl transition-all text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Categories by Tier */}
      <div className="space-y-8">
        <CatGrid items={preciousGems} label="Precious Gemstones" />
        <CatGrid items={rareCollector} label="Rare Collector & Exotic Gemstones" />
        <CatGrid items={roughSpecimens} label="Rough & Mineral Specimens" />
        {otherCats.length > 0 && <CatGrid items={otherCats} label="Other Gemstone Categories" />}
      </div>
    </div>
  );
}
