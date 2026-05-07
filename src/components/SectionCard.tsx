'use client';

import AudioPlayer from './AudioPlayer';
import ImageGallery from './ImageGallery';
import type { BookSection, SectionAudio, SectionImages } from '@/lib/types';

interface Props {
  section: BookSection;
  audio?: SectionAudio;
  images?: SectionImages;
}

const SECTION_COLORS: Record<string, string> = {
  plot: 'border-blue-400 bg-blue-50',
  facts: 'border-amber-400 bg-amber-50',
  lessons: 'border-emerald-400 bg-emerald-50',
  why_enjoyable: 'border-purple-400 bg-purple-50',
};

export default function SectionCard({ section, audio, images }: Props) {
  const color = SECTION_COLORS[section.id] ?? 'border-gray-300 bg-gray-50';

  return (
    <div className={`rounded-2xl border-l-4 p-6 shadow-sm ${color}`}>
      <h2 className="text-xl font-bold text-gray-800 mb-4">{section.title}</h2>

      {images && images.images.length > 0 && (
        <div className="mb-4">
          <ImageGallery images={images.images} />
        </div>
      )}

      {audio && (
        <div className="mb-4">
          <AudioPlayer audio={audio} />
        </div>
      )}

      <p className="text-gray-700 leading-relaxed whitespace-pre-line text-sm">{section.text}</p>

      {images && images.images.length > 0 && (
        <p className="mt-3 text-xs text-gray-400">
          Photos via{' '}
          <a
            href="https://unsplash.com?utm_source=awesome_audiobook&utm_medium=referral"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-gray-600"
          >
            Unsplash
          </a>
        </p>
      )}
    </div>
  );
}
