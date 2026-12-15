import fs from 'fs';
import path from 'path';

async function sync() {
  const catsRes = await fetch('http://localhost:3000/api/categories');
  const cats = await catsRes.json();

  const prodsRes = await fetch('http://localhost:3000/api/products');
  const prods = await prodsRes.json();

  const filePath = path.resolve('./lib/gemstones-data.ts');
  const content = fs.readFileSync(filePath, 'utf8');

  // Format categories as TypeScript array
  const formattedCats = cats.map(c => ({
    id: String(c.id),
    name: c.name,
    slug: c.slug,
    mainCategory: c.main_category || c.mainCategory || "gemstones",
    description: c.description || "",
    icon: c.icon || "💎",
    image: c.image || "",
    productCount: Number(c.product_count ?? c.productCount ?? 0),
  }));

  const catsString = `export const GEMSTONE_CATEGORIES: Category[] = ` + JSON.stringify(formattedCats, null, 2) + `;\n\n`;

  const prodsString = `export const FEATURED_GEMSTONES: Product[] = ` + JSON.stringify(prods, null, 2) + `;\n\n`;

  // Find where LISTING_PLANS starts
  const listingPlansIndex = content.indexOf('export const LISTING_PLANS');
  if (listingPlansIndex === -1) {
    throw new Error('Could not find LISTING_PLANS in gemstones-data.ts');
  }

  const header = `import { Product, Category, Testimonial, ListingPlan } from "./types";\n\n`;
  const rest = content.slice(listingPlansIndex);

  const newFileContent = header + catsString + prodsString + rest;
  fs.writeFileSync(filePath, newFileContent, 'utf8');
  console.log('Successfully synchronized gemstones-data.ts with database!');
}

sync().catch(err => {
  console.error(err);
  process.exit(1);
});
