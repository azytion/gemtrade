"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Phone, Mail, Clock, CheckCircle, Sparkles,
  MessageCircle, ShieldCheck, Globe, Building2, Send,
  MapPin, Calendar, User, FileText, ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

const tradingHubs = [
  {
    tag: "Primary Desk",
    tagColor: "text-gold",
    tagBg: "bg-gold/10 border-gold/25",
    icon: Building2,
    iconBg: "bg-slate-900 text-gold",
    region: "Asia-Pacific Headquarters",
    name: "Colombo Trade Center",
    address: "Level 28, World Trade Center, Echelon Square, Colombo 01, Sri Lanka.",
    borderClass: "border-2 border-gold/35",
    contacts: [
      { type: "phone", icon: Phone, label: "+94 72 3344 070 / +94 75 533 1445", href: "tel:+94723344070" },
      { type: "email", icon: Mail, label: "azytionlk@gmail.com", href: "mailto:azytionlk@gmail.com" },
      { type: "whatsapp", icon: MessageCircle, label: "WhatsApp Available", href: "https://wa.me/94723344070" },
    ],
  },
  {
    tag: "European Hub",
    tagColor: "text-slate-600",
    tagBg: "bg-slate-100 border-slate-200",
    icon: ShieldCheck,
    iconBg: "bg-slate-50 border border-slate-200 text-slate-700",
    region: "European Custody & Inspection",
    name: "Geneva Freeport Vault",
    address: "Route du Grand-Lancy 6a, 1227 Les Acacias, Geneva, Switzerland.",
    borderClass: "border border-slate-200",
    contacts: [
      { type: "info", icon: Calendar, label: "Appointments: By verified booking only", href: null },
      { type: "info", icon: ShieldCheck, label: "Swiss Lab: Gübelin / SSEF", href: null },
      { type: "info", icon: Globe, label: "Bonded Logistics: Malca-Amit", href: null },
    ],
  },
  {
    tag: "Gulf Hub",
    tagColor: "text-amber-600",
    tagBg: "bg-amber-50 border-amber-200",
    icon: Globe,
    iconBg: "bg-amber-50 border border-amber-200 text-amber-600",
    region: "Middle East Gem Exchange",
    name: "Dubai DMCC Salon",
    address: "Almas Tower, Jumeirah Lakes Towers, Dubai, United Arab Emirates.",
    borderClass: "border border-slate-200",
    contacts: [
      { type: "info", icon: Clock, label: "Sun – Thu: 9 AM – 6 PM GST", href: null },
      { type: "info", icon: ShieldCheck, label: "Escrow: Ferrari Express Bonded", href: null },
      { type: "info", icon: User, label: "Gulf Desk: Verified Client Access", href: null },
    ],
  },
];

const inquiryTypes = [
  { value: "acquisition", label: "Private Lot Acquisition" },
  { value: "consignment", label: "Gemstone Seller Consignment (Free Launch)" },
  { value: "viewing", label: "Private Freeport Viewing Booking" },
  { value: "escrow", label: "Escrow & Verification Advisory" },
  { value: "general", label: "General Trade Inquiry" },
];

const viewingLocations = [
  { value: "Colombo World Trade Center", label: "Colombo WTC — Asia-Pacific HQ" },
  { value: "Geneva Freeport Vault", label: "Geneva Freeport Vault — Switzerland" },
  { value: "Dubai DMCC Salon", label: "Dubai DMCC Salon — UAE" },
  { value: "Virtual High-Def Video Conference", label: "Virtual 4K Microscopic Inspection (Zoom)" },
];

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    inquiryType: "acquisition",
    preferredLocation: "Colombo World Trade Center",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      toast.success("Inquiry received. A gemological trade advisor will contact you within 4 hours.");
    }, 1200);
  };

  const inputBase =
    "w-full px-4 py-3 rounded-xl bg-slate-50 border text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 resize-none";
  const inputNormal = "border-slate-200 hover:border-slate-300";
  const inputFocus = "border-gold ring-2 ring-gold/15 bg-white";

  return (
    <div className="bg-white min-h-screen">
      {/* ── Hero Banner ── */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 pt-20 pb-16 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `linear-gradient(rgba(212,175,55,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.8) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-8 right-8 w-64 h-64 rounded-full bg-gold/5 blur-3xl" />
        <div className="absolute bottom-0 left-16 w-48 h-48 rounded-full bg-blue-500/5 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-white/30 mb-8 font-medium">
            <Link href="/" className="hover:text-gold/70 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <span className="text-white/60">VIP Broker Desk & Viewings</span>
          </div>

          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-[10px] font-bold uppercase tracking-widest text-gold mb-5"
            >
              <Sparkles size={10} />
              <span>International Concierge Desk</span>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4 leading-tight"
            >
              Connect with Our<br />
              <span className="text-gold">Trade Advisors</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm text-white/50 leading-relaxed"
            >
              Whether booking an in-person gemological inspection in Geneva, consigning fine stones under our Free Launch Program,
              or requesting escrow guidance — we are at your service.
            </motion.p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* ── 3 Trading Hubs ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {tradingHubs.map((hub, i) => (
            <motion.div
              key={hub.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className={`relative p-6 rounded-2xl bg-white shadow-sm space-y-4 ${hub.borderClass}`}
            >
              {/* Tag */}
              <span className={`absolute top-4 right-4 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest border ${hub.tagBg} ${hub.tagColor}`}>
                {hub.tag}
              </span>

              {/* Icon */}
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${hub.iconBg}`}>
                <hub.icon size={19} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">{hub.region}</p>
                <h3 className="font-serif text-lg font-bold text-slate-900">{hub.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed mt-1 flex items-start gap-1.5">
                  <MapPin size={11} className="text-slate-400 mt-0.5 shrink-0" />
                  {hub.address}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-2">
                {hub.contacts.map((contact, ci) => (
                  <div key={ci} className="flex items-center gap-2 text-xs">
                    <contact.icon
                      size={13}
                      className={
                        contact.type === "whatsapp" ? "text-emerald-500 shrink-0" :
                        contact.type === "email" ? "text-gold shrink-0" :
                        "text-gold shrink-0"
                      }
                    />
                    {contact.href ? (
                      <a href={contact.href} className="font-medium text-slate-700 hover:text-gold transition-colors">
                        {contact.label}
                      </a>
                    ) : (
                      <span className="text-slate-600">{contact.label}</span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Form + WhatsApp Panel ── */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          {/* WhatsApp Concierge Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-2 space-y-4"
          >
            {/* WhatsApp CTA Card */}
            <div className="relative p-7 rounded-2xl bg-gradient-to-br from-emerald-600 to-emerald-700 text-white overflow-hidden shadow-lg shadow-emerald-900/20">
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-white/5 -translate-y-8 translate-x-8" />
              <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-white/5 translate-y-8 -translate-x-8" />

              <div className="relative">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[10px] font-bold uppercase tracking-wider mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  Instant Response
                </div>
                <h3 className="font-serif text-xl font-bold mb-2">
                  Speak With an Azytion Broker Directly
                </h3>
                <p className="text-sm text-white/80 leading-relaxed mb-5">
                  For urgent lot inquiries, high-value bidding agreements, or listing assistance during our Free Launch, our desk responds instantly.
                </p>

                <a
                  href="https://wa.me/94723344070?text=Hello%20Azytion%20GemTrade,%20I%20would%20like%20to%20speak%20with%20a%20gem%20broker%20concierge."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-xl bg-white text-emerald-700 text-sm font-bold flex items-center justify-center gap-2 shadow-sm hover:bg-white/95 transition-all"
                >
                  <MessageCircle size={17} />
                  <span>Open VIP Chat (+94 72 3344 070)</span>
                </a>

                <a
                  href="https://wa.me/94755331445?text=Hello%20Azytion%20GemTrade,%20I%20would%20like%20to%20speak%20with%20a%20gem%20broker."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2.5 w-full py-3 px-6 rounded-xl bg-white/15 border border-white/25 text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-white/25 transition-all"
                >
                  <MessageCircle size={15} />
                  <span>Alternate: +94 75 533 1445</span>
                </a>
              </div>
            </div>

            {/* Contact Quick Info */}
            <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">Direct Contact</h4>
              <div className="space-y-3 text-sm text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Clock size={14} className="text-gold" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900 text-xs">Global Desk Hours</p>
                    <p className="text-slate-500 text-xs">Mon – Sat (24 Hours)</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Phone size={14} className="text-gold" />
                  </div>
                  <div>
                    <a href="tel:+94723344070" className="font-semibold text-slate-900 text-xs hover:text-gold transition-colors block">+94 72 3344 070</a>
                    <a href="tel:+94755331445" className="text-slate-500 text-xs hover:text-gold transition-colors block">+94 75 533 1445</a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Mail size={14} className="text-gold" />
                  </div>
                  <div>
                    <a href="mailto:azytionlk@gmail.com" className="font-semibold text-slate-900 text-xs hover:text-gold transition-colors block">azytionlk@gmail.com</a>
                    <p className="text-slate-500 text-xs">Official Trade Email</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:col-span-3 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden"
          >
            {/* Form Header */}
            <div className="px-8 pt-8 pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center">
                  <Calendar size={18} className="text-gold" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold text-slate-900">Schedule a Viewing or Consultation</h3>
                  <p className="text-xs text-slate-500 mt-0.5">All inquiries are treated with strict confidentiality.</p>
                </div>
              </div>
            </div>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                className="px-8 py-14 text-center space-y-4"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border-2 border-emerald-100 shadow-sm">
                  <CheckCircle size={30} />
                </div>
                <h3 className="font-serif text-2xl font-bold text-slate-900 mt-2">Inquiry Dispatched</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
                  Thank you, <strong className="text-slate-900">{formData.name}</strong>. A licensed gemologist will review your request and contact you within 4 hours at{" "}
                  <strong className="text-slate-900">{formData.email}</strong>.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-gold hover:text-slate-950 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="px-8 py-7 space-y-5">
                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
                      <User size={10} /> Your Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="e.g. Alistair Van Der Bilt"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputBase} ${focusedField === "name" ? inputFocus : inputNormal}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
                      <Mail size={10} /> Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="connoisseur@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputBase} ${focusedField === "email" ? inputFocus : inputNormal}`}
                    />
                  </div>
                </div>

                {/* Phone + Inquiry Type */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
                      <Phone size={10} /> WhatsApp / Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="+94 72 3344 070"
                      value={formData.phone}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("phone")}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputBase} ${focusedField === "phone" ? inputFocus : inputNormal}`}
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
                      <FileText size={10} /> Inquiry Nature
                    </label>
                    <select
                      name="inquiryType"
                      value={formData.inquiryType}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("inquiryType")}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputBase} ${focusedField === "inquiryType" ? inputFocus : inputNormal} cursor-pointer`}
                    >
                      {inquiryTypes.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
                    <MapPin size={10} /> Preferred Viewing Location
                  </label>
                  <select
                    name="preferredLocation"
                    value={formData.preferredLocation}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("location")}
                    onBlur={() => setFocusedField(null)}
                    className={`${inputBase} ${focusedField === "location" ? inputFocus : inputNormal} cursor-pointer`}
                  >
                    {viewingLocations.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1">
                    <MessageCircle size={10} /> Message or Lot Specifications
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    placeholder="Provide details about the gemstone lot you wish to buy or sell, certificate numbers, or target budget..."
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField("message")}
                    onBlur={() => setFocusedField(null)}
                    className={`${inputBase} ${focusedField === "message" ? inputFocus : inputNormal}`}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-gold hover:text-slate-950 text-white font-bold text-sm uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-2.5 shadow-sm disabled:opacity-60 disabled:cursor-not-allowed group"
                >
                  <Send size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  <span>{isSubmitting ? "Dispatching to Concierge..." : "Submit Confidential Inquiry"}</span>
                </button>

                <p className="text-center text-[10px] text-slate-400">
                  🔒 All details are strictly confidential and protected under our privacy policy.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
