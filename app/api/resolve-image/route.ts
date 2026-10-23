import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

/**
 * GET /api/resolve-image?url=<encoded-url>
 * Resolves Pinterest pin URLs to their actual CDN image URL.
 * Used by the admin product form when a Pinterest link is pasted.
 */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'url parameter required' }, { status: 400 });
  }

  try {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; GemTradeBot/1.0)',
      },
      redirect: 'follow',
    });

    const html = await res.text();

    // Extract og:image or the first large image from Pinterest HTML
    const ogMatch = html.match(/<meta property="og:image" content="([^"]+)"/i);
    const resolvedUrl = ogMatch?.[1] ?? null;

    if (resolvedUrl) {
      return NextResponse.json({ resolvedUrl });
    }

    return NextResponse.json({ resolvedUrl: null, message: 'Could not resolve image from URL' });
  } catch (err: any) {
    return NextResponse.json({ error: err.message, resolvedUrl: null }, { status: 500 });
  }
}
