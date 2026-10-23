import { query } from "@/lib/mysql"

export const revalidate = 3600; // Regenerate sitemap every hour

export default async function sitemap() {
  const baseUrl = "https://azytiongemtrade.com"

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "daily", priority: 1.0 },
    { url: `${baseUrl}/gemstones`, lastModified: new Date(), changeFrequency: "daily", priority: 0.95 },
    { url: `${baseUrl}/sell`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.85 },
    { url: `${baseUrl}/how-it-works`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.75 },
    { url: `${baseUrl}/gallery`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/faq`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/compare`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/privacy-policy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ]

  try {
    const products = (await query("SELECT slug, updated_at FROM products ORDER BY updated_at DESC LIMIT 500")) as any[]
    const categories = (await query("SELECT slug, updated_at FROM categories LIMIT 100")) as any[]

    const gemstoneUrls = Array.isArray(products)
      ? products.map((product) => ({
          url: `${baseUrl}/gemstones/${product.slug}`,
          lastModified: new Date(product.updated_at || new Date()),
          changeFrequency: "weekly",
          priority: 0.85,
        }))
      : []

    const categoryUrls = Array.isArray(categories)
      ? categories.map((category) => ({
          url: `${baseUrl}/gemstones?category=${category.slug}`,
          lastModified: new Date(category.updated_at || new Date()),
          changeFrequency: "weekly",
          priority: 0.75,
        }))
      : []

    return [...staticPages, ...categoryUrls, ...gemstoneUrls]
  } catch (error) {
    console.error("Sitemap generation error:", error)
    return staticPages
  }
}