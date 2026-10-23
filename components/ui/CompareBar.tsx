"use client";

import { useCompare } from "@/context/CompareContext";
import Link from "next/link";
import { X, GitCompare, Diamond } from "lucide-react";
import { cn } from "@/lib/utils";

export default function CompareBar() {
  const { items, remove, clear } = useCompare();

  if (items.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-8 z-40 max-w-xl bg-white/95 backdrop-blur-md rounded-2xl border border-[#E9E3D5] shadow-2xl p-3 animate-slide-up">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <GitCompare size={16} className="text-gold" />
          <span className="text-xs font-bold text-[#151518]">Compare Gems</span>
          <span className="text-xs text-[#7A7D87]">({items.length}/3)</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={clear}
            className="text-[11px] text-[#8E909A] hover:text-[#8B1824] font-medium transition-colors"
          >
            Clear
          </button>
          <Link
            href="/compare"
            className={cn(
              "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5",
              items.length >= 2
                ? "bg-gold text-[#151518] hover:bg-[#A8832D] hover:text-white shadow-xs"
                : "bg-[#FAF8F4] text-[#8E909A] border border-[#E9E3D5] cursor-not-allowed pointer-events-none"
            )}
          >
            <span>Compare Now</span>
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-2 mt-2.5 overflow-x-auto pb-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-2 bg-[#FAF8F4] rounded-xl px-2.5 py-1.5 border border-[#E9E3D5] shrink-0"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-7 h-7 rounded-lg object-cover"
            />
            <span className="text-xs text-[#151518] max-w-[120px] truncate font-medium">
              {item.name}
            </span>
            <button
              onClick={() => remove(item.id)}
              className="text-[#8E909A] hover:text-[#8B1824] transition-colors ml-1"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
