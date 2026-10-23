import { query } from "@/lib/mysql";
import { safeParseJson } from "@/lib/utils";
import { normalizeImageUrl } from "@/lib/image-utils";
import { Product, Category } from "@/lib/types";
import { FEATURED_GEMSTONES, GEMSTONE_CATEGORIES } from "@/lib/gemstones-data";

export function formatDbProduct(p: any): Product {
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

export function formatDbCategory(c: any): Category {
  return {
    id: String(c.id),
    name: c.name,
    slug: c.slug,
    mainCategory: c.main_category || c.mainCategory || "gemstones",
    main_category: c.main_category || c.mainCategory || "gemstones",
    description: c.description || "",
    icon: c.icon || "💎",
    image: c.image || "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    productCount: c.product_count !== undefined ? Number(c.product_count) : (c.productCount !== undefined ? Number(c.productCount) : 0),
    product_count: c.product_count !== undefined ? Number(c.product_count) : (c.productCount !== undefined ? Number(c.productCount) : 0),
  };
}

export async function getDbGemstones(): Promise<Product[]> {
  try {
    const rows = await query("SELECT * FROM products ORDER BY created_at DESC") as any[];
    if (rows && rows.length > 0) {
      return rows.map(formatDbProduct);
    }
  } catch (err) {
    console.error("Error querying products from database:", err);
  }
  return FEATURED_GEMSTONES;
}

export async function getDbCategories(): Promise<Category[]> {
  try {
    const rows = await query("SELECT * FROM categories ORDER BY product_count DESC, id ASC") as any[];
    if (rows && rows.length > 0) {
      return rows.map(formatDbCategory);
    }
  } catch (err) {
    console.error("Error querying categories from database:", err);
  }
  return GEMSTONE_CATEGORIES;
}
