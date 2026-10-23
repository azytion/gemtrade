"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles, ShieldCheck, Diamond, ArrowRight, CheckCircle2,
  Upload, HelpCircle, MessageCircle, Lock, Globe, FileText,
  Clock, DollarSign, Camera, Check,
} from "lucide-react";
import toast from "react-hot-toast";
import { TRUST_LABS, GLOBAL_ORIGINS } from "@/lib/gemstones-data";
import { useWhatsApp } from "@/context/WhatsAppContext";

export default function SellPage() {
  const { openWhatsApp } = useWhatsApp();
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    sellerName: "",
    sellerEmail: "",
    sellerPhone: "",
    sellerCompany: "",
    sellerCountry: "Sri Lanka",
    gemType: "Sapphire",
    stoneName: "",
    carat: "",
    dimensions: "",
    cutShape: "Cushion Brilliant",
    colorGrade: "Royal Blue",
    clarity: "Eye-Clean (VS)",
    origin: "Sri Lanka (Ceylon)",
    treatment: "Unheated / 100% Natural",
    certLab: "GIA",
    certNumber: "",
    askingPriceUSD: "",
    isNegotiable: true,
    imageUrls: ["", ""],
    videoUrl: "",
    notes: "",
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleImageUrlChange = (index: number, val: string) => {
    const updated = [...formData.imageUrls];
    updated[index] = val;
    setFormData((prev) => ({ ...prev, imageUrls: updated }));
  };

  const addImageField = () => {
    if (formData.imageUrls.length < 5) {
      setFormData((prev) => ({ ...prev, imageUrls: [...prev.imageUrls, ""] }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      toast.success("Listing submission received! Our gemological desk will review your lot.");
    }, 1200);
  };

  const buildWhatsAppSubmissionText = () => {
    return encodeURIComponent(
      `Hello Azytion GemTrade Concierge,\n\nI have submitted a gemstone listing for review:\n- Stone: ${formData.stoneName || "Precious Gemstone"}\n- Variety: ${formData.gemType}\n- Carat: ${formData.carat} ct\n- Origin: ${formData.origin}\n- Treatment: ${formData.treatment}\n- Lab Report: ${formData.certLab} #${formData.certNumber || "Pending"}\n- Asking Price: $${formData.askingPriceUSD} USD\n- Seller: ${formData.sellerName} (${formData.sellerCompany || "Dealer"}, ${formData.sellerCountry})\n\nPlease verify and publish to the marketplace.`
    );
  };

  return (
    <div className="bg-[#FAFAF7] min-h-screen py-10 sm:py-16 border-b border-[#E9E3D5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ── Breadcrumb ── */}
        <div className="flex items-center gap-2 text-xs text-[#7A7D87] mb-8 font-medium">
          <Link href="/" className="hover:text-gold transition-colors">Home</Link>
          <span>/</span>
          <span className="text-[#151518] font-bold">Seller Concierge Hub</span>
        </div>

        {/* ── Hero Banner: Launch Special ── */}
        <div className="relative rounded-3xl bg-gradient-to-br from-[#151518] via-[#1F2026] to-[#2E281C] text-white p-8 sm:p-14 overflow-hidden shadow-2xl border border-[#3E382A] mb-14">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-gold/20 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/20 text-[#E3D0B0] text-[10px] font-bold uppercase tracking-wider border border-gold/30">
              <Sparkles size={11} className="text-gold" />
              <span>Global Launch Special • 100% Free Listing</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Showcase Your Gemstones on Azytion GemTrade
            </h1>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-normal">
              Reach international collectors, luxury jewelry houses, and fine gem dealers worldwide. We operate as a managed marketplace: you provide the stone details, certificates, and photos — Azytion gemologists verify and publish your lot with zero listing fees.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
              <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                <CheckCircle2 size={16} className="text-gold" />
                <span>0% Commission Fee</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                <CheckCircle2 size={16} className="text-gold" />
                <span>Free Concierge Publishing</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-white/90">
                <CheckCircle2 size={16} className="text-gold" />
                <span>Insured Escrow Payouts</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── 4-Step Concierge Listing Workflow ── */}
        <div className="mb-16">
          <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A681F] bg-[#FAF8F4] px-3 py-1 rounded-full border border-[#E9E3D5]">
              How It Works for Sellers
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#151518]">
              From Mine to Global Showcase in 4 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5] shadow-xs relative">
              <span className="text-3xl font-serif font-bold text-gold/30 absolute top-4 right-4">01</span>
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-gold mb-4">
                <Upload size={18} />
              </div>
              <h3 className="font-serif text-base font-bold text-[#151518] mb-1">
                1. Share Lot Details
              </h3>
              <p className="text-xs text-[#666974] leading-relaxed">
                Complete the submission form below with carat weight, cut, origin, certificate copy, asking price, and photos.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5] shadow-xs relative">
              <span className="text-3xl font-serif font-bold text-gold/30 absolute top-4 right-4">02</span>
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-[#0A4D3C] mb-4">
                <ShieldCheck size={18} />
              </div>
              <h3 className="font-serif text-base font-bold text-[#151518] mb-1">
                2. Lab Verification
              </h3>
              <p className="text-xs text-[#666974] leading-relaxed">
                Our gemologists cross-reference the certificate against official lab databases (GIA, Gübelin, GRS, SSEF).
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5] shadow-xs relative">
              <span className="text-3xl font-serif font-bold text-gold/30 absolute top-4 right-4">03</span>
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-gold mb-4">
                <Globe size={18} />
              </div>
              <h3 className="font-serif text-base font-bold text-[#151518] mb-1">
                3. Global Publication
              </h3>
              <p className="text-xs text-[#666974] leading-relaxed">
                We publish your lot to verified collectors and high jewelry buyers, complete with verified badges and multi-currency pricing.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5] shadow-xs relative">
              <span className="text-3xl font-serif font-bold text-gold/30 absolute top-4 right-4">04</span>
              <div className="w-10 h-10 rounded-xl bg-[#FAF8F4] border border-[#E3D0B0] flex items-center justify-center text-[#0F2C59] mb-4">
                <DollarSign size={18} />
              </div>
              <h3 className="font-serif text-base font-bold text-[#151518] mb-1">
                4. Escrow Payout
              </h3>
              <p className="text-xs text-[#666974] leading-relaxed">
                When an offer is accepted, buyer funds are held in secure escrow. Once verified handover occurs, funds are wired immediately.
              </p>
            </div>
          </div>
        </div>

        {/* ── Direct WhatsApp Fast-Track Listing Banner ── */}
        <div className="max-w-4xl mx-auto mb-10 rounded-3xl bg-gradient-to-r from-emerald-950 via-[#0B251D] to-[#0A3D2F] border-2 border-emerald-500/30 p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold uppercase tracking-widest border border-emerald-500/30">
              <Sparkles size={11} className="text-emerald-400" />
              <span>Fastest Seller Onboarding</span>
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              List Directly via WhatsApp Concierge
            </h3>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-xl leading-relaxed">
              Skip typing into forms! Simply click below to connect with our gemologist desk on WhatsApp. Send us photos, certificate scans, and price, and we will format and list your lot in the marketplace for free.
            </p>
          </div>

          <button
            onClick={() => openWhatsApp({
              message: "Hello Azytion GemTrade Desk,\n\nI want to list my certified gemstones in the marketplace. Please guide me on sharing the gemological details, certificates, and photos for onboarding."
            })}
            className="px-6 py-3.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm transition-all duration-200 flex items-center gap-2 shadow-lg hover:scale-[1.02] shrink-0 cursor-pointer"
          >
            <MessageCircle size={17} />
            <span>Chat on WhatsApp to List</span>
          </button>
        </div>

        {/* ── Main Submission Form Area ── */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-[#E9E3D5] shadow-md mb-16">
          {submitted ? (
            <div className="text-center py-10 space-y-5 animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-[#E6F3EE] text-[#0A4D3C] flex items-center justify-center mx-auto shadow-sm">
                <Check size={32} />
              </div>
              <h3 className="font-serif text-3xl font-bold text-[#151518]">
                Gemstone Submission Received
              </h3>
              <p className="text-sm text-[#555866] max-w-lg mx-auto leading-relaxed">
                Thank you, <strong>{formData.sellerName}</strong>. Your listing for <strong>{formData.stoneName} ({formData.carat} ct)</strong> has been sent to our gemological desk. We will review your certificate and reach out on WhatsApp/Email within 12 hours.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => openWhatsApp({
                    message: `Hello Azytion GemTrade Concierge,\n\nI have submitted a gemstone listing for review:\n- Stone: ${formData.stoneName || "Precious Gemstone"}\n- Variety: ${formData.gemType}\n- Carat: ${formData.carat} ct\n- Origin: ${formData.origin}\n- Treatment: ${formData.treatment}\n- Lab Report: ${formData.certLab} #${formData.certNumber || "Pending"}\n- Asking Price: $${formData.askingPriceUSD} USD\n- Seller: ${formData.sellerName} (${formData.sellerCompany || "Dealer"}, ${formData.sellerCountry})\n\nPlease verify and publish to the marketplace.`
                  })}
                  className="px-6 py-3 rounded-xl bg-[#25D366] text-white text-xs font-bold hover:bg-[#1EBE5D] transition-colors flex items-center gap-2 shadow-sm cursor-pointer"
                >
                  <MessageCircle size={16} />
                  <span>Notify Concierge on WhatsApp</span>
                </button>

                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs font-bold text-[#151518] hover:bg-white transition-colors cursor-pointer"
                >
                  Submit Another Gemstone
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Form Title */}
              <div className="border-b border-[#F2EDE4] pb-5">
                <div className="inline-flex items-center gap-1.5 text-gold text-xs font-bold uppercase tracking-wider mb-1">
                  <Sparkles size={13} />
                  <span>Or Complete Detailed Listing Form</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#151518]">
                  Submit Your Gemstone for Verification & Publishing
                </h3>
                <p className="text-xs text-[#7A7D87] mt-1">
                  All fields marked with an asterisk (*) are required to verify the stone with international buyers.
                </p>
              </div>

              {/* Section 1: Seller Contact Profile */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A681F] flex items-center gap-2">
                  <span>1. Seller & Mine Representative Profile</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Farhan Mohamed / Alistair Vance"
                      value={formData.sellerName}
                      onChange={(e) => handleInputChange("sellerName", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="dealer@gems.com"
                      value={formData.sellerEmail}
                      onChange={(e) => handleInputChange("sellerEmail", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      WhatsApp / Mobile Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+94 72 3344 070"
                      value={formData.sellerPhone}
                      onChange={(e) => handleInputChange("sellerPhone", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Company / Mine / Guild Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Ratnapura Gems Ltd."
                      value={formData.sellerCompany}
                      onChange={(e) => handleInputChange("sellerCompany", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    />
                  </div>
                </div>
              </div>

              {/* Section 2: Gemstone Specifications */}
              <div className="space-y-4 pt-4 border-t border-[#F2EDE4]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A681F] flex items-center gap-2">
                  <span>2. Gemological Specifications</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Stone Name / Listing Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. 8.42 ct Unheated Royal Blue Ceylon Sapphire"
                      value={formData.stoneName}
                      onChange={(e) => handleInputChange("stoneName", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Gemstone Variety *
                    </label>
                    <select
                      value={formData.gemType}
                      onChange={(e) => handleInputChange("gemType", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    >
                      <option value="Sapphire">Sapphire (Corundum)</option>
                      <option value="Ruby">Ruby (Corundum)</option>
                      <option value="Emerald">Emerald (Beryl)</option>
                      <option value="Spinel">Spinel</option>
                      <option value="Alexandrite">Alexandrite (Chrysoberyl)</option>
                      <option value="Tourmaline">Paraíba / Fine Tourmaline</option>
                      <option value="Tanzanite">Tanzanite (Zoisite)</option>
                      <option value="Diamond">Diamond (White / Fancy Colored)</option>
                      <option value="Rough">Collector Rough / Mineral Specimen</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Carat Weight (ct) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      placeholder="e.g. 5.15"
                      value={formData.carat}
                      onChange={(e) => handleInputChange("carat", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Exact Measurements (mm)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 11.20 x 9.45 x 6.10 mm"
                      value={formData.dimensions}
                      onChange={(e) => handleInputChange("dimensions", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Cut & Shape *
                    </label>
                    <select
                      value={formData.cutShape}
                      onChange={(e) => handleInputChange("cutShape", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    >
                      <option value="Cushion Brilliant">Cushion Brilliant</option>
                      <option value="Oval Mixed Cut">Oval Mixed Cut</option>
                      <option value="Emerald Cut">Emerald Cut (Step Cut)</option>
                      <option value="Round Brilliant">Round Brilliant</option>
                      <option value="Pear Shape">Pear Shape</option>
                      <option value="Heart Shape">Heart Shape</option>
                      <option value="Cabochon">Cabochon</option>
                      <option value="Rough Natural">Natural Uncut Crystal</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Color Description *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Vivid Royal Blue / Pigeon's Blood"
                      value={formData.colorGrade}
                      onChange={(e) => handleInputChange("colorGrade", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Origin Country *
                    </label>
                    <select
                      value={formData.origin}
                      onChange={(e) => handleInputChange("origin", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    >
                      <option value="Sri Lanka (Ceylon)">Sri Lanka (Ceylon)</option>
                      <option value="Myanmar (Burma)">Myanmar (Burma - Mogok)</option>
                      <option value="Colombia">Colombia (Muzo / Chivor)</option>
                      <option value="Tanzania">Tanzania (Mahenge / Merelani)</option>
                      <option value="Mozambique">Mozambique (Montepuez)</option>
                      <option value="Madagascar">Madagascar (Ilakaka)</option>
                      <option value="Brazil">Brazil (Paraíba)</option>
                      <option value="Other">Other Provenance</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Enhancement / Treatment *
                    </label>
                    <select
                      value={formData.treatment}
                      onChange={(e) => handleInputChange("treatment", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    >
                      <option value="Unheated / 100% Natural">Unheated / 100% Natural</option>
                      <option value="Standard Heat Only">Standard Heat Only (TE)</option>
                      <option value="Minor Cedar Oil">Minor Traditional Cedar Oil (Emeralds)</option>
                      <option value="Untreated / Natural">Untreated / Natural</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Section 3: Lab Report & Pricing */}
              <div className="space-y-4 pt-4 border-t border-[#F2EDE4]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A681F] flex items-center gap-2">
                  <span>3. Lab Certification & Asking Price</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Certification Authority *
                    </label>
                    <select
                      value={formData.certLab}
                      onChange={(e) => handleInputChange("certLab", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                    >
                      {TRUST_LABS.map((lab) => (
                        <option key={lab.name} value={lab.name}>
                          {lab.name} ({lab.full})
                        </option>
                      ))}
                      <option value="Pending">Report Pending / In Lab</option>
                      <option value="Other Lab">Other Authorized Laboratory</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Certificate Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. GIA-6224810934"
                      value={formData.certNumber}
                      onChange={(e) => handleInputChange("certNumber", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                      Asking Price (USD $) *
                    </label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 28000"
                      value={formData.askingPriceUSD}
                      onChange={(e) => handleInputChange("askingPriceUSD", e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold font-mono"
                    />
                  </div>
                </div>
              </div>

              {/* Section 4: High-Res Photos & Video */}
              <div className="space-y-4 pt-4 border-t border-[#F2EDE4]">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#8A681F] flex items-center justify-between">
                  <span>4. High-Resolution Photos & 360 Video</span>
                  <span className="text-[10px] text-[#8E909A] font-normal">Provide direct image URLs or drive links</span>
                </h4>

                <div className="space-y-3">
                  {formData.imageUrls.map((url, i) => (
                    <div key={i} className="flex gap-2 items-center">
                      <span className="text-xs text-[#7A7D87] font-mono w-6">#{i + 1}</span>
                      <input
                        type="url"
                        placeholder="https://example.com/gem-photo-front.jpg"
                        value={url}
                        onChange={(e) => handleImageUrlChange(i, e.target.value)}
                        className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                      />
                    </div>
                  ))}

                  {formData.imageUrls.length < 5 && (
                    <button
                      type="button"
                      onClick={addImageField}
                      className="text-xs text-gold font-bold hover:underline inline-flex items-center gap-1 pt-1"
                    >
                      + Add Another Image Link
                    </button>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                    360° Video Link (Optional)
                  </label>
                  <input
                    type="url"
                    placeholder="https://youtube.com/watch?v=... or Google Drive link"
                    value={formData.videoUrl}
                    onChange={(e) => handleInputChange("videoUrl", e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-[#7A7D87] mb-1.5">
                    Notes & Historical Provenance (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Any historical provenance, rough excavation details, or special optical phenomenas..."
                    value={formData.notes}
                    onChange={(e) => handleInputChange("notes", e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF8F4] border border-[#E9E3D5] text-xs text-[#151518] outline-none focus:border-gold"
                  />
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-6 border-t border-[#E9E3D5] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-[#666974]">
                  <span className="font-bold text-[#0A4D3C]">Launch Special:</span> 100% Free Concierge Listing.
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-[#A8832D] via-gold to-[#D4B987] text-[#151518] text-xs font-bold hover:shadow-md transition-all flex items-center justify-center gap-2"
                >
                  <Sparkles size={15} />
                  <span>{submitting ? "Transmitting Specs..." : "Submit Gemstone for Free Listing"}</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* ── Seller FAQ ── */}
        <div className="max-w-4xl mx-auto space-y-6">
          <h3 className="font-serif text-2xl font-bold text-[#151518] text-center mb-6">
            Frequently Asked Questions by Gemstone Sellers
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5]">
              <h4 className="font-serif text-sm font-bold text-[#151518] mb-2">
                Why is listing completely free right now?
              </h4>
              <p className="text-xs text-[#666974] leading-relaxed">
                As part of our Global Marketplace Launch, we are building the world’s most comprehensive authenticated inventory. All dealer listing fees and initial sales commissions are 100% waived for our founding sellers.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5]">
              <h4 className="font-serif text-sm font-bold text-[#151518] mb-2">
                How does Azytion publish my stone?
              </h4>
              <p className="text-xs text-[#666974] leading-relaxed">
                You share stone measurements, high-resolution photos, and certificate numbers. Our gemologists verify the report against official laboratory registries, format the dossier, and publish the lot.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5]">
              <h4 className="font-serif text-sm font-bold text-[#151518] mb-2">
                How do I get paid when a stone sells?
              </h4>
              <p className="text-xs text-[#666974] leading-relaxed">
                Buyers deposit the agreed amount into our independent international escrow facility. Once the buyer receives and approves the stone during the 48-hour inspection period, the payout is wired directly to your bank account.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-[#E9E3D5]">
              <h4 className="font-serif text-sm font-bold text-[#151518] mb-2">
                What if I don&apos;t have a GIA or Gübelin report yet?
              </h4>
              <p className="text-xs text-[#666974] leading-relaxed">
                You may submit stones with recognized national or Asian lab reports (Lotus, NGJA, GIT, GRS). Our concierge can also facilitate testing at GIA Colombo, Bangkok, or Geneva upon request.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
