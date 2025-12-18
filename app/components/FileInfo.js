'use client';

import { useState, useEffect } from 'react';

export default function FileInfo({ file, pageCount, onClear }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (file) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [file]);

  const formatFileSize = (bytes) => {
    if (!bytes) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (!isVisible) return null;

  return (
    <div className="glass-card rounded-2xl p-6 mb-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-800 dark:text-white truncate max-w-xs">
              {file?.name}
            </h4>
            <div className="flex flex-wrap gap-4 mt-1">
              <span className="text-sm text-gray-600 dark:text-gray-300">
                {formatFileSize(file?.size)}
              </span>
              {pageCount && (
                <span className="text-sm px-3 py-1 bg-gradient-to-r from-[var(--gradient-from)]/10 to-[var(--gradient-to)]/10 rounded-lg text-[var(--accent)] font-semibold">
                  {pageCount} pages
                </span>
              )}
            </div>
          </div>
        </div>
        
        <button
          onClick={onClear}
          className="px-4 py-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-500/20 transition-colors flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Remove File
        </button>
      </div>
      
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-slate-700/50">
        <div className="text-sm text-gray-600 dark:text-gray-300">
          Ready to split! Choose your split options below.
        </div>
      </div>
    </div>
  );
}