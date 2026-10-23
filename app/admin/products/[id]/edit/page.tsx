"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Save, Plus, X, ImagePlus, Loader2, Sparkles, Gem, Phone, ExternalLink, AlertCircle } from "lucide-react";
import Link from "next/link";
import { updateProduct, buildSlug } from "@/lib/admin-actions";
import { normalizeImageUrl, handleImageFallback } from "@/lib/image-utils";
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

export default function EditGemstoneProductPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notFound, setNotFound] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);
  const [originalSlug, setOriginalSlug] = useState("");
  const [productId, setProductId] = useState<string>("");

  const [form, setForm] = useState({
    name: "",
    category: "",
    lotRef: "",
    shortDescription: "",
    description: "",
    isFeatured: false,
    isNew: false,
    badge: "",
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
    sellerName: "",
    sellerPhone: "",
    sellerWhatsApp: "",
    sellerCountry: "",
  });

  const [images, setImages] = useState<string[]>([""]);
  const [resolvingIndex, setResolvingIndex] = useState<number | null>(null);

  const loadData = useCallback(async () => {
    if (!id) return;
    setLoading(true);
    setNotFound(false);

    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetch(`/api/products?slug=${encodeURIComponent(id)}`, { cache: "no-store" }),
        fetch("/api/categories", { cache: "no-store" }),
      ]);

      if (categoriesRes.ok) {
        const cdata = await categoriesRes.json();
        setCategories(Array.isArray(cdata) ? cdata : []);
      }

      let product: any = null;

      if (productsRes.ok) {
        const pdata = await productsRes.json();
        if (pdata && !Array.isArray(pdata) && (pdata.id || pdata.slug)) {
          product = pdata;
        } else if (Array.isArray(pdata) && pdata.length > 0) {
          product = pdata.find((p: any) => String(p.id) === id || p.slug === id) || pdata[0];
        }
      }

      if (!product) {
        const allRes = await fetch("/api/products", { cache: "no-store" });
        if (allRes.ok) {
          const allData = await allRes.json();
          if (Array.isArray(allData)) {
            product = allData.find((p: any) => String(p.id) === id || p.slug === id) || null;
          }
        }
      }

      if (!product) {
        setNotFound(true);
        setLoading(false);
        return;
      }

      setProductId(String(product.id));
      setOriginalSlug(product.slug || "");

      // Extract specs or custom fields
      const specs = product.specifications || {};

      setForm({
        name: product.name || "",
        category: product.category || "",
        lotRef: product.modelNumber || product.model_number || "",
        shortDescription: product.shortDescription || product.short_description || "",
        description: product.description || "",
        isFeatured: !!(product.isFeatured ?? product.is_featured),
        isNew: !!(product.isNew ?? product.is_new),
        badge: product.badge || "",
        price: product.price !== null && product.price !== undefined ? String(product.price) : "",
        carat: product.carat !== null && product.carat !== undefined ? String(product.carat) : (specs["Carat Weight"] || ""),
        origin: product.origin || specs["Origin"] || "",
        cutShape: product.cutShape || product.cut_shape || specs["Shape / Cut"] || specs["Cut"] || "",
        colorGrade: product.colorGrade || product.color_grade || specs["Color"] || "",
        clarity: product.clarity || specs["Clarity"] || "",
        treatment: product.treatment || specs["Treatment"] || "",
        certLab: product.certLab || product.cert_lab || specs["Certification"] || "",
        certNumber: product.certNumber || product.cert_number || specs["Certificate No."] || "",
        dimensions: product.dimensions || specs["Dimensions"] || "",
        videoUrl: product.videoUrl || product.video_url || "",
        sellerName: product.sellerName || product.seller_name || "",
        sellerPhone: product.sellerPhone || product.seller_phone || "",
        sellerWhatsApp: product.sellerWhatsApp || product.seller_whatsapp || "",
        sellerCountry: product.sellerCountry || product.seller_country || "",
      });

      const loadedImgs = Array.isArray(product.images) && product.images.length > 0
        ? product.images.filter(Boolean)
        : [""];
      setImages(loadedImgs.length > 0 ? loadedImgs : [""]);

    } catch (err) {
      console.error(err);
      toast.error("Failed to load gemstone lot");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadData();
  }, [loadData]);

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
      toast.error("Title and category are required");
      return;
    }
    setSaving(true);

    const specsObj: Record<string, string> = {
      "Carat Weight": form.carat ? `${form.carat} ct` : "",
      "Shape / Cut": form.cutShape,
      "Color": form.colorGrade,
      "Clarity": form.clarity,
      "Origin": form.origin,
      "Treatment": form.treatment,
      "Certification": form.certLab,
      "Dimensions": form.dimensions,
    };
    Object.keys(specsObj).forEach(k => {
      if (!specsObj[k]) delete specsObj[k];
    });

    const payload: any = {
      name: form.name.trim(),
      slug: originalSlug || buildSlug(form.name),
      category: form.category,
      model_number: form.lotRef.trim(),
      short_description: form.shortDescription.trim(),
      description: form.description.trim(),
      images: images.filter(u => u.trim()),
      is_featured: form.isFeatured,
      is_new: form.isNew,
      badge: form.badge.trim(),
      specifications: specsObj,
      // Gemstone fields
      price: form.price ? parseFloat(form.price) : 0,
      carat: form.carat ? parseFloat(form.carat) : null,
      origin: form.origin.trim(),
      cut_shape: form.cutShape,
      color_grade: form.colorGrade.trim(),
      clarity: form.clarity.trim(),
      treatment: form.treatment,
      cert_lab: form.certLab,
      dimensions: form.dimensions.trim(),
      // Seller info
      seller_name: form.sellerName.trim(),
      seller_phone: form.sellerPhone.trim(),
      seller_whatsapp: form.sellerWhatsApp.trim(),
    };

    const { error } = await updateProduct(productId, payload);
    if (error) {
      toast.error("Failed to update: " + error);
    } else {
      toast.success("Gemstone lot updated successfully!");
      router.push("/admin/products");
      router.refresh();
      return;
    }
    setSaving(false);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-3">
        <Loader2 size={32} className="text-gold animate-spin" />
        <p className="text-white/40 text-sm">Loading gemstone details…</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="max-w-md mx-auto text-center py-20 space-y-4">
        <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto text-red-400">
          <AlertCircle size={26} />
        </div>
        <h2 className="text-xl font-bold text-white">Gemstone Lot Not Found</h2>
        <p className="text-white/40 text-sm">The lot you are trying to edit does not exist or has been removed.</p>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-[#151518] font-bold rounded-xl text-sm hover:bg-gold/90 transition-all"
        >
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-4">
          <Link href="/admin/products" className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h2 className="font-serif text-2xl font-bold text-white tracking-tight">Edit Gemstone Lot</h2>
            <p className="text-slate-400 text-xs sm:text-sm mt-0.5">Update specifications, pricing, and certified details for this gemstone</p>
          </div>
        </div>

        {originalSlug && (
          <Link
            href={`/gemstones/${originalSlug}`}
            target="_blank"
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-gold/80 hover:text-gold bg-gold/10 hover:bg-gold/15 border border-gold/20 rounded-xl transition-all"
          >
            <ExternalLink size={14} /> View Live Lot
          </Link>
        )}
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
              {originalSlug && <p className="text-[10px] text-white/25 mt-1 font-mono">slug: /gemstones/{originalSlug}</p>}
            </div>
            <div>
              <label className={labelCls}>Lot Reference / Certificate Ref</label>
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
            {saving ? "Saving Changes…" : "Save Gemstone Changes"}
          </button>
        </div>
      </form>
    </div>
  );
}
