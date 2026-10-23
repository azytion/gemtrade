import { Suspense } from "react";
import GemstonesClient from "./GemstonesClient";
import type { Metadata } from "next";
import { getDbGemstones, getDbCategories } from "@/lib/db-gemstones";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata: Metadata = {
  title: "Certified Gemstone Marketplace | Loose Sapphires, Rubies, Emeralds",
  description: "Browse authenticated precious gemstones from Ceylon, Mogok, Muzo, and worldwide mines. Verified with GIA, Gübelin, GRS, and SSEF laboratory reports.",
};

export default async function GemstonesPage() {
  const [initialProducts, initialCategories] = await Promise.all([
    getDbGemstones(),
    getDbCategories()
  ]);

  return (
    <Suspense fallback={<div className="min-h-screen py-24 text-center text-xs text-[#8E909A]">Loading Gemstone Marketplace...</div>}>
      <GemstonesClient
        initialProducts={initialProducts}
        initialCategories={initialCategories}
      />
    </Suspense>
  );
}
