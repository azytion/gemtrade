"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Diamond, ShieldCheck, Globe, Sparkles } from "lucide-react";

const stats = [
  { end: 45, prefix: "$", suffix: "M+", label: "Certified Inventory", sub: "Currently listed in private vaults", Icon: Diamond },
  { end: 38, prefix: "", suffix: "+", label: "Mining Origins", sub: "Ceylon, Mogok, Muzo, Mahenge & beyond", Icon: Globe },
  { end: 100, prefix: "", suffix: "%", label: "Lab Authenticated", sub: "Reports from GIA, Gübelin, GRS & SSEF", Icon: ShieldCheck },
  { end: 0, prefix: "$", suffix: " Free", label: "Seller Launch Fee", sub: "100% Free concierge onboarding", Icon: Sparkles },
];

function AnimatedCounter({ end, suffix, prefix = "" }: { end: number; suffix: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !started.current) {
        started.current = true;
        if (end === 0) {
          setCount(0);
          return;
        }
        let start = 0;
        const step = Math.max(1, end / 40);
        const timer = setInterval(() => {
          start += step;
          if (start >= end) {
            setCount(end);
            clearInterval(timer);
          } else {
            setCount(Math.floor(start));
          }
        }, 1600 / 40);
      }
    }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

export default function StatsSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-white border-b border-slate-200/90 overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-0 lg:divide-x lg:divide-slate-200/90">
          {stats.map((stat, i) => {
            const Icon = stat.Icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="flex flex-col items-center text-center px-4 sm:px-6 py-3 group cursor-default"
              >
                <div className="w-12 h-12 bg-[#FAF8F4] border border-[#E3D0B0] rounded-2xl flex items-center justify-center mb-4 text-gold group-hover:scale-110 group-hover:bg-gold group-hover:text-white transition-all duration-300 shadow-sm shadow-gold/15">
                  <Icon size={22} className="transition-colors duration-300" />
                </div>

                <div className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-1.5 leading-none tracking-tight group-hover:text-gold transition-colors duration-200">
                  <AnimatedCounter end={stat.end} suffix={stat.suffix} prefix={stat.prefix} />
                </div>

                <div className="text-gold font-bold text-xs tracking-wider uppercase mb-1 flex items-center gap-1">
                  <span>{stat.label}</span>
                </div>
                <div className="text-slate-500 text-xs font-normal max-w-[190px] leading-relaxed">
                  {stat.sub}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
