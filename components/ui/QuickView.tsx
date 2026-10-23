"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, Heart, ShieldCheck, ArrowRight, MessageCircle, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";
import { buildProductWhatsAppMessage } from "@/lib/utils";
import { useWishlist } from "@/context/WishlistContext";
import { useCurrency } from "@/context/CurrencyContext";
import { Product } from "@/lib/types";

interface QuickViewProps {
  product: Product | null;
  isOpen?: boolean;
  onClose: () => void;
}

export default function QuickView({ product, isOpen, onClose }: QuickViewProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [mounted, setMounted] = useState(false);
  const { add, remove, isInWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!mounted || !product) return null;

  const inWishlist = isInWishlist(product.id);
  const images = product.images?.length > 0 ? product.images : ["https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"];
  const whatsappMessage = encodeURIComponent(buildProductWhatsAppMessage(product));

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-fade-in">
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-white/90 border border-slate-200 text-slate-700 hover:bg-slate-900 hover:text-white flex items-center justify-center transition-colors shadow-xs"
        >
          <X size={16} />
        </button>

        {/* Left Column: Image Gallery */}
        <div className="md:w-1/2 p-6 bg-slate-50/60 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-200">
          <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-xs mb-4">
            <img
              src={images[activeImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-white/95 text-[10px] font-bold tracking-wider text-slate-900 border border-slate-200 shadow-xs flex items-center gap-1">
                <ShieldCheck size={11} className="text-emerald-700" />
                {product.badge}
              </span>
            )}
            {product.carat && (
              <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/85 text-white font-mono text-xs font-bold border border-white/10">
                {product.carat} ct
              </span>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-13 h-13 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    activeImage === i ? "border-gold shadow-xs" : "border-slate-200 opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Gem Details & Purchase Inquiry */}
        <div className="md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
          <div>
            {/* Origin & Ref Code */}
            <div className="flex items-center justify-between text-xs text-slate-500 mb-2 font-medium">
              <span className="flex items-center gap-1 text-gold font-semibold">
                <MapPin size={12} />
                {product.origin || "Certified Origin"}
              </span>
              <span className="font-mono text-[10px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200 text-slate-700">
                {product.modelNumber || "AZ-GEM"}
              </span>
            </div>

            <h3 className="font-serif text-2xl font-bold text-slate-900 leading-snug mb-2">
              {product.name}
            </h3>

            {/* Price */}
            <div className="mb-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Acquisition Value
              </span>
              <span className="font-serif text-2xl font-bold text-slate-950">
                {formatPrice(product.price)}
              </span>
              {product.pricePerCarat && (
                <span className="ml-2 text-xs font-mono text-slate-500">
                  (${Number(product.pricePerCarat).toLocaleString()}/ct)
                </span>
              )}
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mb-5 font-normal">
              {product.shortDescription || product.short_description || product.description}
            </p>

            {/* Gemological Specs Summary */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 mb-5 space-y-2 text-xs">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                Gemological Verification
              </div>
              {product.cutShape && (
                <div className="flex justify-between border-b border-slate-200/80 pb-1">
                  <span className="text-slate-500">Cut & Shape:</span>
                  <span className="font-semibold text-slate-900">{product.cutShape}</span>
                </div>
              )}
              {product.dimensions && (
                <div className="flex justify-between border-b border-slate-200/80 pb-1">
                  <span className="text-slate-500">Dimensions:</span>
                  <span className="font-semibold text-slate-900">{product.dimensions}</span>
                </div>
              )}
              {product.treatment && (
                <div className="flex justify-between border-b border-slate-200/80 pb-1">
                  <span className="text-slate-500">Treatment:</span>
                  <span className="font-semibold text-emerald-700">{product.treatment}</span>
                </div>
              )}
              {product.certLab && (
                <div className="flex justify-between">
                  <span className="text-slate-500">Laboratory:</span>
                  <span className="font-semibold text-slate-900">{product.certLab}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action CTAs */}
          <div className="space-y-2.5 pt-4 border-t border-slate-200">
            <div className="flex gap-2">
              <a
                href={`https://wa.me/94723344070?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-4 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <MessageCircle size={15} />
                <span>Inquire on WhatsApp (+94 72 3344 070)</span>
              </a>

              <button
                onClick={() =>
                  inWishlist
                    ? remove(product.id)
                    : add({
                        id: product.id,
                        name: product.name,
                        slug: product.slug,
                        image: images[0],
                        category: product.category,
                      })
                }
                className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors shrink-0 ${
                  inWishlist
                    ? "bg-rose-700 text-white border-rose-700"
                    : "bg-white text-slate-700 border-slate-200 hover:text-gold"
                }`}
                title={inWishlist ? "Saved to Vault" : "Save to Vault"}
              >
                <Heart size={16} className={inWishlist ? "fill-white" : ""} />
              </button>
            </div>

            <Link
              href={`/gemstones/${product.slug}`}
              onClick={onClose}
              className="w-full py-2.5 rounded-xl bg-slate-900 text-white hover:bg-gold hover:text-slate-950 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
            >
              <span>View Full Gemological Dossier</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
