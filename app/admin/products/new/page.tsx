"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save, Plus, X, ImagePlus, Loader2, Sparkles, Gem, Phone, MessageCircle } from "lucide-react";
import Link from "next/link";
import { createProduct, buildSlug } from "@/lib/admin-actions";
import { normalizeImageUrl, getProductImage, handleImageFallback } from "@/lib/image-utils";
import toast from "react-hot-toast";

const inputCls = "w-full px-4 py-3 bg-[#060F1A] text-white border border-slate-700/80 rounded-xl text-sm outline-none focus:border-gold focus:ring-2 focus:ring-gold/20 transition-all placeholder:text-slate-500";
const labelCls = "block text-[10.5px] font-bold text-slate-300 uppercase tracking-wider mb-2";
const sectionCls = "bg-[#0B192C] rounded-2xl border border-slate-800 p-6 space-y-5 shadow-sm";

const GEM_CATEGORIES = [
  "sapphires", "rubies", "emeralds", "spinels", "alexandrite",
  "tanzanite", "tsavorite", "paraiba-tourmaline", "padparadscha",
  "demantoid-garnet", "aquamarine", "morganite", "other-gems",
];

const CUT_SHAPES = [
  "Cushion", "Oval", "Pear", "Round Brilliant", "Emerald Cut", "Marquise",
  "Princess", "Heart", "Radiant", "Asscher", "Cabochon", "Briolette",
  "Trillion", "Custom / Other",
];

const CERT_LABS = [
  "GIA", "GRS", "Gübelin", "SSEF", "Lotus Gemology", "IGI", "AGL",
  "NGJA", "Bellerophon", "GIT", "No Certificate",
];

const TREATMENT_OPTIONS = [
  "Unheated / 100% Natural", "Heated", "Minor Oil", "Cedar Oil Filling",
  "Fracture Filled", "Diffusion Treated", "Irradiated", "Untreated",
];

export default function NewGemstoneProductPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  const [form, setForm] = useState({
    // Basic
    name: "",
    category: "",
    lotRef: "",       // maps to model_number
    shortDescription: "",
    description: "",
    isFeatured: false,
    isNew: false,
    badge: "",
    // Gemstone specifics
    price: "",
    carat: "",
    origin: "",
    cutShape: "",
    colorGrade: "",
    clarity: "",
    treatment: "",
    certLab: "",
    certNumber: "",
    dimensions: "",
    videoUrl: "",
    // Seller info
    sellerName: "",
    sellerPhone: "",
    sellerWhatsApp: "",
    sellerCountry: "",
  });
  const [images, setImages] = useState<string[]>([""]);
  const [resolvingIndex, setResolvingIndex] = useState<number | null>(null);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/categories", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setCategories(Array.isArray(data) ? data : []);
      }
    } catch { /* ignore */ }
  }, []);

  useEffect(() => { fetchCategories(); }, [fetchCategories]);

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm(p => ({ ...p, [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value }));
  };

  const handleImageChange = async (index: number, rawVal: string) => {
    let val = rawVal.trim();
    val = normalizeImageUrl(val);
    const updated = [...images];
    updated[index] = val;
    setImages(updated);

    if (val.includes("pinterest.com/pin/") || val.includes("pin.it/")) {
      setResolvingIndex(index);
      try {
        const res = await fetch(`/api/resolve-image?url=${encodeURIComponent(val)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.resolvedUrl) {
            const resolved = [...images];
            resolved[index] = data.resolvedUrl;
            setImages(resolved);
            toast.success("Pinterest image link resolved!");
          }
        }
      } catch { /* ignore */ } finally {
        setResolvingIndex(null);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.category) {
      toast.error("Name and category are required");
      return;
    }
    setSaving(true);

    const payload = {
      name:              form.name.trim(),
      slug:              buildSlug(form.name),
      category:          form.category,
      model_number:      form.lotRef.trim(),
      short_description: form.shortDescription.trim(),
      description:       form.description.trim(),
      images:            images.filter(u => u.trim()),
      features:          [],
      specifications:    {},
      is_featured:       form.isFeatured,
      is_new:            form.isNew,
      badge:             form.badge.trim(),
      // Gemstone specific
      price:             form.price ? parseFloat(form.price) : null,
      carat:             form.carat ? parseFloat(form.carat) : null,
      origin:            form.origin.trim(),
      cut_shape:         form.cutShape,
      color_grade:       form.colorGrade.trim(),
      clarity:           form.clarity.trim(),
      treatment:         form.treatment,
      cert_lab:          form.certLab,
      cert_number:       form.certNumber.trim(),
      dimensions:        form.dimensions.trim(),
      video_url:         form.videoUrl.trim(),
      // Seller info
      seller_name:       form.sellerName.trim(),
      seller_phone:      form.sellerPhone.trim(),
      seller_whatsapp:   form.sellerWhatsApp.trim(),
      seller_country:    form.sellerCountry.trim(),
    };

    const { error } = await createProduct(payload);
    if (error) {
      toast.error("Failed to create: " + error);
    } else {
      toast.success("Gemstone lot listed successfully!");
      router.push("/admin/products");
      router.refresh();
      return;
    }
    setSaving(false);
  };

  return (
    <div className="max-w-4xl space-y-5">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/admin/products" className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h2 className="font-serif text-2xl font-bold text-white tracking-tight">List New Gemstone Lot</h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Add a certified gemstone to the Azytion GemTrade marketplace</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* ── Lot Identification ── */}
        <div className={sectionCls}>
          <div className="flex items-center gap-2 mb-1">
            <Gem size={15} className="text-gold" />
            <h3 className="font-semibold text-white text-sm">Lot Identification</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className={labelCls}>Gemstone Title *</label>
              <input
                type="text" name="name" value={form.name} onChange={set} required
                placeholder="e.g. Royal Blue Ceylon Sapphire — Unheated, Cushion Cut"
                className={inputCls}
              />
              {form.name && <p className="text-[10px] text-white/25 mt-1 font-mono">slug: /gemstones/{buildSlug(form.name)}</p>}
            </div>
            <div>
              <label className={labelCls}>Lot Reference / Certificate Ref *</label>
              <input
                type="text" name="lotRef" value={form.lotRef} onChange={set}
                placeholder="e.g. AZ-SAP-2024-001"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Gem Category *</label>
              <select name="category" value={form.category} onChange={set} required className={`${inputCls} cursor-pointer`}>
                <option value="">Select Category…</option>
                {categories.length > 0
                  ? categories.map(c => <option key={c.id} value={c.slug}>{c.icon} {c.name}</option>)
                  : GEM_CATEGORIES.map(cat => (
                      <option key={cat} value={cat}>
                        {cat.replace(/-/g, " ").replace(/\b\w/g, l => l.toUpperCase())}
                      </option>
                    ))
                }
              </select>
            </div>
          </div>
          <div>
            <label className={labelCls}>Short Description *</label>
            <input
              type="text" name="shortDescription" value={form.shortDescription} onChange={set} required
              placeholder="Brief summary shown in marketplace cards (e.g. 4.85 ct unheated Padparadscha, GIA certified)"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Full Description / Provenance Story</label>
            <textarea
              name="description" value={form.description} onChange={set} rows={4}
              placeholder="Detailed gemological description, mining history, optical characteristics, cut craftsmanship notes…"
              className={`${inputCls} resize-none`}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className={labelCls}>Badge Label</label>
              <input type="text" name="badge" value={form.badge} onChange={set} placeholder="e.g. Museum Grade, Rare Find" className={inputCls} />
            </div>
            <label className="flex items-center gap-3 cursor-pointer pt-6">
              <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={set} className="w-4 h-4 rounded accent-gold" />
              <span className="text-sm text-white/60">Featured on Homepage</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer pt-6">
              <input type="checkbox" name="isNew" checked={form.isNew} onChange={set} className="w-4 h-4 rounded accent-gold" />
              <span className="text-sm text-white/60">New Arrival</span>
            </label>
          </div>
        </div>

        {/* ── Gemological Specifications ── */}
        <div className={sectionCls}>
          <h3 className="font-semibold text-white text-sm">Gemological Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className={labelCls}>Asking Price (USD)</label>
              <input
                type="number" name="price" value={form.price} onChange={set}
                placeholder="e.g. 24500" min="0" step="1"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Carat Weight</label>
              <input
                type="number" name="carat" value={form.carat} onChange={set}
                placeholder="e.g. 5.42" min="0" step="0.01"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Dimensions (mm)</label>
              <input
                type="text" name="dimensions" value={form.dimensions} onChange={set}
                placeholder="e.g. 10.4 × 8.7 × 5.9"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Origin / Provenance</label>
              <input
                type="text" name="origin" value={form.origin} onChange={set}
                placeholder="e.g. Ceylon (Sri Lanka), Burma (Myanmar)"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Cut & Shape</label>
              <select name="cutShape" value={form.cutShape} onChange={set} className={`${inputCls} cursor-pointer`}>
                <option value="">Select Cut…</option>
                {CUT_SHAPES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Color Grade</label>
              <input
                type="text" name="colorGrade" value={form.colorGrade} onChange={set}
                placeholder="e.g. Royal Blue, Vivid Red, Pigeon Blood"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Clarity</label>
              <input
                type="text" name="clarity" value={form.clarity} onChange={set}
                placeholder="e.g. Eye-Clean, VVS, Loupe Clean"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Treatment Status</label>
              <select name="treatment" value={form.treatment} onChange={set} className={`${inputCls} cursor-pointer`}>
                <option value="">Select Treatment…</option>
                {TREATMENT_OPTIONS.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Certifying Laboratory</label>
              <select name="certLab" value={form.certLab} onChange={set} className={`${inputCls} cursor-pointer`}>
                <option value="">Select Lab…</option>
                {CERT_LABS.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <div className="md:col-span-2">
              <label className={labelCls}>Certificate / Report Number</label>
              <input
                type="text" name="certNumber" value={form.certNumber} onChange={set}
                placeholder="e.g. GIA 6227815399"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>360° Video URL</label>
              <input
                type="url" name="videoUrl" value={form.videoUrl} onChange={set}
                placeholder="YouTube / Vimeo link"
                className={inputCls}
              />
            </div>
          </div>
        </div>

        {/* ── Product Images ── */}
        <div className={sectionCls}>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <ImagePlus size={15} className="text-gold/60" />
              <h3 className="font-semibold text-white text-sm">Gemstone Images</h3>
            </div>
            <span className="text-[11px] text-gold/80 flex items-center gap-1.5 bg-gold/10 px-2.5 py-1 rounded-full border border-gold/15">
              <Sparkles size={11} /> Supports Google Drive & Pinterest
            </span>
          </div>
          <p className="text-white/40 text-xs leading-relaxed">
            Paste image links from Google Drive, Pinterest, or direct URLs. First image is used as the main card thumbnail.
          </p>
          {images.map((img, i) => (
            <div key={i} className="flex gap-2 items-center">
              <div className="relative flex-1">
                <input
                  type="text" value={img}
                  onChange={e => handleImageChange(i, e.target.value)}
                  placeholder={`Image URL ${i + 1}${i === 0 ? " (main/thumbnail)" : ""}`}
                  className={inputCls}
                />
                {resolvingIndex === i && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Loader2 size={16} className="animate-spin text-gold" />
                  </div>
                )}
              </div>
              {img && (
                <div className="w-12 h-12 rounded-xl border border-white/8 overflow-hidden shrink-0 bg-white/5">
                  <img
                    src={img} alt=""
                    className="w-full h-full object-cover"
                    onError={handleImageFallback}
                  />
                </div>
              )}
              {images.length > 1 && (
                <button
                  type="button"
                  onClick={() => setImages(images.filter((_, idx) => idx !== i))}
                  className="p-2 text-white/20 hover:text-red-400 rounded-lg hover:bg-red-500/5 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          ))}
          <button
            type="button"
            onClick={() => setImages([...images, ""])}
            className="flex items-center gap-2 text-white/30 hover:text-white text-sm border border-dashed border-white/10 hover:border-white/20 px-4 py-2.5 rounded-xl transition-all w-full justify-center"
          >
            <Plus size={14} /> Add Another Image URL
          </button>
        </div>

        {/* ── Seller Information ── */}
        <div className={sectionCls}>
          <div className="flex items-center gap-2 mb-1">
            <Phone size={15} className="text-gold" />
            <h3 className="font-semibold text-white text-sm">Seller / Consignor Information</h3>
          </div>
          <p className="text-white/30 text-xs">
            These details allow buyers to contact the seller directly via call or WhatsApp. Leave blank to fallback to Azytion Broker Desk.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className={labelCls}>Seller / Consignor Name</label>
              <input
                type="text" name="sellerName" value={form.sellerName} onChange={set}
                placeholder="e.g. Rathna Gems, Mr. Karunaratne"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Seller Country / Location</label>
              <input
                type="text" name="sellerCountry" value={form.sellerCountry} onChange={set}
                placeholder="e.g. Sri Lanka, Thailand, Colombia"
                className={inputCls}
              />
            </div>
            <div>
              <label className={labelCls}>Seller Direct Phone (with country code)</label>
              <input
                type="tel" name="sellerPhone" value={form.sellerPhone} onChange={set}
                placeholder="e.g. +94 77 123 4567"
                className={inputCls}
              />
              <p className="text-[10px] text-white/20 mt-1">Used for &quot;Call Seller&quot; button on product page</p>
            </div>
            <div>
              <label className={labelCls}>Seller WhatsApp Number (with country code)</label>
              <input
                type="tel" name="sellerWhatsApp" value={form.sellerWhatsApp} onChange={set}
                placeholder="e.g. +94 77 123 4567"
                className={inputCls}
              />
              <p className="text-[10px] text-white/20 mt-1">Used for WhatsApp direct contact button</p>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-4 pb-8">
          <Link
            href="/admin/products"
            className="px-6 py-3 border border-white/8 text-white/50 hover:text-white hover:border-white/20 font-semibold rounded-xl text-sm transition-all"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 bg-gold hover:bg-gold/90 text-[#151518] font-bold px-8 py-3 rounded-xl text-sm transition-all disabled:opacity-60"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? "Listing Gemstone…" : "List Gemstone in Marketplace"}
          </button>
        </div>
      </form>
    </div>
  );
}
