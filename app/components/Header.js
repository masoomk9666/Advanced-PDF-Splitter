'use client';

import { useTheme } from '../context/ThemeContext';

export default function Header() {
  const { theme } = useTheme();

  return (
    <header className="text-center mb-10">
      <div className="inline-block mb-4">
        <div className={`w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center shadow-lg animate-float ${theme === 'dark' ? 'neon-glow-dark' : 'neon-glow'}`}>
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </div>
      </div>
      
      <h4 className="text-lg font-semibold mb-2 gradient-text">Engineer Saad Tool</h4>
      <h1 className="text-4xl md:text-5xl font-bold mb-3 gradient-text">
        Advanced PDF Splitter Online | Split PDF Document
      </h1>
      <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
        Split PDF document into smaller files easily. Use our free Advanced PDF Splitter Online tool now – secure, fast, and easy to use on any device.
      </p>
    </header>
  );
}