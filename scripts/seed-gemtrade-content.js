const mysql = require('mysql2/promise');

async function seed() {
  const conn = await mysql.createConnection({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: process.env.MYSQL_DATABASE || 'gemtrade'
  });

  console.log('Connected to MySQL...');

  // 1. Seed GemTrade Categories if needed
  await conn.query('DELETE FROM categories WHERE main_category != "gemstones"');

  const gemCategories = [
    {
      name: "Precious Ceylon Sapphires",
      slug: "sapphires",
      main_category: "precious-gems",
      description: "Royal blue, cornflower, and fancy sapphires unheated from the historic Ratnapura and Elahera gem gravels.",
      icon: "💎",
      image: "https://images.unsplash.com/photo-1599707367072-cd6ada2bc375?w=800&q=80",
      product_count: 14
    },
    {
      name: "Burmese & Mozambican Rubies",
      slug: "rubies",
      main_category: "precious-gems",
      description: "Pigeon blood and vivid crimson untreated corundum with vivid fluorescence and lab verification.",
      icon: "🔴",
      image: "https://images.unsplash.com/photo-1551122089-4e3e72477432?w=800&q=80",
      product_count: 9
    },
    {
      name: "Colombian & Zambian Emeralds",
      slug: "emeralds",
      main_category: "precious-gems",
      description: "Muzo and Chivor green beryl with minor cedar oil or unenhanced crystalline perfection.",
      icon: "🟢",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=800&q=80",
      product_count: 11
    },
    {
      name: "Padparadscha Sapphires",
      slug: "padparadscha",
      main_category: "precious-gems",
      description: "Lotus blossom pinkish-orange corundum, among the rarest and most treasured colored gemstones on earth.",
      icon: "🌸",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80",
      product_count: 6
    },
    {
      name: "Alexandrite & Color-Change Gems",
      slug: "alexandrite",
      main_category: "rare-collector",
      description: "Emerald by day, ruby by night. Exceptional chrysoberyl with 90%+ color change phenomena.",
      icon: "✨",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=800&q=80",
      product_count: 5
    },
    {
      name: "Mahenge & Cobalt Spinels",
      slug: "spinels",
      main_category: "rare-collector",
      description: "Neon red, electric pink, and intense cobalt-bearing blue natural untreated spinels.",
      icon: "🔷",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80",
      product_count: 8
    },
    {
      name: "Paraíba & Fine Tourmalines",
      slug: "paraiba-tourmaline",
      main_category: "rare-collector",
      description: "Electric copper-bearing neon blues and greens from Brazil and Mozambique mines.",
      icon: "💠",
      image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?w=800&q=80",
      product_count: 7
    },
    {
      name: "Merelani Tanzanites",
      slug: "tanzanite",
      main_category: "rare-collector",
      description: "Intense royal violet-blue trichroic zoisite crystals from Mount Kilimanjaro foothills.",
      icon: "🔮",
      image: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=800&q=80",
      product_count: 10
    },
    {
      name: "Tsavorite & Demantoid Garnets",
      slug: "tsavorite",
      main_category: "rare-collector",
      description: "Vibrant emerald-green tsavorite and Russian demantoid with classic horsetail inclusions.",
      icon: "🍃",
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=800&q=80",
      product_count: 4
    },
    {
      name: "Collector Rough & Minerals",
      slug: "rough-gems",
      main_category: "rough-specimens",
      description: "Museum-grade crystal clusters, gem gravel rough, and master-cutter faceting rough.",
      icon: "⛰️",
      image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=800&q=80",
      product_count: 12
    }
  ];

  for (const cat of gemCategories) {
    await conn.query(`
      INSERT INTO categories (name, slug, main_category, description, icon, image, product_count)
      VALUES (?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        main_category = VALUES(main_category),
        description = VALUES(description),
        icon = VALUES(icon),
        image = VALUES(image),
        product_count = VALUES(product_count)
    `, [cat.name, cat.slug, cat.main_category, cat.description, cat.icon, cat.image, cat.product_count]);
  }

  // 2. Seed Luxury Gem Trade Testimonials
  await conn.query('DELETE FROM testimonials');

  const testimonials = [
    {
      name: "Jean-Luc Moreau",
      role: "High Jewelry Gemologist & Senior Buyer",
      company: "Place Vendôme, Paris",
      content: "Azytion GemTrade's escrow inspection process and SSEF/Gübelin-verified provenance allow us to acquire unheated Ceylon sapphires with total institutional security and rapid settlement.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80"
    },
    {
      name: "Henrik Von Berg",
      role: "Private Collector & Auction Bidder",
      company: "Geneva, Switzerland",
      content: "Acquiring museum-grade Padparadscha and unheated Burmese rubies through Azytion broker desk has been flawless. The custodial vault handoff in Zurich and insured escrow is world-class.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80"
    },
    {
      name: "Tariq Al-Mansoori",
      role: "Fine Gem Dealer & Estate Consignor",
      company: "Dubai Multi Commodities Centre (DMCC)",
      content: "As an international gemstone merchant, listing certified lots directly on Azytion connects our inventory to verified global connoisseurs with guaranteed escrow settlement and zero disputes.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80"
    },
    {
      name: "Elena Rostova",
      role: "Master Jeweler & Gemologist",
      company: "Mayfair, London",
      content: "The gemological documentation precision—from origin reports to high-definition 360-degree inclusions mapping—sets Azytion apart from every digital gem marketplace in the world.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80"
    }
  ];

  for (const t of testimonials) {
    await conn.query(
      'INSERT INTO testimonials (name, role, company, content, rating, avatar) VALUES (?, ?, ?, ?, ?, ?)',
      [t.name, t.role, t.company, t.content, t.rating, t.avatar]
    );
  }

  console.log('GemTrade categories and testimonials seeded successfully!');
  await conn.end();
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
