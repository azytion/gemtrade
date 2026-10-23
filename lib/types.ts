export interface Product {
  id: string;
  parentId?: string | number | null;
  parent_id?: string | number | null;
  isVariant?: boolean;
  is_variant?: boolean;
  name: string;
  slug: string;
  category: string;
  subcategory?: string;
  modelNumber?: string;
  model_number?: string;
  description: string;
  shortDescription: string;
  short_description?: string;
  images: string[];
  specifications?: Record<string, string>;
  features?: string[];
  isFeatured: boolean;
  isNew?: boolean;
  badge?: string;
  variantAttributes?: Record<string, string>;
  variant_attributes?: Record<string, string>;
  variants?: Product[];
  parent?: Product | null;

  // ── Gemstone Marketplace Specific Attributes ──
  carat?: number | string;
  dimensions?: string; // e.g. "12.4 x 9.8 x 6.2 mm"
  gemType?: string; // Sapphire, Ruby, Emerald, Spinel, etc.
  cutShape?: string; // Cushion, Oval, Emerald Cut, Round, etc.
  colorGrade?: string; // Royal Blue, Vivid Green, Pigeon Blood, Padparadscha, etc.
  clarity?: string; // Eye-Clean, VVS, Loupe Clean, etc.
  origin?: string; // Ceylon (Sri Lanka), Burma (Myanmar), Colombia, Mozambique, etc.
  treatment?: string; // Unheated / 100% Natural, Heat Only, Minor Oil, Untreated
  certLab?: string; // GIA, GRS, IGI, Gübelin, SSEF, Lotus, NGJA
  certNumber?: string;
  certUrl?: string;
  videoUrl?: string; // 360-degree facet rotation video
  price?: number;
  currency?: string;
  pricePerCarat?: number;
  sellerId?: string;
  sellerName?: string;
  seller_name?: string;
  sellerPhone?: string;
  seller_phone?: string;
  sellerWhatsApp?: string;
  seller_whatsapp?: string;
  sellerCountry?: string;
  sellerVerified?: boolean;
  listingStatus?: "available" | "reserved" | "sold" | "pending_review";
  isExclusive?: boolean;

  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  mainCategory: string;
  main_category?: string;
  description: string;
  icon: string;
  image: string;
  productCount?: number;
  product_count?: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  content: string;
  rating: number;
  avatar?: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  productId?: string;
  productName?: string;
  status: "unread" | "read" | "replied";
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description?: string;
  image: string;
  category: string;
}

export interface Brand {
  id: string;
  name: string;
  logo: string;
  website?: string;
  sort_order?: number;
  sortOrder?: number;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  address: string;
  email: string;
  website: string;
  telephone: string;
  mobile: string;
  whatsapp: string;
  businessHours: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
  heroTitle: string;
  heroSubtitle: string;
  aboutText: string;
  metaDescription: string;
}

export interface SellerSubmission {
  id: string;
  sellerName: string;
  sellerEmail: string;
  sellerPhone: string;
  sellerCompany?: string;
  sellerCountry: string;
  gemType: string;
  stoneName: string;
  carat: string | number;
  dimensions?: string;
  cutShape: string;
  colorGrade: string;
  clarity?: string;
  origin: string;
  treatment: string;
  certLab: string;
  certNumber?: string;
  askingPriceUSD: number | string;
  isNegotiable?: boolean;
  images: string[];
  videoUrl?: string;
  notes?: string;
  status: "pending_review" | "approved" | "rejected" | "published";
  createdAt: string;
}

export interface ListingPlan {
  id: string;
  name: string;
  tagline: string;
  priceUSD: number;
  isFreeLaunch: boolean;
  durationDays: number;
  features: string[];
  isPopular?: boolean;
  badge?: string;
}
