import { BookSummary, SupportedLanguage, LANGUAGE_CONFIG } from './types';

const SYSTEM_PROMPT = `You are a literary assistant. Your job is to produce a structured book summary in {LANGUAGE}.
Output ONLY a valid JSON object — no markdown, no code fences, no explanation. The JSON must match this exact schema:
{
  "bookTitle": string,
  "author": string,
  "synopsis": string (2-3 engaging sentences introducing the book),
  "sections": [
    { "id": "plot", "title": string, "text": string (300-500 words), "keywords": string[] (3-5 English words for image search) },
    { "id": "facts", "title": string, "text": string (300-500 words), "keywords": string[] (3-5 English words) },
    { "id": "lessons", "title": string, "text": string (300-500 words), "keywords": string[] (3-5 English words) },
    { "id": "why_enjoyable", "title": string, "text": string (300-500 words), "keywords": string[] (3-5 English words) }
  ]
}
Rules:
- All text fields (synopsis, section titles, section text) must be in {LANGUAGE}.
- keywords must always be in English regardless of the summary language.
- section "plot": overview of the main story/content.
- section "facts": interesting facts about the book, author, or publication history.
- section "lessons": key lessons or takeaways from the book.
- section "why_enjoyable": why readers enjoy or recommend this book.
- Do NOT wrap the JSON in markdown code fences. Output raw JSON only.`;

const USER_PROMPT = `Summarize the book "{TITLE}"{AUTHOR_PART} in {LANGUAGE}.`;

export async function generateBookSummary(
  title: string,
  author: string,
  language: SupportedLanguage
): Promise<BookSummary> {
  const lang = LANGUAGE_CONFIG[language];
  const systemPrompt = SYSTEM_PROMPT.replaceAll('{LANGUAGE}', lang.locale);
  const authorPart = author.trim() ? ` by ${author.trim()}` : '';
  const userPrompt = USER_PROMPT
    .replace('{TITLE}', title)
    .replace('{AUTHOR_PART}', authorPart)
    .replace('{LANGUAGE}', lang.locale);

  const baseUrl = process.env.OLLAMA_BASE_URL ?? 'http://localhost:11434';
  const model = process.env.OLLAMA_MODEL ?? 'qwen3:27b';

  const res = await fetch(`${baseUrl}/v1/chat/completions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      stream: false,
      temperature: 0.7,
    }),
    signal: AbortSignal.timeout(5 * 60 * 1000),
  });

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`Ollama error ${res.status}: ${body}`);
  }

  const data = await res.json();
  let raw: string = data.choices?.[0]?.message?.content ?? '';
  if (!raw) throw new Error('Ollama returned empty content');

  // Qwen3 thinking models may emit <think>…</think> blocks — strip them
  raw = raw.replace(/<think>[\s\S]*?<\/think>/g, '').trim();
  // Strip markdown code fences if the model added them anyway
  raw = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '').trim();

  let parsed: BookSummary & { error?: string };
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`Failed to parse Ollama JSON response: ${raw.slice(0, 200)}`);
  }

  if (parsed.error) throw new Error(parsed.error);
  return { ...parsed, language };
}
