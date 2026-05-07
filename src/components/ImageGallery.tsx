'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { UnsplashImage } from '@/lib/types';

interface Props {
  images: UnsplashImage[];
}

export default function ImageGallery({ images }: Props) {
  const [lightbox, setLightbox] = useState<UnsplashImage | null>(null);

  if (images.length === 0) return null;

  return (
    <>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {images.map((img) => (
          <button
            key={img.id}
            onClick={() => setLightbox(img)}
            className="flex-shrink-0 rounded-xl overflow-hidden border border-gray-200 hover:scale-[1.02] transition-transform"
          >
            <Image
              src={img.thumbUrl}
              alt={img.altDescription}
              width={160}
              height={100}
              className="object-cover w-40 h-24"
              unoptimized
            />
          </button>
        ))}
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
          onClick={() => setLightbox(null)}
        >
          <div
            className="relative max-w-3xl w-full mx-4 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightbox.url}
              alt={lightbox.altDescription}
              width={1200}
              height={800}
              className="object-cover w-full"
              unoptimized
            />
            <div className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-xs px-4 py-2 flex justify-between items-center">
              <span>{lightbox.altDescription}</span>
              <a
                href={lightbox.credit.link}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-gray-300"
                onClick={(e) => e.stopPropagation()}
              >
                Photo by {lightbox.credit.name} on Unsplash
              </a>
            </div>
            <button
              onClick={() => setLightbox(null)}
              className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center rounded-full bg-black/50 text-white hover:bg-black/70"
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </>
  );
}
