import { memo } from 'react';

interface ErrorIndicatorProps {
  errors?: string[];
}

export const ErrorIndicator = memo(({ errors }: ErrorIndicatorProps) => {
  if (!errors || errors.length === 0) return null;

  return (
    <div className="absolute -top-2 -right-2 z-10">
      <div className="relative">
        <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
          !
        </div>
        <div className="absolute top-6 right-0 w-64 bg-red-50 border-2 border-red-500 rounded-lg p-2 shadow-lg z-20 opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
          <div className="text-xs font-semibold text-red-800 mb-1">Validation Errors:</div>
          <ul className="list-disc list-inside text-xs text-red-700 space-y-1">
            {errors.map((error, idx) => (
              <li key={idx}>{error}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
});

ErrorIndicator.displayName = 'ErrorIndicator';

