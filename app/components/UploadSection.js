'use client';

import { useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function UploadSection({ onFileSelected }) {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const { theme } = useTheme();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) onFileSelected(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileSelected(file);
  };

  return (
    <div
      className={`glass-card border-3 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all duration-300 mb-10 ${
        isDragging 
          ? `border-[var(--accent)] bg-gradient-to-br from-[var(--gradient-from)]/10 to-[var(--gradient-to)]/10 ${
              theme === 'dark' ? 'neon-glow-dark' : 'neon-glow'
            }` 
          : 'border-gray-300/30 dark:border-slate-600/30 hover:border-[var(--accent)]/50'
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        accept=".pdf"
        onChange={handleFileChange}
        className="hidden"
      />
      
      <div className="flex flex-col items-center gap-6">
        <div className={`w-24 h-24 rounded-full gradient-bg flex items-center justify-center transition-transform duration-300 hover:scale-110 ${
          isDragging ? 'animate-pulse-glow' : ''
        }`}>
          <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        </div>
        
        <div>
          <h3 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">
            {isDragging ? 'Drop PDF Here!' : 'Drag & Drop or Click to Upload'}
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Supports PDF files • Secure • 100% free
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            No file size limits • Browser-based processing
          </p>
        </div>
        
        <button className="px-6 py-3 gradient-bg rounded-full font-semibold text-white hover:shadow-lg hover:shadow-[var(--gradient-from)]/30 transition-all duration-300 hover:scale-105">
          Browse PDF File
        </button>
      </div>
    </div>
  );
}