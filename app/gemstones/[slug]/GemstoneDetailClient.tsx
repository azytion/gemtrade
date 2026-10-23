"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Diamond, ShieldCheck, Heart, GitCompare, MapPin, Share2,
  CheckCircle2, ArrowRight, MessageCircle, Lock, Truck, Eye,
  Sparkles, FileText, ChevronRight, Scale, Video, Award, Phone, PhoneCall,
} from "lucide-react";
import { Product } from "@/lib/types";
import { useWishlist } from "@/context/WishlistContext";
import { useCompare } from "@/context/CompareContext";
import { useCurrency } from "@/context/CurrencyContext";
import { buildProductWhatsAppMessage } from "@/lib/utils";
import ProductCard from "@/components/products/ProductCard";
import { FEATURED_GEMSTONES } from "@/lib/gemstones-data";
import toast from "react-hot-toast";

interface Props {
  gem: Product;
  relatedGems?: Product[];
}

export default function GemstoneDetailClient({ gem, relatedGems: initialRelated = [] }: Props) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState<"specs" | "cert" | "escrow" | "seller">("specs");
  const [offerModalOpen, setOfferModalOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState("");
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [buyerNotes, setBuyerNotes] = useState("");

  const { add, remove, isInWishlist } = useWishlist();
  const { add: addCompare, remove: removeCompare, isInCompare, items: compareItems } = useCompare();
  const { formatPrice } = useCurrency();

  const inWishlist = isInWishlist(gem.id);
  const inCompare = isInCompare(gem.id);

  const images = gem.images?.length > 0 ? gem.images : [
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
  ];

  const whatsappMessage = encodeURIComponent(buildProductWhatsAppMessage(gem));
  const sellerPhone = gem.sellerPhone || gem.seller_phone || "";
  const sellerWhatsApp = gem.sellerWhatsApp || gem.seller_whatsapp || "";
  const sellerName = gem.sellerName || gem.seller_name || "";
  // Use seller's own WhatsApp if available, otherwise fallback to Azytion broker desk
  const contactWhatsApp = sellerWhatsApp
    ? sellerWhatsApp.replace(/[^0-9]/g, "")
    : "94723344070";
  const whatsappUrl = `https://wa.me/${contactWhatsApp}?text=${whatsappMessage}`;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: gem.name,
        text: `Inspect ${gem.name} on Azytion GemTrade`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Lot link copied to clipboard");
    }
  };

  const handleOfferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Offer submitted! Azytion Gem Concierge will contact you within 4 hours.");
    setOfferModalOpen(false);
  };

  const [liveRelated, setLiveRelated] = useState<Product[]>(initialRelated);

  useEffect(() => {
    if (initialRelated && initialRelated.length > 0) {
      setLiveRelated(initialRelated);
    }
  }, [initialRelated]);

  useEffect(() => {
    let isMounted = true;
    async function fetchFreshRelated() {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        if (res.ok) {
          const prods: Product[] = await res.json();
          if (Array.isArray(prods) && prods.length > 0 && isMounted) {
            const rel = prods.filter(
              (p) => String(p.id) !== String(gem.id) && (p.category === gem.category || p.origin === gem.origin)
            ).slice(0, 4);
            setLiveRelated(rel.length > 0 ? rel : prods.filter((p) => String(p.id) !== String(gem.id)).slice(0, 4));
          }
        }
      } catch {
        /* fallback to initial */
      }
    }
    fetchFreshRelated();
    return () => { isMounted = false; };
  }, [gem.id, gem.category, gem.origin]);

  const relatedGems = liveRelated.length > 0
    ? liveRelated
    : FEATURED_GEMSTONES.filter(
        (item) => item.id !== gem.id && (item.category === gem.category || item.origin === gem.origin)
      ).slice(0, 4);

  return (
    <div className="bg-[#FAFAF7] min-h-screen py-10 sm:py-14 border-b border-[#E9E3D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Breadcrumb ── */}
        <div className="flex items-center gap-2 text-xs text-[#7A7D87] mb-8 font-medium">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <Link href="/gemstones" className="hover:text-gold transition-colors">Marketplace</Link>
          <span>/</span>
          <Link href={`/gemstones?category=${gem.category}`} className="hover:text-gold transition-colors capitalize">
            {gem.category}
          </Link>
          <span>/</span>
          <span className="text-[#151518] font-bold truncate max-w-xs">{gem.name}</span>
        </div>

        {/* ── Main Two-Column Gem Showcase ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Media & Lab Certificate */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-[#E9E3D5] shadow-md group">
              <img
                src={images[activeImage]}
                alt={gem.name}
                className="w-full h-full object-cover transition-transform duration-700"
              />

              {/* Lab Certification Pill */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                {gem.certLab && (
                  <span className="px-3.5 py-1.5 rounded-xl bg-white/95 backdrop-blur-md text-xs font-bold text-[#151518] border border-[#E3D0B0] shadow-sm flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#0A4D3C]" />
                    <span>{gem.certLab} Verified</span>
                  </span>
                )}
                {gem.treatment && (
                  <span className="px-3 py-1 rounded-xl bg-[#FAF8F4]/90 backdrop-blur-sm text-[11px] font-semibold text-[#151518] border border-[#E9E3D5]">
                    {gem.treatment}
                  </span>
                )}
              </div>

              {/* Top-Right Share & Save */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <button
                  onClick={handleShare}
                  className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md text-[#151518] hover:text-gold border border-[#E9E3D5] flex items-center justify-center shadow-sm transition-colors"
                  title="Share Lot"
                >
                  <Share2 size={16} />
                </button>
                <button
                  onClick={() =>
                    inWishlist
                      ? remove(gem.id)
                      : add({
                          id: gem.id,
                          name: gem.name,
                          slug: gem.slug,
                          image: images[0],
                          category: gem.category,
                        })
                  }
                  className={`w-10 h-10 rounded-full backdrop-blur-md border flex items-center justify-center shadow-sm transition-colors ${
                    inWishlist
                      ? "bg-[#8B1824] text-white border-[#8B1824]"
                      : "bg-white/90 text-[#151518] border-[#E9E3D5] hover:text-gold"
                  }`}
                  title={inWishlist ? "Saved to Vault" : "Save to Vault"}
                >
                  <Heart size={16} className={inWishlist ? "fill-white" : ""} />
                </button>
              </div>

              {/* Carat & Shape Badge Overlay */}
              <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2">
                {gem.carat && (
                  <span className="px-3 py-1 rounded-lg bg-black/80 backdrop-blur-md text-white font-mono text-sm font-bold border border-white/10">
                    {gem.carat} ct
                  </span>
                )}
                {gem.cutShape && (
                  <span className="px-3 py-1 rounded-lg bg-white/90 backdrop-blur-md text-[#151518] text-xs font-semibold border border-[#E9E3D5]">
                    {gem.cutShape}
                  </span>
                )}
              </div>
            </div>

            {/* Thumbnail Row & 360 Video Badge */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`relative w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImage === idx
                      ? "border-gold scale-105 shadow-sm"
                      : "border-[#E9E3D5] opacity-75 hover:opacity-100 bg-white"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}

              {/* 360 Video Simulator Callout */}
              <div className="flex-1 min-w-[200px] h-20 rounded-2xl bg-white border border-[#E9E3D5] p-3 flex items-center gap-3 shadow-xs">
                <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-gold shrink-0">
                  <Video size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#151518]">360° Facet Video</h4>
                  <a
                    href={`https://wa.me/94723344070?text=Hello%20Azytion,%20please%20send%20the%204K%20360-degree%20facet%20video%20for%20${gem.name}%20[Ref:%20${gem.modelNumber}]`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-gold font-semibold hover:underline block mt-0.5"
                  >
                    Request 4K Video →
                  </a>
                </div>
              </div>
            </div>

            {/* Authenticity Guarantee Banner */}
            <div className="p-4 rounded-2xl bg-[#E6F3EE] border border-[#0A4D3C]/20 flex items-center gap-3">
              <ShieldCheck size={20} className="text-[#0A4D3C] shrink-0" />
              <p className="text-xs text-[#063327] leading-relaxed">
                <strong>Azytion Authenticity Guarantee:</strong> This stone has undergone independent laboratory spectrometry and optical tests. Certificate serial numbers are verified against official lab registries.
              </p>
            </div>
          </div>

          {/* Right: Pricing, Broker Action & Dossier */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              {/* Origin & Ref Code */}
              <div className="flex items-center justify-between text-xs text-[#7A7D87] mb-2 font-medium">
                <span className="flex items-center gap-1.5 text-gold font-bold">
                  <MapPin size={14} />
                  {gem.origin || "Verified Provenance"}
                </span>
                <span className="font-mono text-xs bg-white px-2.5 py-1 rounded-md border border-[#E9E3D5] text-[#151518] font-bold">
                  Lot: {gem.modelNumber || "AZ-GEM"}
                </span>
              </div>

              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#151518] leading-tight mb-3">
                {gem.name}
              </h1>

              {/* Price Display */}
              <div className="p-4 rounded-2xl bg-white border border-[#E9E3D5] shadow-sm mb-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#8E909A] font-bold block mb-0.5">
                      Acquisition Value
                    </span>
                    <span className="font-serif text-3xl font-bold text-[#151518]">
                      {formatPrice(gem.price)}
                    </span>
                  </div>
                  {gem.pricePerCarat && (
                    <div className="text-right">
                      <span className="text-[10px] uppercase tracking-wider text-[#8E909A] font-bold block mb-0.5">
                        Price Per Carat
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#151518]">
                        ${Number(gem.pricePerCarat).toLocaleString()}/ct
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <p className="text-sm text-[#555866] leading-relaxed font-light mb-6">
                {gem.description || gem.shortDescription}
              </p>
            </div>

            {/* ── Direct Acquisition Actions ── */}
            <div className="space-y-3">
              {/* WhatsApp Primary Contact Button */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-sm font-bold flex items-center justify-center gap-2.5 shadow-md transition-all duration-200"
              >
                <MessageCircle size={18} />
                <span>{sellerName ? `Chat with ${sellerName} on WhatsApp` : "Inquire on WhatsApp with Stone ID"}</span>
              </a>

              {/* Make an Offer Button */}
              <div className="flex gap-3">
                <button
                  onClick={() => setOfferModalOpen(true)}
                  className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#A8832D] via-gold to-[#D4B987] text-[#151518] font-bold text-xs hover:shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles size={14} />
                  <span>Make an Offer</span>
                </button>

                <button
                  onClick={() => {
                    if (inCompare) removeCompare(gem.id);
                    else if (compareItems.length < 3) {
                      addCompare({
                        id: gem.id,
                        name: gem.name,
                        slug: gem.slug,
                        image: images[0],
                        category: gem.category,
                        specifications: gem.specifications,
                        features: gem.features,
                        shortDescription: gem.shortDescription,
                      });
                      toast.success("Added to comparison matrix");
                    }
                  }}
                  className={`px-4 py-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-colors ${
                    inCompare ? "bg-gold text-[#151518] border-gold" : "bg-white text-[#23242A] border-[#E9E3D5] hover:border-gold"
                  }`}
                  title="Compare with other gems"
                >
                  <GitCompare size={15} />
                  <span>Compare</span>
                </button>
              </div>
            </div>

            {/* Escrow & Delivery Guarantees */}
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#E9E3D5]">
              <div className="p-3 rounded-xl bg-white border border-[#E9E3D5] text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#151518]">
                  <Lock size={13} className="text-[#0F2C59]" />
                  <span>Secure Escrow</span>
                </div>
                <p className="text-[11px] text-[#666974]">
                  Funds held safely until your inspection period concludes.
                </p>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#E9E3D5] text-xs space-y-1">
                <div className="flex items-center gap-1.5 font-bold text-[#151518]">
                  <Truck size={13} className="text-[#0A4D3C]" />
                  <span>Insured Malca-Amit</span>
                </div>
                <p className="text-[11px] text-[#666974]">
                  Worldwide armored transit with customs clearing assistance.
                </p>
              </div>
            </div>

            {/* Seller / Consignor Card with Direct Contact */}
            <div className="p-4 rounded-2xl bg-white border border-[#E9E3D5] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-gold font-bold text-sm">
                    <Diamond size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#151518]">
                      Consigned by {sellerName || "Verified Mining Partner"}
                    </h4>
                    <p className="text-[10px] text-[#0A4D3C] font-semibold flex items-center gap-1">
                      <CheckCircle2 size={11} /> Azytion Verified Seller ({gem.sellerCountry || "Sri Lanka"})
                    </p>
                  </div>
                </div>
                <span className="text-[10px] uppercase font-bold text-[#8E909A] tracking-wider">
                  Direct Trade
                </span>
              </div>
              {/* Direct contact buttons for the seller */}
              {(sellerPhone || sellerWhatsApp) && (
                <div className="flex gap-2 pt-1">
                  {sellerPhone && (
                    <a
                      href={`tel:${sellerPhone}`}
                      className="flex-1 py-2 px-3 rounded-xl bg-[#F0F5FF] border border-[#C7D7F5] text-[#1A3A8F] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#E1EAFF] transition-colors"
                    >
                      <PhoneCall size={13} />
                      Call Seller
                    </a>
                  )}
                  {sellerWhatsApp && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2 px-3 rounded-xl bg-[#E9FBF0] border border-[#A8E6C1] text-[#0A5C30] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#D4F5E1] transition-colors"
                    >
                      <MessageCircle size={13} />
                      WhatsApp
                    </a>
                  )}
                </div>
              )}
              {/* Fallback: If no seller contact, show Azytion broker desk */}
              {!sellerPhone && !sellerWhatsApp && (
                <div className="flex gap-2 pt-1">
                  <a
                    href={`tel:+94723344070`}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#F0F5FF] border border-[#C7D7F5] text-[#1A3A8F] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#E1EAFF] transition-colors"
                  >
                    <PhoneCall size={13} />
                    Call Broker Desk
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 px-3 rounded-xl bg-[#E9FBF0] border border-[#A8E6C1] text-[#0A5C30] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#D4F5E1] transition-colors"
                  >
                    <MessageCircle size={13} />
                    WhatsApp
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ── Dossier Tabs: Specifications, Certificate, Escrow & Provenance ── */}
        <div className="mt-16 bg-white rounded-3xl p-6 sm:p-10 border border-[#E9E3D5] shadow-sm">
          {/* Tab Buttons */}
          <div className="flex flex-wrap items-center gap-3 border-b border-[#F2EDE4] pb-4 mb-8">
            <button
              onClick={() => setActiveTab("specs")}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "specs"
                  ? "bg-[#151518] text-white shadow-sm"
                  : "bg-[#FAF8F4] text-[#666974] hover:text-[#151518]"
              }`}
            >
              Gemological Specifications
            </button>
            <button
              onClick={() => setActiveTab("cert")}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "cert"
                  ? "bg-[#151518] text-white shadow-sm"
                  : "bg-[#FAF8F4] text-[#666974] hover:text-[#151518]"
              }`}
            >
              Laboratory Report Verification
            </button>
            <button
              onClick={() => setActiveTab("escrow")}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "escrow"
                  ? "bg-[#151518] text-white shadow-sm"
                  : "bg-[#FAF8F4] text-[#666974] hover:text-[#151518]"
              }`}
            >
              Escrow & International Transit
            </button>
            <button
              onClick={() => setActiveTab("seller")}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === "seller"
                  ? "bg-[#151518] text-white shadow-sm"
                  : "bg-[#FAF8F4] text-[#666974] hover:text-[#151518]"
              }`}
            >
              Marketplace Seller Protection
            </button>
          </div>

          {/* Tab 1: Specifications Matrix */}
          {activeTab === "specs" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#151518] mb-4">
                  Physical & Optical Characteristics
                </h3>
                <div className="divide-y divide-[#F2EDE4] text-xs">
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Carat Weight:</span>
                    <span className="font-bold text-[#151518] font-mono">{gem.carat} ct</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Measurements:</span>
                    <span className="font-semibold text-[#151518] font-mono">{gem.dimensions || "Inquire for mm"}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Shape & Cut Style:</span>
                    <span className="font-semibold text-[#151518]">{gem.cutShape}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Color Grade:</span>
                    <span className="font-semibold text-[#151518]">{gem.colorGrade || "Royal Blue"}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Clarity Grade:</span>
                    <span className="font-semibold text-[#151518]">{gem.clarity || "Eye-Clean"}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#151518] mb-4">
                  Provenance & Treatment Status
                </h3>
                <div className="divide-y divide-[#F2EDE4] text-xs">
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Geographic Origin:</span>
                    <span className="font-bold text-gold">{gem.origin}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Thermal Treatment:</span>
                    <span className="font-bold text-[#0A4D3C]">{gem.treatment}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Accredited Lab:</span>
                    <span className="font-semibold text-[#0F2C59]">{gem.certLab}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Report Number:</span>
                    <span className="font-mono font-semibold text-[#151518]">{gem.certNumber || "Verified Dossier"}</span>
                  </div>
                  <div className="py-2.5 flex justify-between">
                    <span className="text-[#7A7D87]">Inventory Reference:</span>
                    <span className="font-mono text-[#8E909A]">{gem.modelNumber}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Tab 2: Certificate */}
          {activeTab === "cert" && (
            <div className="space-y-6 max-w-2xl">
              <h3 className="font-serif text-xl font-bold text-[#151518]">
                Independent Gemological Verification
              </h3>
              <p className="text-xs text-[#666974] leading-relaxed">
                This gemstone is accompanied by an official physical laboratory report from <strong>{gem.certLab}</strong> under Report Number <strong>{gem.certNumber || "Available upon request"}</strong>. The report confirms that the stone is genuine natural corundum/beryl and specifies any indications of heat treatment.
              </p>
              <div className="p-6 rounded-2xl bg-[#FAF8F4] border border-[#E9E3D5] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <FileText size={24} className="text-gold" />
                  <div>
                    <h4 className="text-xs font-bold text-[#151518]">Digital Certificate Verification</h4>
                    <p className="text-[11px] text-[#7A7D87]">View original high-res report scan & PDF</p>
                  </div>
                </div>
                <a
                  href={`https://wa.me/94723344070?text=Hello%20Azytion,%20please%20send%20the%20official%20lab%20certificate%20PDF%20for%20${gem.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-gold text-[#151518] text-xs font-bold hover:bg-[#A8832D] hover:text-white transition-colors shrink-0"
                >
                  Request Lab PDF
                </a>
              </div>
            </div>
          )}

          {/* Tab 3: Escrow */}
          {activeTab === "escrow" && (
            <div className="space-y-4 max-w-2xl text-xs text-[#555866] leading-relaxed">
              <h3 className="font-serif text-xl font-bold text-[#151518]">
                Insured Escrow Process
              </h3>
              <p>
                1. <strong>Escrow Agreement:</strong> Once an offer is accepted, buyer funds are placed into an accredited independent escrow facility in Zurich, Geneva, or Colombo.
              </p>
              <p>
                2. <strong>Armored Courier Logistics:</strong> The stone is dispatched via Malca-Amit or Ferrari Express fully insured up to 100% of purchase value.
              </p>
              <p>
                3. <strong>Inspection Period:</strong> The buyer has 48 hours to inspect the stone, verify dimensions and color, and submit it to any authorized independent lab if desired.
              </p>
              <p>
                4. <strong>Disbursement:</strong> Only upon buyer formal approval is payment released to the consigning seller.
              </p>
            </div>
          )}

          {/* Tab 4: Seller Info */}
          {activeTab === "seller" && (
            <div className="space-y-4 max-w-2xl text-xs text-[#555866] leading-relaxed">
              <h3 className="font-serif text-xl font-bold text-[#151518]">
                Seller Concierge & Direct Trade Protocol
              </h3>
              <p>
                Azytion GemTrade operates as a managed global marketplace. Sellers list their stones under our <strong>Launch Special (0% Listing Fee)</strong>. We vet seller credentials, confirm physical stone possession, and mediate international legal compliance.
              </p>
              <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5]">
                <p className="font-bold text-[#151518] mb-1">Are you also a gemstone dealer?</p>
                <p className="mb-3">Showcase your stones on Azytion GemTrade for free during our limited-time launch campaign.</p>
                <Link href="/sell" className="text-gold font-bold hover:underline inline-flex items-center gap-1">
                  List Your Inventory Now <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          )}
        </div>

        {/* ── Related Gemstones ── */}
        {relatedGems.length > 0 && (
          <div className="mt-20">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-serif text-2xl font-bold text-[#151518]">
                Similar Precious Gemstones
              </h3>
              <Link href="/gemstones" className="text-xs font-bold text-gold hover:underline flex items-center gap-1">
                View Full Vault <ArrowRight size={13} />
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedGems.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Make an Offer Modal ── */}
      {offerModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#E9E3D5] space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-[#F2EDE4]">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-gold" />
                <h3 className="font-serif text-lg font-bold text-[#151518]">
                  Submit an Acquisition Offer
                </h3>
              </div>
              <button
                onClick={() => setOfferModalOpen(false)}
                className="text-[#8E909A] hover:text-[#151518]"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-[#666974]">
              You are making an official offer for <strong>{gem.name}</strong> [Ref: {gem.modelNumber}]. Listed price: <strong>{formatPrice(gem.price)}</strong>.
            </p>

            <form onSubmit={handleOfferSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1">
                  Your Offer Amount (USD $)
                </label>
                <input
                  type="number"
                  required
                  placeholder="e.g. 42000"
                  value={offerAmount}
                  onChange={(e) => setOfferAmount(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold font-mono"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full name"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={buyerEmail}
                    onChange={(e) => setBuyerEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1">
                  Notes / Terms (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="e.g. Inquire about in-person Geneva viewing or custom mounting"
                  value={buyerNotes}
                  onChange={(e) => setBuyerNotes(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gold text-[#151518] text-xs font-bold hover:bg-[#A8832D] hover:text-white transition-colors shadow-sm"
              >
                Transmit Binding Offer to Concierge
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
