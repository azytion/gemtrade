const mysql = require('mysql2/promise');

async function updateSettings() {
  const conn = await mysql.createConnection({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: process.env.MYSQL_DATABASE || 'gemtrade'
  });

  const settingsToSet = {
    companyName: "Azytion GemTrade",
    tagline: "Global Gemstone Marketplace & Certified Gem Exchange",
    address: "World Trade Center, Echelon Square, Colombo 01, Sri Lanka",
    email: "azytionlk@gmail.com",
    website: "https://www.azytiongemtrade.com",
    telephone: "+94 72 3344 070",
    mobile: "+94 75 533 1445",
    whatsapp: "94723344070",
    heroTitle: "The World's Premier Gateway for Certified Investment Gemstones",
    heroSubtitle: "Direct marketplace connecting premier gemstone dealers, artisanal miners, and master lapidaries with global collectors and jewelry houses.",
    metaDescription: "Azytion GemTrade – The premier global marketplace for certified investment-grade gemstones. Explore unheated Ceylon sapphires, Mogok rubies, Muzo emeralds, and rare collector gems."
  };

  for (const [key, val] of Object.entries(settingsToSet)) {
    await conn.query(
      'INSERT INTO site_settings (`key`, `value`) VALUES (?, ?) ON DUPLICATE KEY UPDATE `value` = VALUES(`value`)',
      [key, JSON.stringify(val)]
    );
  }

  console.log('Site settings updated for Azytion GemTrade!');
  await conn.end();
}

updateSettings().catch(console.error);
