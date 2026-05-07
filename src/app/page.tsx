'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import BookForm from '@/components/BookForm';
import ProgressStepper from '@/components/ProgressStepper';
import { useBookGeneration } from '@/hooks/useBookGeneration';
import type { SupportedLanguage } from '@/lib/types';

export default function HomePage() {
  const router = useRouter();
  const { state, generate } = useBookGeneration();

  useEffect(() => {
    if (state.step === 'done' && state.summary) {
      sessionStorage.setItem(
        'bookResult',
        JSON.stringify({
          summary: state.summary,
          audios: state.audios,
          images: state.images,
        })
      );
      router.push('/result');
    }
  }, [state.step, state.summary, state.audios, state.images, router]);

  const isGenerating = ['summary', 'tts', 'images'].includes(state.step);

  async function handleSubmit(title: string, author: string, language: SupportedLanguage) {
    await generate(title, author, language);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
            Audiobook <span className="text-indigo-600">Generator</span>
          </h1>
          <p className="mt-2 text-gray-500 text-sm">
            Enter a book title and get a narrated summary with images
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 space-y-8">
          {!isGenerating && state.step !== 'error' ? (
            <BookForm onSubmit={handleSubmit} disabled={isGenerating} />
          ) : (
            <div className="space-y-6">
              <ProgressStepper step={state.step} error={state.error} />
              {state.step === 'error' && (
                <button
                  onClick={() => window.location.reload()}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Try again
                </button>
              )}
              {isGenerating && (
                <p className="text-center text-sm text-gray-400">
                  This may take a minute — AI is working…
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
