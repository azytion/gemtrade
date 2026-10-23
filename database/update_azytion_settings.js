const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

const envPath = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, 'utf8');
  envContent.split('\n').forEach(line => {
    const match = line.match(/^\s*([^#=]+?)\s*=\s*(.*?)\s*$/);
    if (match) {
      const key = match[1].trim();
      let value = match[2].trim();
      if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1);
      }
      process.env[key] = value;
    }
  });
}

async function updateSettings() {
  try {
    const pool = mysql.createPool({
      host: process.env.MYSQL_HOST || '127.0.0.1',
      port: parseInt(process.env.MYSQL_PORT || '3306'),
      user: process.env.MYSQL_USER || 'root',
      password: process.env.MYSQL_PASSWORD || '',
      database: process.env.MYSQL_DATABASE || 'ocean_lighting',
    });

    const settings = [
      ['companyName', JSON.stringify("Azytion GemTrade")],
      ['tagline', JSON.stringify("Global Gemstone Marketplace")],
      ['email', JSON.stringify("azytionlk@gmail.com")],
      ['telephone', JSON.stringify("+94 72 3344 070")],
      ['mobile', JSON.stringify("+94 75 533 1445")],
      ['whatsapp', JSON.stringify("94723344070")],
      ['address', JSON.stringify("World Trade Center, Colombo, Sri Lanka")],
      ['website', JSON.stringify("www.azytiongemtrade.com")],
      ['metaDescription', JSON.stringify("Azytion GemTrade – Premier Global Gemstone Marketplace. Buy and sell certified sapphires, rubies, emeralds, and rare collector gems with independent escrow protection.")],
    ];

    for (const [key, val] of settings) {
      await pool.query(
        `INSERT INTO site_settings (\`key\`, \`value\`) VALUES (?, ?) ON DUPLICATE KEY UPDATE \`value\` = VALUES(\`value\`), updated_at = CURRENT_TIMESTAMP`,
        [key, val]
      );
    }
    console.log('✅ Settings updated successfully in MySQL!');
    await pool.end();
  } catch (err) {
    console.error('Database update error (non-fatal if DB not running):', err.message);
  }
}

updateSettings();
