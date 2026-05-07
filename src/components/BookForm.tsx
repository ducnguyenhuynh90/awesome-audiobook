'use client';

import { useState } from 'react';
import LanguageSelector from './LanguageSelector';
import type { SupportedLanguage } from '@/lib/types';

interface Props {
  onSubmit: (title: string, author: string, language: SupportedLanguage) => void;
  disabled?: boolean;
}

export default function BookForm({ onSubmit, disabled }: Props) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [language, setLanguage] = useState<SupportedLanguage>('vi');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (title.trim()) onSubmit(title.trim(), author.trim(), language);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Book title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Nhà Giả Kim"
          required
          disabled={disabled}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Author <span className="text-gray-400 text-xs">(optional)</span>
        </label>
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="e.g. Paulo Coelho"
          disabled={disabled}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Summary language</label>
        <LanguageSelector value={language} onChange={setLanguage} disabled={disabled} />
      </div>
      <button
        type="submit"
        disabled={disabled || !title.trim()}
        className="w-full rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        Generate Audiobook
      </button>
    </form>
  );
}
