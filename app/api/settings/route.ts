import { NextResponse } from 'next/server';
import { query } from '@/lib/mysql';
import { revalidateTag } from 'next/cache';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

const DEFAULT_SETTINGS = {
  companyName: 'Azytion GemTrade',
  tagline: 'Global Gemstone Marketplace',
  address: 'World Trade Center, Echelon Square, Colombo 01, Sri Lanka',
  email: 'azytionlk@gmail.com',
  website: 'www.azytiongemtrade.com',
  telephone: '+94 72 3344 070',
  mobile: '+94 75 533 1445',
  whatsapp: '94723344070',
  businessHours: {
    weekdays: '24/7 Global Broker Desk (Mon – Fri)',
    saturday: 'Saturday: 9:00 AM – 6:00 PM GMT',
    sunday: 'Sunday: Private Vault Inspection by Appointment',
  },
  socialMedia: { facebook: '', instagram: '', youtube: '' },
  heroTitle: 'The World\'s Trusted Gateway for Certified Gemstones',
  heroSubtitle: 'Direct marketplace connecting premier gemstone dealers, artisanal miners, and master lapidaries with global collectors and jewelry houses.',
  aboutText: 'Azytion GemTrade is an international luxury gemstone exchange and concierge marketplace providing authenticated provenance, GIA/Gübelin lab certification verification, insured escrow handling, and worldwide armored logistics.',
  metaDescription: 'Azytion GemTrade – The premier global marketplace for certified investment-grade gemstones. Explore unheated Ceylon sapphires, Mogok rubies, Muzo emeralds, and rare collector gems.',
};

export async function GET() {
  try {
    const sql = 'SELECT `key`, `value` FROM site_settings';
    const rows = await query(sql) as any[];

    const settingsMap: Record<string, any> = { ...DEFAULT_SETTINGS };

    for (const row of rows) {
      try {
        settingsMap[row.key] = JSON.parse(row.value);
      } catch {
        settingsMap[row.key] = row.value;
      }
    }

    return NextResponse.json(settingsMap);
  } catch (error: any) {
    console.error('Settings fetch error:', error);
    return NextResponse.json({ ...DEFAULT_SETTINGS });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const entries = Object.entries(body);

    const valuesSql = entries.map(() => '(?, ?)').join(', ');
    const params: any[] = [];

    for (const [key, val] of entries) {
      params.push(key);
      params.push(typeof val === 'object' ? JSON.stringify(val) : String(val));
    }

    const sql = `
      INSERT INTO site_settings (\`key\`, \`value\`) VALUES ${valuesSql}
      ON DUPLICATE KEY UPDATE \`value\` = VALUES(\`value\`), updated_at = CURRENT_TIMESTAMP
    `;

    await query(sql, params);
    revalidateTag('site-settings');
    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Settings POST error:', error);
    return NextResponse.json({ error: error.message || 'Invalid request body' }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { key, value } = body;

    if (!key) {
      return NextResponse.json({ error: 'Setting key required' }, { status: 400 });
    }

    const serializedValue = typeof value === 'object' ? JSON.stringify(value) : String(value);

    const sql = `
      INSERT INTO site_settings (\`key\`, \`value\`) VALUES (?, ?)
      ON DUPLICATE KEY UPDATE \`value\` = ?, updated_at = CURRENT_TIMESTAMP
    `;

    await query(sql, [key, serializedValue, serializedValue]);
    revalidateTag('site-settings');
    return NextResponse.json({ success: true, data: { key, value } });
  } catch (error: any) {
    console.error('Settings PUT error:', error);
    return NextResponse.json({ error: error.message || 'Invalid request body' }, { status: 400 });
  }
}
