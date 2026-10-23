const mysql = require('mysql2/promise');

async function migrate() {
  const conn = await mysql.createConnection({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: process.env.MYSQL_DATABASE || 'gemtrade'
  });
  console.log('Connected to MySQL database');

  // 1. Add gemstone columns to products if missing
  const [cols] = await conn.query('DESCRIBE products');
  const existingCols = cols.map(c => c.Field.toLowerCase());

  const colsToAdd = [
    { name: 'price', type: 'DECIMAL(15,2) DEFAULT 0' },
    { name: 'carat', type: 'DECIMAL(10,2) DEFAULT NULL' },
    { name: 'origin', type: 'VARCHAR(150) DEFAULT NULL' },
    { name: 'cut_shape', type: 'VARCHAR(100) DEFAULT NULL' },
    { name: 'color_grade', type: 'VARCHAR(100) DEFAULT NULL' },
    { name: 'treatment', type: 'VARCHAR(150) DEFAULT NULL' },
    { name: 'cert_lab', type: 'VARCHAR(100) DEFAULT NULL' },
    { name: 'dimensions', type: 'VARCHAR(100) DEFAULT NULL' },
    { name: 'seller_name', type: 'VARCHAR(255) DEFAULT NULL' },
    { name: 'seller_phone', type: 'VARCHAR(100) DEFAULT NULL' },
    { name: 'seller_whatsapp', type: 'VARCHAR(100) DEFAULT NULL' }
  ];

  for (const col of colsToAdd) {
    if (!existingCols.includes(col.name.toLowerCase())) {
      console.log('Adding column:', col.name);
      await conn.query(`ALTER TABLE products ADD COLUMN ${col.name} ${col.type}`);
    }
  }

  // 2. Create currencies table
  await conn.query(`
    CREATE TABLE IF NOT EXISTS currencies (
      id INT AUTO_INCREMENT PRIMARY KEY,
      code VARCHAR(10) NOT NULL UNIQUE,
      name VARCHAR(100) NOT NULL,
      symbol VARCHAR(20) NOT NULL,
      rate DECIMAL(15, 6) NOT NULL DEFAULT 1.000000,
      is_base BOOLEAN DEFAULT FALSE,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  // Insert default currencies if empty
  const [currRows] = await conn.query('SELECT count(*) as count FROM currencies');
  if (currRows[0].count === 0) {
    console.log('Seeding currencies...');
    await conn.query(`
      INSERT INTO currencies (code, name, symbol, rate, is_base, is_active) VALUES
      ('USD', 'US Dollar', '$', 1.000000, 1, 1),
      ('EUR', 'Euro', '€', 0.920000, 0, 1),
      ('GBP', 'British Pound', '£', 0.790000, 0, 1),
      ('LKR', 'Sri Lankan Rupee', 'Rs ', 300.000000, 0, 1),
      ('AED', 'UAE Dirham', 'AED ', 3.670000, 0, 1),
      ('CHF', 'Swiss Franc', 'CHF ', 0.900000, 0, 1),
      ('SGD', 'Singapore Dollar', 'S$ ', 1.340000, 0, 1)
    `);
  }

  console.log('Migration completed successfully!');
  await conn.end();
  process.exit(0);
}

migrate().catch(err => {
  console.error('Migration error:', err);
  process.exit(1);
});
