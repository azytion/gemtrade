"use client";

import { useState, useEffect } from "react";
import { Star, Quote, ShieldCheck } from "lucide-react";
import { GEMTRADE_TESTIMONIALS } from "@/lib/gemstones-data";
import { Testimonial } from "@/lib/types";

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(GEMTRADE_TESTIMONIALS);

  const loadTestimonials = async () => {
    try {
      const res = await fetch("/api/testimonials", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          setTestimonials(data);
        }
      }
    } catch (err) {
      console.error("Failed to load testimonials:", err);
    }
  };

  useEffect(() => {
    loadTestimonials();
    window.addEventListener("focus", loadTestimonials);
    return () => window.removeEventListener("focus", loadTestimonials);
  }, []);

  return (
    <section className="py-20 sm:py-24 bg-slate-50/50 border-b border-slate-200 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14 space-y-2.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[10px] font-bold uppercase tracking-widest text-slate-700 shadow-xs">
            <Quote size={11} className="text-gold" />
            <span>International Trade Endorsements</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Trusted by Connoisseurs, Miners & Fine Jewelers
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
            Hear from international auction consultants, primary source artisanal mining unions, and luxury jewelry ateliers.
          </p>
        </div>

        {/* 3-Column Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.slice(0, 6).map((t) => (
            <div
              key={t.id}
              className="group relative rounded-2xl bg-white p-7 border border-slate-200 hover:border-gold hover:shadow-md transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* 5-Star Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating || 5 }).map((_, j) => (
                    <Star key={j} size={14} className="text-gold fill-gold" />
                  ))}
                </div>

                {/* Quote Content */}
                <p className="text-xs text-slate-700 leading-relaxed italic mb-6 font-normal">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              {/* Author & Lab Verification */}
              <div className="pt-4 border-t border-slate-100 flex items-center gap-3.5">
                <img
                  src={t.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80";
                  }}
                />
                <div>
                  <h4 className="font-serif text-sm font-bold text-slate-900">
                    {t.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-medium leading-tight">
                    {t.role}
                  </p>
                  {t.company && (
                    <p className="text-[10px] text-gold font-semibold mt-0.5">
                      {t.company}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge Bar */}
        <div className="mt-12 flex items-center justify-center">
          <div className="inline-flex items-center gap-2.5 px-5 py-2 rounded-full bg-white border border-slate-200 text-xs text-slate-600 shadow-xs">
            <ShieldCheck size={16} className="text-emerald-700" />
            <span>Over <strong className="text-slate-900">$120M+</strong> in verified gemstone lots inspected and transacted internationally</span>
          </div>
        </div>
      </div>
    </section>
  );
}
