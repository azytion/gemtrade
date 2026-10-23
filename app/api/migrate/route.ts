import { NextResponse } from 'next/server';
import { query } from '@/lib/mysql';

export const dynamic = 'force-dynamic';

/**
 * GET/POST /api/migrate
 * Applies any pending database schema migrations for GemTrade.
 * Protected by admin middleware in production.
 */
export async function GET() {
  return handleMigrate();
}

export async function POST() {
  return handleMigrate();
}

async function handleMigrate() {
  const logs: string[] = [];
  const log = (msg: string) => logs.push(`[${new Date().toISOString().slice(11, 19)}] ${msg}`);

  log('Starting GemTrade schema migration...');

  try {
    const dbName = process.env.MYSQL_DATABASE || 'gemtrade';
    log(`Target database: ${dbName}`);

    // 1. Fetch current columns on products table
    const columns = await query(
      `SELECT COLUMN_NAME FROM INFORMATION_SCHEMA.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'products'`,
      [dbName]
    ) as any[];
    const existing = new Set(columns.map((c: any) => c.COLUMN_NAME.toLowerCase()));

    // 2. Gemstone-specific columns
    const gemCols: { name: string; def: string }[] = [
      { name: 'price',           def: 'DECIMAL(15,2) DEFAULT NULL' },
      { name: 'carat',           def: 'DECIMAL(10,3) DEFAULT NULL' },
      { name: 'dimensions',      def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'origin',          def: 'VARCHAR(150) DEFAULT NULL' },
      { name: 'cut_shape',       def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'color_grade',     def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'clarity',         def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'treatment',       def: 'VARCHAR(150) DEFAULT NULL' },
      { name: 'cert_lab',        def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'cert_number',     def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'cert_url',        def: 'VARCHAR(500) DEFAULT NULL' },
      { name: 'video_url',       def: 'VARCHAR(500) DEFAULT NULL' },
      { name: 'seller_name',     def: 'VARCHAR(255) DEFAULT NULL' },
      { name: 'seller_phone',    def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'seller_whatsapp', def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'seller_country',  def: 'VARCHAR(100) DEFAULT NULL' },
      { name: 'listing_status',  def: `ENUM('available','reserved','sold','pending_review') DEFAULT 'available'` },
      { name: 'is_exclusive',    def: 'BOOLEAN DEFAULT FALSE' },
      { name: 'price_per_carat', def: 'DECIMAL(15,2) DEFAULT NULL' },
    ];

    for (const col of gemCols) {
      if (!existing.has(col.name)) {
        await query(`ALTER TABLE products ADD COLUMN ${col.name} ${col.def}`);
        log(`✅ Added column: ${col.name}`);
      } else {
        log(`• ${col.name} already exists`);
      }
    }

    // 3. Variant columns
    const variantCols = [
      { name: 'parent_id',         def: 'INT NULL DEFAULT NULL' },
      { name: 'is_variant',        def: 'BOOLEAN DEFAULT FALSE' },
      { name: 'variant_attributes',def: 'JSON NULL' },
    ];
    for (const col of variantCols) {
      if (!existing.has(col.name)) {
        await query(`ALTER TABLE products ADD COLUMN ${col.name} ${col.def}`);
        log(`✅ Added column: ${col.name}`);
      } else {
        log(`• ${col.name} already exists`);
      }
    }

    // 4. Currencies table
    await query(`
      CREATE TABLE IF NOT EXISTS currencies (
        id INT AUTO_INCREMENT PRIMARY KEY,
        code VARCHAR(10) NOT NULL UNIQUE,
        name VARCHAR(100) NOT NULL,
        symbol VARCHAR(20) NOT NULL,
        rate DECIMAL(15,6) NOT NULL DEFAULT 1.000000,
        is_base BOOLEAN DEFAULT FALSE,
        is_active BOOLEAN DEFAULT TRUE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    `);
    log('✅ currencies table ready');

    const [currCount] = (await query('SELECT COUNT(*) as c FROM currencies')) as any[];
    if (currCount.c === 0) {
      await query(`
        INSERT INTO currencies (code, name, symbol, rate, is_base, is_active) VALUES
        ('USD','US Dollar','$',1.000000,1,1),
        ('EUR','Euro','€',0.920000,0,1),
        ('GBP','British Pound','£',0.790000,0,1),
        ('LKR','Sri Lankan Rupee','Rs ',300.000000,0,1),
        ('AED','UAE Dirham','AED ',3.670000,0,1),
        ('CHF','Swiss Franc','CHF ',0.900000,0,1),
        ('SGD','Singapore Dollar','S$ ',1.340000,0,1)
      `);
      log('✅ Default currencies seeded');
    }

    log('🎉 All migrations applied successfully!');
    return NextResponse.json({ success: true, logs });

  } catch (err: any) {
    log(`❌ Error: ${err.message}`);
    return NextResponse.json({ success: false, error: err.message, logs }, { status: 500 });
  }
}
