"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { X, MessageCircle, ShieldCheck, Sparkles, Building2, ExternalLink, Diamond } from "lucide-react";

export interface StoneInfo {
  name: string;
  carat?: string | number;
  price?: number;
  modelNumber?: string;
  image?: string;
}

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  stone?: StoneInfo;
}

export default function WhatsAppModal({ isOpen, onClose, message, stone }: WhatsAppModalProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!mounted || !isOpen) return null;

  const encodedMsg = encodeURIComponent(message);

  const handleSelectNumber = (phoneClean: string) => {
    window.open(`https://wa.me/${phoneClean}?text=${encodedMsg}`, "_blank", "noopener,noreferrer");
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Ribbon */}
        <div className="bg-gradient-to-r from-emerald-600 via-emerald-700 to-teal-800 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
            aria-label="Close dialog"
          >
            <X size={16} />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center shrink-0">
              <MessageCircle size={22} className="text-white" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-widest text-emerald-100 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-300 animate-pulse" />
                <span>VIP Broker Desk</span>
              </div>
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-tight">
                Connect on WhatsApp
              </h3>
            </div>
          </div>
          <p className="text-xs text-emerald-100/90 mt-2 leading-relaxed">
            Select your preferred Azytion trade desk to initiate instant direct communication with a licensed gemologist.
          </p>
        </div>

        {/* Optional Stone Info Banner */}
        {stone && (
          <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex items-center gap-3">
            {stone.image && (
              <img
                src={stone.image}
                alt=""
                className="w-10 h-10 rounded-xl object-cover border border-slate-200 shrink-0"
              />
            )}
            <div className="min-w-0 flex-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-gold flex items-center gap-1">
                <Diamond size={10} />
                <span>Selected Lot Inquiry</span>
              </div>
              <p className="text-xs font-bold text-slate-900 truncate">
                {stone.name} {stone.carat && `• ${stone.carat} ct`}
              </p>
            </div>
          </div>
        )}

        {/* The Two Number Options */}
        <div className="p-6 space-y-3.5">
          {/* Desk 1 */}
          <button
            onClick={() => handleSelectNumber("94723344070")}
            className="w-full text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/30 transition-all duration-200 group relative flex flex-col justify-between shadow-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                    Line 1 • Primary Desk
                  </span>
                  <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Online 24/7
                  </span>
                </div>
                <h4 className="font-serif text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  +94 72 3344 070
                </h4>
                <p className="text-xs text-slate-600 leading-snug">
                  Direct acquisitions, lot inspection requests, GIA/Gübelin reports & escrow transactions.
                </p>
              </div>

              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform shadow-xs">
                <ExternalLink size={16} />
              </div>
            </div>
          </button>

          {/* Desk 2 */}
          <button
            onClick={() => handleSelectNumber("94755331445")}
            className="w-full text-left p-4 rounded-2xl border-2 border-slate-200 hover:border-emerald-600 hover:bg-emerald-50/30 transition-all duration-200 group relative flex flex-col justify-between shadow-xs"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                    Line 2 • Consignments & Viewing
                  </span>
                  <span className="text-[10px] text-slate-500 font-semibold">
                    Global Hours
                  </span>
                </div>
                <h4 className="font-serif text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                  +94 75 533 1445
                </h4>
                <p className="text-xs text-slate-600 leading-snug">
                  Dealer/miner onboarding, free launch listings, and Colombo / Geneva / Dubai viewing appointments.
                </p>
              </div>

              <div className="w-9 h-9 rounded-xl bg-slate-900 text-white flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:scale-105 transition-all shadow-xs">
                <ExternalLink size={16} />
              </div>
            </div>
          </button>
        </div>

        {/* Footer Guarantee */}
        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-emerald-700" />
            <span>End-to-End Encrypted Trade Inquiries</span>
          </div>
          <span className="text-slate-400">Azytion GemTrade</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
