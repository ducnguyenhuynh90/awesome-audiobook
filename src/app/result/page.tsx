'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import SectionCard from '@/components/SectionCard';
import type { BookSummary, SectionAudio, SectionImages } from '@/lib/types';

interface BookResult {
  summary: BookSummary;
  audios: SectionAudio[];
  images: SectionImages[];
}

export default function ResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<BookResult | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('bookResult');
    if (!raw) { router.replace('/'); return; }
    try {
      setResult(JSON.parse(raw));
    } catch {
      router.replace('/');
    }
  }, [router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-indigo-500 border-t-transparent" />
      </div>
    );
  }

  const { summary, audios, images } = result;

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-extrabold text-gray-900">{summary.bookTitle}</h1>
          {summary.author && (
            <p className="mt-1 text-lg text-indigo-600 font-medium">{summary.author}</p>
          )}
        </div>

        {/* Synopsis */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 px-8 py-6">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Synopsis</h2>
          <p className="text-gray-700 leading-relaxed">{summary.synopsis}</p>
        </div>

        {/* Sections */}
        {summary.sections.map((section) => (
          <SectionCard
            key={section.id}
            section={section}
            audio={audios.find((a) => a.sectionId === section.id)}
            images={images.find((i) => i.sectionId === section.id)}
          />
        ))}

        {/* CTA */}
        <div className="text-center pb-6">
          <button
            onClick={() => { sessionStorage.removeItem('bookResult'); router.push('/'); }}
            className="rounded-full bg-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow hover:bg-indigo-700 transition-colors"
          >
            Generate Another Book
          </button>
        </div>
      </div>
    </main>
  );
}
