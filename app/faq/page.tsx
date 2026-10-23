"use client";

import { useState, useEffect } from "react";
import { ChevronDown, ChevronUp, HelpCircle, ShieldCheck, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { fetchSettingsCached } from "@/lib/settings-cache";

const faqs = [
  {
    question: "Are all gemstones on Azytion GemTrade 100% natural and certified?",
    answer: "Yes. Every single gemstone listed on Azytion GemTrade undergoes thorough gemological verification. Each stone is accompanied by recognized laboratory certificates (such as GIA, GRS, Gübelin, SSEF, or certified National Gem & Jewellery Authority reports) verifying carat weight, color grade, origin, and thermal treatment status.",
  },
  {
    question: "How do you guarantee Ceylon origin?",
    answer: "Our Ceylon sapphires and fine gems are sourced directly from verified mining syndicates and master cutters in Ratnapura, Elahera, and Pelmadulla. Origin determination is independently verified using spectroscopic analysis and microscopic inclusion profiling by world-class gemological laboratories.",
  },
  {
    question: "How does international shipping and insurance work?",
    answer: "We offer worldwide insured transit through specialized secure armored carriers including Brinks, Malca-Amit, and FedEx International Priority Secured. Shipments are 100% insured for their full declared appraisal value from dispatch until physical handover and signature verification.",
  },
  {
    question: "Can I inspect a gemstone in person before finalizing purchase?",
    answer: "Yes. We arrange private viewing appointments at our primary offices at the World Trade Center in Colombo, Sri Lanka, as well as partner private vault facilities in Dubai and Singapore for investment-grade stones upon pre-qualification.",
  },
  {
    question: "What payment methods and escrow options are supported?",
    answer: "We accept verified international wire transfers (SWIFT/IBAN), accredited bank drafts, and secure multi-sign escrow arrangements for high-value transactions to ensure complete buyer and seller protection.",
  },
  {
    question: "How can I sell my certified gemstones through Azytion GemTrade?",
    answer: "You can apply via our 'Sell Gemstones' portal. You will submit your lab certification report number, high-resolution photography/360-degree video, and gemological specifications. Our curation board evaluates submissions within 24 to 48 hours.",
  },
  {
    question: "What is your return policy?",
    answer: "We offer a 7-day inspection period upon receipt of the gemstone. If the gemstone does not match the accompanying certificate specifications or condition report, you may initiate a return for a full refund through our secured logistics network.",
  },
  {
    question: "Do you provide custom jewelry design & setting services?",
    answer: "Yes. In collaboration with our master goldsmiths and certified jewelers, we craft bespoke platinum, 18k white, and yellow gold mountings tailored precisely to your selected gemstone.",
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [whatsapp, setWhatsapp] = useState("94779900657");

  useEffect(() => {
    fetchSettingsCached().then((s: any) => { if (s?.whatsapp) setWhatsapp(s.whatsapp); }).catch(() => {});
  }, []);

  const waHref = `https://wa.me/${whatsapp}?text=${encodeURIComponent("Hello Azytion GemTrade,\n\nI have a question regarding certified gemstones on your marketplace.\n\nCould you please assist me? Thank you!")}`;

  return (
    <div className="min-h-screen bg-[#060F1A] text-slate-200">
      <div className="bg-gradient-to-b from-[#0B192C] to-[#060F1A] text-white py-16 md:py-20 relative overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#D4AF37]/5 blur-[120px] rounded-full" />
        </div>
        <div className="container-custom relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-full px-4 py-1.5 mb-4 text-xs font-bold tracking-widest text-[#D4AF37] uppercase">
            <HelpCircle size={13} />
            Concierge FAQ
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 tracking-wide text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-slate-400 font-light text-base leading-relaxed">
            Essential information on authentication, insured global shipping, lab certifications, and private gem trading.
          </p>
        </div>
      </div>

      <div className="container-custom py-14 max-w-3xl">
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-[#0B192C]/70 backdrop-blur-md rounded-2xl border transition-all duration-300 ${
                  isOpen ? "border-[#D4AF37]/60 shadow-lg" : "border-slate-800/80 hover:border-slate-700"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-white pr-4 leading-snug text-base md:text-lg">
                    {faq.question}
                  </span>
                  <div className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-300 ${isOpen ? "bg-[#D4AF37]/20 border-[#D4AF37]/40 text-[#D4AF37]" : "bg-slate-800 border-slate-700 text-slate-400"}`}>
                    {isOpen
                      ? <ChevronUp size={16} />
                      : <ChevronDown size={16} />
                    }
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 animate-fadeIn">
                    <div className="h-px bg-slate-800/80 mb-4" />
                    <p className="text-slate-300 leading-relaxed text-sm md:text-base font-light">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-14 bg-gradient-to-br from-[#0B192C] to-[#060F1A] rounded-2xl border border-slate-800 p-8 md:p-10 text-center shadow-xl">
          <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-4 text-[#D4AF37]">
            <ShieldCheck size={24} />
          </div>
          <h3 className="font-serif text-2xl font-bold text-white mb-2 tracking-wide">
            Require Bespoke Assistance?
          </h3>
          <p className="text-slate-400 mb-6 font-light text-sm md:text-base max-w-md mx-auto">
            Our certified gemologists and private trade specialists are available for one-on-one consultations.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c49f2e] text-[#060F1A] font-semibold px-6 py-3 rounded-xl transition-all shadow-md hover:shadow-lg"
            >
              <Mail size={16} />
              Contact Concierge
            </Link>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-medium px-6 py-3 rounded-xl transition-all shadow-md"
            >
              <MessageCircle size={16} />
              Direct WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
