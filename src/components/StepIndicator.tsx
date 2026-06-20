import type { AppStep } from '../types';

interface StepIndicatorProps {
  current: AppStep;
}

const stepOrder: { key: AppStep; label: string }[] = [
  { key: 'upload', label: 'Unggah' },
  { key: 'analyzing', label: 'Analisis' },
  { key: 'form', label: 'Kondisi' },
  { key: 'result', label: 'Rekomendasi' },
];

export default function StepIndicator({ current }: StepIndicatorProps) {
  const currentIdx = stepOrder.findIndex((s) => s.key === current);

  return (
    <div className="mx-auto flex max-w-md items-center justify-between px-2">
      {stepOrder.map((step, i) => {
        const isDone = i < currentIdx;
        const isActive = i === currentIdx;
        return (
          <div key={step.key} className="flex flex-1 items-center last:flex-none">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold transition-colors duration-300
                  ${
                    isDone
                      ? 'bg-forest-600 text-cream-50'
                      : isActive
                        ? 'bg-clay-500 text-cream-50'
                        : 'bg-cream-200 text-charcoal-800/40'
                  }`}
              >
                {isDone ? (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                ) : (
                  i + 1
                )}
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'text-clay-600' : 'text-charcoal-800/40'}`}>
                {step.label}
              </span>
            </div>
            {i < stepOrder.length - 1 && (
              <div className={`mx-2 h-px flex-1 transition-colors duration-300 ${isDone ? 'bg-forest-600' : 'bg-cream-200'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
