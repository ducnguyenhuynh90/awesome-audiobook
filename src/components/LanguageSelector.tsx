'use client';

import { LANGUAGE_CONFIG, SupportedLanguage } from '@/lib/types';

interface Props {
  value: SupportedLanguage;
  onChange: (lang: SupportedLanguage) => void;
  disabled?: boolean;
}

export default function LanguageSelector({ value, onChange, disabled }: Props) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as SupportedLanguage)}
      disabled={disabled}
      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
    >
      {(Object.entries(LANGUAGE_CONFIG) as [SupportedLanguage, { label: string }][]).map(
        ([code, { label }]) => (
          <option key={code} value={code}>
            {label}
          </option>
        )
      )}
    </select>
  );
}
