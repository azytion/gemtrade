import { notFound } from "next/navigation";
import { FEATURED_GEMSTONES } from "@/lib/gemstones-data";
import GemstoneDetailClient from "./GemstoneDetailClient";
import type { Metadata } from "next";
import { query } from "@/lib/mysql";
import { safeParseJson } from "@/lib/utils";
import { normalizeImageUrl } from "@/lib/image-utils";
import { Product } from "@/lib/types";

interface Props {
  params: {
    slug: string;
  };
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

function formatDbProduct(p: any): Product | null {
  if (!p) return null;
  const rawImages = safeParseJson<any>(p.images, []);
  let imagesArray: string[] = [];
  if (Array.isArray(rawImages)) {
    imagesArray = rawImages.filter(Boolean).map(normalizeImageUrl);
  } else if (typeof rawImages === 'string' && rawImages.trim()) {
    imagesArray = [normalizeImageUrl(rawImages.trim())];
  }
  if (imagesArray.length === 0) {
    imagesArray = ['/placeholder-product.jpg'];
  }

  return {
    ...p,
    id: String(p.id),
    name: p.name,
    slug: p.slug,
    category: p.category,
    modelNumber: p.model_number || '',
    model_number: p.model_number || '',
    images: imagesArray,
    specifications: safeParseJson<Record<string, any>>(p.specifications, {}),
    features: safeParseJson<string[]>(p.features, []),
    isFeatured: !!p.is_featured,
    isNew: !!p.is_new,
    shortDescription: p.short_description || '',
    short_description: p.short_description || '',
    description: p.description || '',
    price: p.price !== null && p.price !== undefined ? parseFloat(p.price) : 0,
    carat: p.carat !== null && p.carat !== undefined ? (typeof p.carat === 'number' ? p.carat : parseFloat(p.carat)) : undefined,
    origin: p.origin || '',
    cutShape: p.cut_shape || '',
    cut_shape: p.cut_shape || '',
    colorGrade: p.color_grade || '',
    color_grade: p.color_grade || '',
    treatment: p.treatment || '',
    certLab: p.cert_lab || '',
    cert_lab: p.cert_lab || '',
    dimensions: p.dimensions || '',
    sellerName: p.seller_name || '',
    seller_name: p.seller_name || '',
    sellerPhone: p.seller_phone || '',
    seller_phone: p.seller_phone || '',
    sellerWhatsApp: p.seller_whatsapp || '',
    seller_whatsapp: p.seller_whatsapp || '',
    createdAt: p.created_at,
    updatedAt: p.updated_at,
  };
}

async function getGemstone(slug: string): Promise<Product | null> {
  try {
    const rows = await query("SELECT * FROM products WHERE slug = ? LIMIT 1", [slug]) as any[];
    if (rows && rows.length > 0) {
      return formatDbProduct(rows[0]);
    }
  } catch (err) {
    console.error("Database query failed for slug:", slug, err);
  }
  // Fallback to in-memory dataset
  const staticGem = FEATURED_GEMSTONES.find((g) => g.slug === slug);
  return staticGem || null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const gem = await getGemstone(params.slug);
  if (!gem) return { title: "Gemstone Not Found | Azytion GemTrade" };

  return {
    title: `${gem.name} | Certified ${gem.category} | Azytion GemTrade`,
    description: gem.shortDescription || gem.description,
    openGraph: {
      title: `${gem.name} | Azytion GemTrade`,
      description: gem.shortDescription,
      images: [{ url: gem.images[0] }],
    },
  };
}

import { getDbGemstones } from "@/lib/db-gemstones";

export default async function GemstoneDetailPage({ params }: Props) {
  const [gem, allGems] = await Promise.all([
    getGemstone(params.slug),
    getDbGemstones()
  ]);

  if (!gem) {
    const fallback = FEATURED_GEMSTONES[0];
    return <GemstoneDetailClient gem={{ ...fallback, name: params.slug.replace(/-/g, " ") }} relatedGems={allGems.slice(0, 4)} />;
  }

  const relatedGems = allGems.filter(
    (item) => item.id !== gem.id && (item.category === gem.category || item.origin === gem.origin)
  ).slice(0, 4);

  return (
    <GemstoneDetailClient
      gem={gem}
      relatedGems={relatedGems.length > 0 ? relatedGems : allGems.filter((item) => item.id !== gem.id).slice(0, 4)}
    />
  );
}
