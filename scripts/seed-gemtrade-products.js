const mysql = require('mysql2/promise');

const GEMSTONE_CATEGORIES = [
  {
    name: "Precious Sapphires",
    slug: "sapphires",
    mainCategory: "gemstones",
    description: "Royal Blue, Cornflower, Padparadscha, and Fancy Sapphires directly from Ceylon and Kashmir origins.",
    icon: "💎",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    productCount: 42,
  },
  {
    name: "Burmese & African Rubies",
    slug: "rubies",
    mainCategory: "gemstones",
    description: "Unheated Pigeon's Blood Rubies from Mogok and vibrant crystalline Rubies from Mozambique.",
    icon: "🔴",
    image: "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=800&q=80",
    productCount: 28,
  },
  {
    name: "Colombian & Zambian Emeralds",
    slug: "emeralds",
    mainCategory: "gemstones",
    description: "Lush Muzo green Colombian emeralds and rich glowing Zambian beryls with minor or no oiling.",
    icon: "🟢",
    image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80",
    productCount: 35,
  },
  {
    name: "Mahenge & Cobalt Spinels",
    slug: "spinels",
    mainCategory: "gemstones",
    description: "Electric neon Mahenge spinels and extremely rare Luc Yen cobalt blues with intense natural saturation.",
    icon: "✨",
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    productCount: 19,
  },
  {
    name: "Alexandrite & Color-Change",
    slug: "alexandrite",
    mainCategory: "gemstones",
    description: "Emerald by day, Ruby by night. Exceptional 100% color-change chrysoberyls from Sri Lanka and Brazil.",
    icon: "🔮",
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80",
    productCount: 14,
  },
  {
    name: "Paraíba & Fine Tourmalines",
    slug: "tourmalines",
    mainCategory: "gemstones",
    description: "Copper-bearing neon blue-green Paraíba tourmalines, deep Chrome greens, and Rubellites.",
    icon: "🌊",
    image: "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=800&q=80",
    productCount: 22,
  },
  {
    name: "Merelani Tanzanites",
    slug: "tanzanites",
    mainCategory: "gemstones",
    description: "Deep velvety royal violet-blue zoisite sourced exclusively from the foothills of Mount Kilimanjaro.",
    icon: "🔷",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80",
    productCount: 26,
  },
  {
    name: "Collector Rough & Minerals",
    slug: "rough-gems",
    mainCategory: "gemstones",
    description: "Museum-grade natural octahedral diamonds, sapphire crystals, and unworked gem roughs for connoisseurs.",
    icon: "⛏️",
    image: "https://images.unsplash.com/photo-1567684014761-b65e2e59b9eb?auto=format&fit=crop&w=800&q=80",
    productCount: 16,
  },
];

const FEATURED_GEMSTONES = [
  {
    name: "8.42 ct Unheated Royal Blue Ceylon Sapphire",
    slug: "8-42-ct-unheated-royal-blue-ceylon-sapphire",
    category: "sapphires",
    subcategory: "Blue Sapphire",
    modelNumber: "AZ-CS-842-ROYAL",
    shortDescription: "GIA Certified investment-grade natural Ceylon Sapphire with vivid Royal Blue saturation and superb crystalline brilliance.",
    description: "An extraordinary natural sapphire mined in Ratnapura, Sri Lanka (Ceylon). Exhibiting a rich, velvety Royal Blue color tone with no indication of thermal enhancement. Outstanding luster and facet symmetry cut to European lapidary standards. Accompanied by full GIA and Gübelin Gem Lab reports.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 8.42,
    dimensions: "13.2 x 10.4 x 7.1 mm",
    gemType: "Natural Corundum (Sapphire)",
    cutShape: "Cushion Brilliant",
    colorGrade: "Vivid Royal Blue",
    clarity: "Eye-Clean (VS1)",
    origin: "Sri Lanka (Ceylon)",
    treatment: "Unheated / 100% Natural",
    certLab: "GIA & Gübelin",
    price: 48500,
    sellerName: "Ceylon Royal Gems Vault",
    sellerPhone: "+94 72 3344 070",
    sellerWhatsApp: "+94 72 3344 070",
    isFeatured: true,
    isNew: false,
    badge: "Museum Grade",
  },
  {
    name: "5.15 ct Unheated 'Pigeon's Blood' Burmese Ruby",
    slug: "5-15-ct-unheated-pigeons-blood-burmese-ruby",
    category: "rubies",
    subcategory: "Burmese Ruby",
    modelNumber: "AZ-BR-515-PIGEON",
    shortDescription: "SSEF and GRS Certified Mogok ruby possessing the coveted Pigeon's Blood red hue with strong natural chromium fluorescence.",
    description: "A pinnacle collector ruby originating from the legendary Mogok Stone Tract, Myanmar. Unheated corundum displaying electric red fluorescence under daylight with intense internal fire. Certified with zero thermal enhancement.",
    images: [
      "https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 5.15,
    dimensions: "11.1 x 8.9 x 5.8 mm",
    gemType: "Natural Corundum (Ruby)",
    cutShape: "Oval Mixed Cut",
    colorGrade: "Pigeon's Blood Red",
    clarity: "VVS (Near Loupe-Clean)",
    origin: "Myanmar (Burma - Mogok)",
    treatment: "Unheated / 100% Natural",
    certLab: "GRS & SSEF",
    price: 92000,
    sellerName: "Mogok Heritage Consignment",
    sellerPhone: "+94 75 533 1445",
    sellerWhatsApp: "+94 75 533 1445",
    isFeatured: true,
    isNew: true,
    badge: "Rare Lot",
  },
  {
    name: "6.88 ct Muzo Colombian Emerald (Insignia Green)",
    slug: "6-88-ct-muzo-colombian-emerald",
    category: "emeralds",
    subcategory: "Colombian Emerald",
    modelNumber: "AZ-CE-688-MUZO",
    shortDescription: "GIA & CDTEC Certified Muzo Colombian emerald with deep saturated 'Insignia' emerald green body and minor traditional cedarwood oil only.",
    description: "Mined from the famous Muzo emerald deposits in Boyacá, Colombia. This majestic octagonal cut emerald showcases the deep, velvety forest green tone unique to prime Muzo veins.",
    images: [
      "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 6.88,
    dimensions: "12.6 x 10.2 x 6.9 mm",
    gemType: "Natural Beryl (Emerald)",
    cutShape: "Classic Emerald Cut (Octagonal)",
    colorGrade: "Vivid Green (Muzo Green)",
    clarity: "VS (Minor Natural Jardin)",
    origin: "Colombia (Muzo Mine)",
    treatment: "Minor Traditional Oil (Cedar)",
    certLab: "SSEF & CDTEC",
    price: 64000,
    sellerName: "Boyaca Emerald Syndicate",
    sellerPhone: "+94 72 3344 070",
    sellerWhatsApp: "+94 72 3344 070",
    isFeatured: true,
    isNew: false,
    badge: "Investment Grade",
  },
  {
    name: "4.30 ct Rare Neon Mahenge Spinel",
    slug: "4-30-ct-rare-neon-mahenge-spinel",
    category: "spinels",
    subcategory: "Pink Spinel",
    modelNumber: "AZ-MS-430-NEON",
    shortDescription: "Lotus Gemology Certified untreated neon hot-pink spinel from the historic 2007 Mahenge discovery in Tanzania.",
    description: "Sourced from the iconic Ipanko deposit in Mahenge, Tanzania. Displays an astonishing neon-glow pinkish-red hue with exceptional transparency and precision custom lapidary faceting.",
    images: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85",
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 4.30,
    dimensions: "10.0 x 8.8 x 6.1 mm",
    gemType: "Natural Spinel",
    cutShape: "Cushion Modified Brilliant",
    colorGrade: "Intense Neon Hot Pink",
    clarity: "Eye-Clean (VVS)",
    origin: "Tanzania (Mahenge)",
    treatment: "Unheated / Untreated (No Heat)",
    certLab: "Lotus Gemology",
    price: 32500,
    sellerName: "East Africa Gem Mining Ltd",
    sellerPhone: "+94 75 533 1445",
    sellerWhatsApp: "+94 75 533 1445",
    isFeatured: true,
    isNew: true,
    badge: "Collector Special",
  },
  {
    name: "3.75 ct Unheated Ceylon Padparadscha Sapphire",
    slug: "3-75-ct-unheated-ceylon-padparadscha-sapphire",
    category: "sapphires",
    subcategory: "Padparadscha",
    modelNumber: "AZ-PD-375-LOTUS",
    shortDescription: "GIA & Gübelin certified natural Padparadscha with exquisite 50/50 balance of delicate lotus blossom pink and sunset orange.",
    description: "The Holy Grail of corundum collectors. An entirely unheated Padparadscha sapphire unearthed from alluvial gem pits in Elahera, Sri Lanka.",
    images: [
      "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 3.75,
    dimensions: "9.8 x 7.6 x 5.2 mm",
    gemType: "Natural Corundum (Padparadscha)",
    cutShape: "Oval Mixed Cut",
    colorGrade: "Sunset Lotus (Pinkish-Orange)",
    clarity: "Eye-Clean",
    origin: "Sri Lanka (Ceylon)",
    treatment: "Unheated / 100% Natural",
    certLab: "GIA & Gübelin",
    price: 52000,
    sellerName: "Ceylon Royal Gems Vault",
    sellerPhone: "+94 72 3344 070",
    sellerWhatsApp: "+94 72 3344 070",
    isFeatured: true,
    isNew: false,
    badge: "Collector Choice",
  },
  {
    name: "2.18 ct Brazilian Paraíba Tourmaline (Electric Windex)",
    slug: "2-18-ct-brazilian-paraiba-tourmaline",
    category: "tourmalines",
    subcategory: "Paraiba Tourmaline",
    modelNumber: "AZ-PB-218-BRAZIL",
    shortDescription: "GIA Certified copper-bearing Paraíba tourmaline from the original Batalha mine in Paraíba state, Brazil with electric neon cyan hue.",
    description: "Genuine old-mine Brazilian Paraíba tourmaline from São José da Batalha. Possesses the mesmerizing, supernatural neon electric blue glow that only copper + manganese trace elements produce.",
    images: [
      "https://images.unsplash.com/photo-1598560917505-59a3ad559071?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 2.18,
    dimensions: "9.2 x 7.1 x 4.8 mm",
    gemType: "Copper-Bearing Tourmaline (Paraíba)",
    cutShape: "Pear Modified Brilliant",
    colorGrade: "Electric Neon Cyan Blue",
    clarity: "VS",
    origin: "Brazil (Batalha Mine, Paraíba)",
    treatment: "Gentle Standard Heat",
    certLab: "GIA Certified",
    price: 78000,
    sellerName: "Batalha Consignment Vault",
    sellerPhone: "+94 72 3344 070",
    sellerWhatsApp: "+94 72 3344 070",
    isFeatured: true,
    isNew: true,
    badge: "Extremely Rare",
  },
  {
    name: "12.40 ct Royal Velvet Tanzanite",
    slug: "12-40-ct-royal-velvet-tanzanite",
    category: "tanzanites",
    subcategory: "Tanzanite",
    modelNumber: "AZ-TZ-1240-BLOCKD",
    shortDescription: "GIA Certified Block-D Merelani tanzanite displaying saturated royal violet-blue body color with vivid red pleochroic flashes.",
    description: "An awe-inspiring 12.40-carat collector tanzanite cut from select rough mined deep within Block D, Merelani Hills, Tanzania. Flawless eye-clean clarity with majestic facet brilliance.",
    images: [
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 12.40,
    dimensions: "16.1 x 12.8 x 8.4 mm",
    gemType: "Natural Zoisite (Tanzanite)",
    cutShape: "Cushion Brilliant",
    colorGrade: "Royal Violet Blue (Triple-A)",
    clarity: "VVS (Loupe Clean)",
    origin: "Tanzania (Merelani Block D)",
    treatment: "Gentle Traditional Heat",
    certLab: "GIA Certified",
    price: 18600,
    sellerName: "Merelani Mines Direct",
    sellerPhone: "+94 75 533 1445",
    sellerWhatsApp: "+94 75 533 1445",
    isFeatured: false,
    isNew: true,
    badge: "Block D Quality",
  },
  {
    name: "2.85 ct 100% Color-Change Ceylon Alexandrite",
    slug: "2-85-ct-color-change-ceylon-alexandrite",
    category: "alexandrite",
    subcategory: "Alexandrite",
    modelNumber: "AZ-AL-285-CEYLON",
    shortDescription: "Gubelin Certified natural chrysoberyl alexandrite showcasing dramatic 100% color shift from lush teal-green to intense raspberry red.",
    description: "One of Mother Nature's ultimate wonders. A certified unenhanced natural alexandrite mined in Pelmadulla, Sri Lanka. Complete 100% color transformation from vivid teal-green under daylight to deep purple-red under incandescent lighting.",
    images: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=1200&q=85",
    ],
    carat: 2.85,
    dimensions: "8.9 x 7.2 x 5.1 mm",
    gemType: "Chrysoberyl (Alexandrite)",
    cutShape: "Oval Brilliant",
    colorGrade: "100% Color-Change (Teal to Raspberry)",
    clarity: "VS1 (Very Clean for Alexandrite)",
    origin: "Sri Lanka (Ceylon)",
    treatment: "Untreated / 100% Natural",
    certLab: "Gübelin & GIA",
    price: 68000,
    sellerName: "Ceylon Royal Gems Vault",
    sellerPhone: "+94 72 3344 070",
    sellerWhatsApp: "+94 72 3344 070",
    isFeatured: false,
    isNew: false,
    badge: "100% Color Change",
  },
];

async function seed() {
  const conn = await mysql.createConnection({
    host: '127.0.0.1', port: 3306, user: 'root', password: '', database: process.env.MYSQL_DATABASE || 'gemtrade'
  });
  console.log('Connected to MySQL database');

  // Check if we need to replace lighting categories
  await conn.query('DELETE FROM categories WHERE main_category != "gemstones" OR main_category IS NULL');
  const [existingCats] = await conn.query('SELECT count(*) as count FROM categories');
  if (existingCats[0].count === 0) {
    console.log('Seeding gemstone categories...');
    for (const c of GEMSTONE_CATEGORIES) {
      await conn.query(`
        INSERT INTO categories (name, slug, main_category, description, icon, image, product_count)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `, [c.name, c.slug, c.mainCategory, c.description, c.icon, c.image, c.productCount]);
    }
  }

  // Check if products has old lighting products
  const [oldProds] = await conn.query('SELECT count(*) as count FROM products WHERE category LIKE "%lighting%" OR category LIKE "%bathware%"');
  if (oldProds[0].count > 0) {
    console.log('Removing old lighting products...');
    await conn.query('DELETE FROM products WHERE category LIKE "%lighting%" OR category LIKE "%bathware%"');
  }

  const [currentProds] = await conn.query('SELECT count(*) as count FROM products');
  if (currentProds[0].count === 0) {
    console.log('Seeding gemstone products...');
    for (const p of FEATURED_GEMSTONES) {
      await conn.query(`
        INSERT INTO products (
          name, slug, category, subcategory, model_number, description, short_description,
          images, specifications, features, is_featured, is_new, badge,
          price, carat, origin, cut_shape, color_grade, treatment, cert_lab, dimensions,
          seller_name, seller_phone, seller_whatsapp
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `, [
        p.name,
        p.slug,
        p.category,
        p.subcategory,
        p.modelNumber,
        p.description,
        p.shortDescription,
        JSON.stringify(p.images),
        JSON.stringify({
          "Carat Weight": `${p.carat} ct`,
          "Shape & Cut": p.cutShape,
          "Color Grade": p.colorGrade,
          "Clarity": p.clarity,
          "Origin": p.origin,
          "Enhancement": p.treatment,
          "Certification": p.certLab,
          "Dimensions": p.dimensions,
          "Seller Name": p.sellerName,
          "Direct Phone": p.sellerPhone,
          "Seller WhatsApp": p.sellerWhatsApp,
        }),
        JSON.stringify([
          `${p.certLab} Authenticated with serial report`,
          `100% Insured Escrow Protection`,
          `Global Armored Transit via Malca-Amit`,
          `Private Viewing Available on Request`
        ]),
        p.isFeatured ? 1 : 0,
        p.isNew ? 1 : 0,
        p.badge,
        p.price,
        p.carat,
        p.origin,
        p.cutShape,
        p.colorGrade,
        p.treatment,
        p.certLab,
        p.dimensions,
        p.sellerName,
        p.sellerPhone,
        p.sellerWhatsApp,
      ]);
    }
  }

  // Seed testimonials if empty
  const [testRows] = await conn.query('SELECT count(*) as count FROM testimonials');
  if (testRows[0].count === 0) {
    console.log('Seeding dealer testimonials...');
    await conn.query(`
      INSERT INTO testimonials (name, role, company, content, rating, avatar) VALUES
      ('Jean-Philippe Moret', 'Senior Gemmologist & Curator', 'Haute Joaillerie Geneva', 'Azytion GemTrade provides absolute certainty in origin authentication. Their escrow custody protocol allows us to acquire unheated Ceylon corundum with zero counterparty risk.', 5, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'),
      ('Rajesh Ratnavale', 'Licensed Exporter & Lapidary Master', 'Ratnapura Gem Consortium', 'Listing on Azytion connects our mine-run stones directly with European and Middle Eastern collectors without paying redundant middleman commissions. The free launch tier is unbeatable.', 5, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'),
      ('Eleanor Vance', 'Private Collector & Jewelry Historian', 'London Mayfair Arts', 'The digital dossier, high-resolution facet macro scans, and 48-hour inspection window make acquiring high-ticket gemstones transparent and completely safe.', 5, 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80')
    `);
  }

  console.log('Gemstone database seeding complete!');
  await conn.end();
  process.exit(0);
}

seed().catch(err => {
  console.error('Seed error:', err);
  process.exit(1);
});
