import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length) + "...";
}

export function getWhatsAppLink(phone: string, message?: string): string {
  const encodedMessage = message ? encodeURIComponent(message) : "";
  return `https://wa.me/${phone.replace(/[^0-9]/g, "")}${encodedMessage ? `?text=${encodedMessage}` : ""}`;
}

export function getCallLink(phone: string): string {
  return `tel:${phone.replace(/\s/g, "")}`;
}

export function getEmailLink(email: string, subject?: string): string {
  return `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}

/**
 * Safely parses JSON values from database columns (handles strings, Buffers, already-parsed objects, null/undefined, and malformed strings)
 */
export function safeParseJson<T>(value: any, fallback: T): T {
  if (value === null || value === undefined) return fallback;
  if (typeof Buffer !== 'undefined' && Buffer.isBuffer(value)) {
    try {
      const str = value.toString('utf8').trim();
      return str ? JSON.parse(str) : fallback;
    } catch {
      return fallback;
    }
  }
  if (typeof value === 'object') {
    return value as T;
  }
  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (!trimmed) return fallback;
    try {
      return JSON.parse(trimmed);
    } catch {
      return fallback;
    }
  }
  return fallback;
}

export function formatCategoryName(category: string): string {
  if (!category) return "";
  return category
    .split(/[-_ ]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

/**
 * Automated WhatsApp message for gemstone inquiries with full product specs and app link
 */
export function buildProductWhatsAppMessage(product: {
  name: string;
  modelNumber?: string;
  model_number?: string;
  slug?: string;
  category?: string;
  carat?: number | string;
  price?: number | string;
  origin?: string;
  certLab?: string;
  cert_lab?: string;
  sellerName?: string;
  seller_name?: string;
}, baseUrl?: string): string {
  const code = product.modelNumber || product.model_number || product.slug || "";
  const origin = product.origin ? ` | Origin: ${product.origin}` : "";
  const lab = (product.certLab || product.cert_lab) ? ` | Lab: ${product.certLab || product.cert_lab}` : "";
  const caratText = product.carat ? ` (${product.carat} ct)` : "";
  const priceText = product.price ? ` | Listed Value: $${Number(product.price).toLocaleString()}` : "";
  const host = typeof window !== "undefined" ? window.location.origin : (baseUrl || "https://azytiongemtrade.com");
  const link = product.slug ? `${host}/gemstones/${product.slug}` : host;
  const seller = product.sellerName || product.seller_name;
  const sellerGreeting = seller ? `Hello ${seller} (via Azytion GemTrade Concierge)` : `Hello Azytion GemTrade Trade Desk`;

  return `${sellerGreeting},

I am interested in acquiring this listed gemstone on Azytion GemTrade:
• Gemstone: ${product.name}${caratText}
• Lot Ref: ${code}${origin}${lab}${priceText}
• Product Link: ${link}

Please provide physical inspection window details, current availability, and escrow acquisition procedure.

Azytion GemTrade — Global Gemstone Marketplace`;
}

/**
 * Automated WhatsApp message for sellers wishing to list their gemstones
 */
export function buildSellerListingWhatsAppMessage(): string {
  return `Hello Azytion GemTrade Consignment Desk,

I would like to list my certified gemstone in the Azytion GemTrade marketplace.

• Consignor / Seller Name: 
• Gemstone Variety (e.g. Royal Blue Sapphire, Mogok Ruby, Muzo Emerald): 
• Carat Weight: 
• Origin (e.g. Sri Lanka, Burma, Colombia, Tanzania): 
• Cut & Shape: 
• Treatment Status (e.g. Unheated / 100% Natural, Heated, Minor Oil): 
• Certification Authority (GIA, Gübelin, GRS, SSEF, Lotus, other): 
• Report / Certificate Number: 
• Asking Price (USD): 

I am attaching certificate scans, high-resolution facet images, and 360° video below for your appraisal and publication.

Azytion GemTrade — Global Gemstone Marketplace`;
}

/**
 * Automated general inquiry WhatsApp message
 */
export function buildGeneralInquiryWhatsAppMessage(topic?: string): string {
  const topicText = topic ? ` regarding ${topic}` : "";
  return `Hello Azytion GemTrade Trade Desk,

I would like to consult with your senior gemological advisors${topicText}.

Please connect me with a trade desk specialist.

Azytion GemTrade — Global Gemstone Marketplace`;
}

export function formatCurrency(amount: number | string | undefined | null, currency = "USD"): string {
  if (amount === undefined || amount === null || amount === "") return "Price on Request";
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  if (isNaN(num)) return "Price on Request";
  if (currency === "USD") {
    return `$${num.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  }
  if (currency === "LKR") {
    return `LKR ${(num * 300).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  }
  if (currency === "EUR") {
    return `€${(num * 0.92).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  }
  if (currency === "GBP") {
    return `£${(num * 0.79).toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
  }
  return `$${num.toLocaleString()}`;
}
