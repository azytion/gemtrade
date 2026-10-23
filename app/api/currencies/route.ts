import { NextResponse } from 'next/server';
import { query } from '@/lib/mysql';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const rows = await query('SELECT * FROM currencies ORDER BY is_base DESC, code ASC') as any[];
    const currencies = (rows || []).map((c: any) => ({
      id: c.id,
      code: c.code,
      name: c.name,
      symbol: c.symbol,
      rate: parseFloat(c.rate) || 1,
      isBase: !!c.is_base,
      isActive: !!c.is_active,
      updatedAt: c.updated_at,
    }));
    return NextResponse.json(currencies);
  } catch (error: any) {
    console.error('Currencies GET error:', error);
    // Fallback default list if DB error
    return NextResponse.json([
      { id: 1, code: 'USD', name: 'US Dollar', symbol: '$', rate: 1, isBase: true, isActive: true },
      { id: 2, code: 'EUR', name: 'Euro', symbol: '€', rate: 0.92, isBase: false, isActive: true },
      { id: 3, code: 'GBP', name: 'British Pound', symbol: '£', rate: 0.79, isBase: false, isActive: true },
      { id: 4, code: 'LKR', name: 'Sri Lankan Rupee', symbol: 'Rs ', rate: 300, isBase: false, isActive: true },
      { id: 5, code: 'AED', name: 'UAE Dirham', symbol: 'AED ', rate: 3.67, isBase: false, isActive: true },
    ]);
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { code, name, symbol, rate, is_base, is_active } = body;

    if (!code || !name || !symbol || rate === undefined) {
      return NextResponse.json({ error: 'Missing required currency fields' }, { status: 400 });
    }

    const cleanCode = String(code).trim().toUpperCase();
    const cleanRate = parseFloat(rate);

    if (isNaN(cleanRate) || cleanRate <= 0) {
      return NextResponse.json({ error: 'Exchange rate must be a positive number' }, { status: 400 });
    }

    // If setting as base, unset existing base
    if (is_base) {
      await query('UPDATE currencies SET is_base = 0');
    }

    const sql = `
      INSERT INTO currencies (code, name, symbol, rate, is_base, is_active)
      VALUES (?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        symbol = VALUES(symbol),
        rate = VALUES(rate),
        is_base = VALUES(is_base),
        is_active = VALUES(is_active)
    `;

    await query(sql, [
      cleanCode,
      String(name).trim(),
      String(symbol).trim(),
      cleanRate,
      is_base ? 1 : 0,
      is_active !== undefined ? (is_active ? 1 : 0) : 1,
    ]);

    return NextResponse.json({ success: true, message: `Currency ${cleanCode} saved successfully` });
  } catch (error: any) {
    console.error('Currencies POST error:', error);
    return NextResponse.json({ error: error.message || 'Failed to save currency' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, code, name, symbol, rate, is_base, is_active } = body;

    if (!id && !code) {
      return NextResponse.json({ error: 'Currency ID or code required' }, { status: 400 });
    }

    if (is_base) {
      await query('UPDATE currencies SET is_base = 0');
    }

    const fields: string[] = [];
    const params: any[] = [];

    if (name !== undefined) { fields.push('name = ?'); params.push(name); }
    if (symbol !== undefined) { fields.push('symbol = ?'); params.push(symbol); }
    if (rate !== undefined) { fields.push('rate = ?'); params.push(parseFloat(rate)); }
    if (is_base !== undefined) { fields.push('is_base = ?'); params.push(is_base ? 1 : 0); }
    if (is_active !== undefined) { fields.push('is_active = ?'); params.push(is_active ? 1 : 0); }

    if (fields.length === 0) {
      return NextResponse.json({ error: 'No fields to update' }, { status: 400 });
    }

    params.push(id || code);
    const sql = `UPDATE currencies SET ${fields.join(', ')} WHERE ${id ? 'id = ?' : 'code = ?'}`;
    await query(sql, params);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Currencies PUT error:', error);
    return NextResponse.json({ error: error.message || 'Failed to update currency' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const code = searchParams.get('code');

    if (!id && !code) {
      return NextResponse.json({ error: 'Currency ID or code required' }, { status: 400 });
    }

    // Do not allow deleting base currency (e.g. USD)
    const checkSql = id ? 'SELECT is_base FROM currencies WHERE id = ?' : 'SELECT is_base FROM currencies WHERE code = ?';
    const checkRows = await query(checkSql, [id || code]) as any[];
    if (checkRows && checkRows.length > 0 && checkRows[0].is_base) {
      return NextResponse.json({ error: 'Cannot delete the primary base currency' }, { status: 400 });
    }

    const deleteSql = id ? 'DELETE FROM currencies WHERE id = ?' : 'DELETE FROM currencies WHERE code = ?';
    await query(deleteSql, [id || code]);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Currencies DELETE error:', error);
    return NextResponse.json({ error: error.message || 'Failed to delete currency' }, { status: 500 });
  }
}
