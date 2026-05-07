'use client';

import type { GenerationStep } from '@/lib/types';

const STEPS: { key: GenerationStep; label: string; description: string }[] = [
  { key: 'summary', label: 'Summary', description: 'Generating book summary with AI' },
  { key: 'tts', label: 'Audio', description: 'Converting text to speech' },
  { key: 'images', label: 'Images', description: 'Fetching thematic images' },
];

const ORDER: GenerationStep[] = ['idle', 'summary', 'tts', 'images', 'done', 'error'];

function stepIndex(step: GenerationStep) {
  return ORDER.indexOf(step);
}

interface Props {
  step: GenerationStep;
  error?: string | null;
}

export default function ProgressStepper({ step, error }: Props) {
  const current = stepIndex(step);

  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {STEPS.map((s, i) => {
          const sIdx = stepIndex(s.key);
          const done = current > sIdx || step === 'done';
          const active = step === s.key;
          const pending = current < sIdx && step !== 'done';

          return (
            <div key={s.key} className="flex-1 flex flex-col items-center relative">
              {i < STEPS.length - 1 && (
                <div
                  className={`absolute top-4 left-1/2 w-full h-0.5 transition-colors duration-500 ${
                    done && !pending ? 'bg-indigo-500' : 'bg-gray-200'
                  }`}
                />
              )}
              <div
                className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full border-2 text-sm font-bold transition-all duration-300 ${
                  done
                    ? 'bg-indigo-600 border-indigo-600 text-white'
                    : active
                    ? 'bg-white border-indigo-500 text-indigo-600 animate-pulse'
                    : 'bg-white border-gray-300 text-gray-400'
                }`}
              >
                {done ? (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <div className="mt-2 text-center">
                <p className={`text-xs font-semibold ${active ? 'text-indigo-600' : done ? 'text-gray-700' : 'text-gray-400'}`}>
                  {s.label}
                </p>
                {active && (
                  <p className="text-xs text-gray-500 mt-0.5 max-w-[80px]">{s.description}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {error && (
        <div className="mt-4 rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}
    </div>
  );
}
