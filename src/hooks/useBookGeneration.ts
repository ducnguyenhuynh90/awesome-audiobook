'use client';

import { useState, useCallback } from 'react';
import type {
  GenerationState,
  BookSummary,
  SectionAudio,
  SectionImages,
  SupportedLanguage,
} from '@/lib/types';

const initial: GenerationState = {
  step: 'idle',
  summary: null,
  audios: [],
  images: [],
  error: null,
};

export function useBookGeneration() {
  const [state, setState] = useState<GenerationState>(initial);

  const generate = useCallback(
    async (title: string, author: string, language: SupportedLanguage) => {
      setState({ ...initial, step: 'summary' });

      // Step 1: Summary
      let summary: BookSummary;
      try {
        const res = await fetch('/api/summary', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ title, author, language }),
        });
        const data = await res.json();
        if (!res.ok || data.error) throw new Error(data.error ?? `HTTP ${res.status}`);
        summary = data as BookSummary;
        setState((s) => ({ ...s, summary, step: 'tts' }));
      } catch (err) {
        setState((s) => ({
          ...s,
          step: 'error',
          error: `Summary failed: ${err instanceof Error ? err.message : String(err)}`,
        }));
        return;
      }

      // Step 2: TTS (parallel per section)
      setState((s) => ({ ...s, step: 'tts' }));
      const ttsResults = await Promise.allSettled(
        summary.sections.map(async (section) => {
          const res = await fetch('/api/tts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ text: section.text, sectionId: section.id }),
          });
          const data = await res.json();
          if (!res.ok || data.error) throw new Error(data.error ?? `HTTP ${res.status}`);
          return data as SectionAudio;
        })
      );
      const audios: SectionAudio[] = ttsResults
        .filter((r): r is PromiseFulfilledResult<SectionAudio> => r.status === 'fulfilled')
        .map((r) => r.value);
      setState((s) => ({ ...s, audios }));

      // Step 3: Images (parallel per section)
      setState((s) => ({ ...s, step: 'images' }));
      const imageResults = await Promise.allSettled(
        summary.sections.map(async (section) => {
          const res = await fetch('/api/images', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ keywords: section.keywords, sectionId: section.id }),
          });
          const data = await res.json();
          if (!res.ok || data.error) throw new Error(data.error ?? `HTTP ${res.status}`);
          return data as SectionImages;
        })
      );
      const images: SectionImages[] = imageResults
        .filter((r): r is PromiseFulfilledResult<SectionImages> => r.status === 'fulfilled')
        .map((r) => r.value);
      setState((s) => ({ ...s, images, step: 'done' }));
    },
    []
  );

  function reset() {
    setState(initial);
  }

  return { state, generate, reset };
}
