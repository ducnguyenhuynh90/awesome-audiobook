import { NextRequest, NextResponse } from 'next/server';
import { synthesize } from '@/lib/piper';

export const maxDuration = 120;

export async function POST(req: NextRequest) {
  try {
    const { text, sectionId } = await req.json();
    if (!text?.trim()) {
      return NextResponse.json({ error: 'text is required' }, { status: 400 });
    }
    const modelPath = process.env.PIPER_MODEL_PATH;
    if (!modelPath) {
      return NextResponse.json({ error: 'PIPER_MODEL_PATH is not configured' }, { status: 500 });
    }
    const buf = await synthesize(text.trim(), modelPath);
    const audioBase64 = buf.toString('base64');
    return NextResponse.json({ sectionId, audioBase64, mimeType: 'audio/wav' });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
