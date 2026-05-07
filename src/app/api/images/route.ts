import { NextRequest, NextResponse } from 'next/server';
import { searchImages } from '@/lib/unsplash';

export async function POST(req: NextRequest) {
  try {
    const { keywords, sectionId } = await req.json();
    if (!Array.isArray(keywords) || keywords.length === 0) {
      return NextResponse.json({ error: 'keywords array is required' }, { status: 400 });
    }
    const images = await searchImages(keywords, 4);
    return NextResponse.json({ sectionId, images });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
