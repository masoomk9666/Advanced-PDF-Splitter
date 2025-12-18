'use client';

import { useTheme } from '../context/ThemeContext';

export default function ThemeDebug() {
  const { theme } = useTheme();

  return (
    <div className="fixed bottom-4 left-4 z-50 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
      <div className="text-sm font-mono">
        <div>Current Theme: <span className="font-bold">{theme}</span></div>
        <div>CSS Variables:</div>
        <div className="mt-2 space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--bg-primary)' }}></div>
            <span>--bg-primary</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ backgroundColor: 'var(--accent)' }}></div>
            <span>--accent</span>
          </div>
        </div>
      </div>
    </div>
  );
}