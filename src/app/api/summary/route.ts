import { NextRequest, NextResponse } from 'next/server';
import { generateBookSummary } from '@/lib/ollama';
import type { SupportedLanguage } from '@/lib/types';

export const maxDuration = 300;

export async function POST(req: NextRequest) {
  try {
    const { title, author, language } = await req.json();
    if (!title?.trim()) {
      return NextResponse.json({ error: 'title is required' }, { status: 400 });
    }
    const summary = await generateBookSummary(
      title.trim(),
      author?.trim() ?? '',
      (language ?? 'vi') as SupportedLanguage
    );
    return NextResponse.json(summary);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
