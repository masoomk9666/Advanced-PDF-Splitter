'use client';

import { useState, useEffect } from 'react';

export default function SettingsPanel({ pageCount, onSplit, isSplitting, progress }) {
  const [settings, setSettings] = useState({
    splitMode: 'single',
    pageRange: '',
    interval: 2,
    outputPrefix: 'split-part',
  });

  const [customSplits, setCustomSplits] = useState([]);

  useEffect(() => {
    if (pageCount) {
      // Initialize custom splits based on interval
      const initialSplits = [];
      for (let i = 0; i < pageCount; i += settings.interval) {
        const from = i + 1;
        const to = Math.min(i + settings.interval, pageCount);
        initialSplits.push({ from, to });
      }
      setCustomSplits(initialSplits);
    }
  }, [pageCount, settings.interval]);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const addCustomSplit = () => {
    const lastSplit = customSplits[customSplits.length - 1];
    const newFrom = lastSplit ? lastSplit.to + 1 : 1;
    
    if (newFrom > pageCount) return;
    
    const newSplit = {
      from: newFrom,
      to: Math.min(newFrom + settings.interval - 1, pageCount)
    };
    
    setCustomSplits(prev => [...prev, newSplit]);
  };

  const removeCustomSplit = (index) => {
    setCustomSplits(prev => prev.filter((_, i) => i !== index));
  };

  const updateCustomSplit = (index, field, value) => {
    setCustomSplits(prev => {
      const newSplits = [...prev];
      const split = { ...newSplits[index] };
      
      value = parseInt(value) || 1;
      
      if (field === 'from') {
        split.from = Math.max(1, Math.min(value, split.to || pageCount));
        // Adjust next splits if needed
        for (let i = index + 1; i < newSplits.length; i++) {
          if (newSplits[i].from < split.to + 1) {
            newSplits[i].from = split.to + 1;
            if (newSplits[i].to < newSplits[i].from) {
              newSplits[i].to = newSplits[i].from;
            }
          }
        }
      } else if (field === 'to') {
        split.to = Math.min(pageCount, Math.max(value, split.from || 1));
        // Adjust next splits if needed
        for (let i = index + 1; i < newSplits.length; i++) {
          if (newSplits[i].from < split.to + 1) {
            newSplits[i].from = split.to + 1;
            if (newSplits[i].to < newSplits[i].from) {
              newSplits[i].to = newSplits[i].from;
            }
          }
        }
      }
      
      newSplits[index] = split;
      return newSplits;
    });
  };

  const handleSplit = () => {
    let splitRanges = [];
    
    switch (settings.splitMode) {
      case 'range':
        splitRanges = parsePageRanges(settings.pageRange, pageCount);
        break;
      case 'single':
        splitRanges = Array.from({ length: pageCount }, (_, i) => [i + 1, i + 1]);
        break;
      case 'custom':
        splitRanges = customSplits.map(split => [split.from, split.to]);
        break;
    }
    
    onSplit({
      ...settings,
      splitRanges
    });
  };

  const parsePageRanges = (rangeInput, maxPages) => {
    if (!rangeInput || rangeInput.trim() === '') {
      return [[1, maxPages]];
    }
    
    const ranges = [];
    const parts = rangeInput.split(',');
    
    for (const part of parts) {
      const bounds = part.split('-').map(num => parseInt(num.trim()));
      
      if (bounds.length === 1) {
        const page = Math.max(1, Math.min(bounds[0], maxPages));
        ranges.push([page, page]);
      } else if (bounds.length === 2) {
        const start = Math.max(1, Math.min(bounds[0], maxPages));
        const end = Math.max(1, Math.min(bounds[1], maxPages));
        ranges.push([Math.min(start, end), Math.max(start, end)]);
      }
    }
    
    return ranges;
  };

  return (
    <div className="glass-card rounded-2xl p-6 mb-10">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800 dark:text-white">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          Split Settings
        </h2>
        <div className="px-4 py-2 bg-gradient-to-r from-[var(--gradient-from)]/10 to-[var(--gradient-to)]/10 text-[var(--accent)] rounded-lg">
          Advanced Options
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Split Mode */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
              Split Mode
            </div>
          </label>
          <select
            value={settings.splitMode}
            onChange={(e) => handleSettingChange('splitMode', e.target.value)}
            className="w-full bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-800 dark:text-white focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none transition-all"
          >
            <option value="single" className="bg-white dark:bg-slate-800">Single Pages</option>
            <option value="range" className="bg-white dark:bg-slate-800">By Page Range</option>
            <option value="custom" className="bg-white dark:bg-slate-800">Custom Intervals</option>
          </select>
        </div>

        {/* Page Range (shown only for range mode) */}
        {settings.splitMode === 'range' && (
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              <div className="flex items-center gap-2 mb-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Page Ranges
              </div>
            </label>
            <input
              type="text"
              value={settings.pageRange}
              onChange={(e) => handleSettingChange('pageRange', e.target.value)}
              className="w-full bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-800 dark:text-white focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none transition-all"
              placeholder="e.g., 1-3,5,7-9"
            />
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Example: 1-5,8,10-12 (Max: {pageCount})
            </p>
          </div>
        )}

        {/* Interval (shown only for custom mode) */}
        {settings.splitMode === 'custom' && (
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  Pages per Split
                </div>
                <span className="text-[var(--accent)] font-semibold">{settings.interval}</span>
              </div>
            </label>
            <input
              type="range"
              min="1"
              max={Math.min(20, pageCount)}
              value={settings.interval}
              onChange={(e) => handleSettingChange('interval', parseInt(e.target.value))}
              className="w-full h-2 bg-gray-300 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[var(--accent)]"
            />
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400">
              <span>1 page</span>
              <span>Up to {Math.min(20, pageCount)} pages</span>
            </div>
          </div>
        )}

        {/* Output Prefix */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
            <div className="flex items-center gap-2 mb-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Output Filename Prefix
            </div>
          </label>
          <div className="relative">
            <input
              type="text"
              value={settings.outputPrefix}
              onChange={(e) => handleSettingChange('outputPrefix', e.target.value)}
              className="w-full bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-slate-600 rounded-lg px-4 py-3 text-gray-800 dark:text-white focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none transition-all"
              placeholder="split-part"
            />
            <div className="absolute inset-y-0 right-3 flex items-center text-gray-500 dark:text-gray-400">
              -{1}.pdf
            </div>
          </div>
        </div>
      </div>

      {/* Custom Splits Display (for custom mode) */}
      {settings.splitMode === 'custom' && customSplits.length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-700 dark:text-gray-300">Custom Splits ({customSplits.length})</h3>
            <button
              onClick={addCustomSplit}
              className="px-4 py-2 bg-gradient-to-r from-[var(--gradient-from)]/10 to-[var(--gradient-to)]/10 text-[var(--accent)] rounded-lg hover:from-[var(--gradient-from)]/20 hover:to-[var(--gradient-to)]/20 transition-all flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Split
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customSplits.map((split, index) => (
              <div key={index} className="bg-white/50 dark:bg-slate-800/50 border border-gray-300 dark:border-slate-600 rounded-lg p-4">
                <div className="flex justify-between items-center mb-3">
                  <span className="font-semibold text-gray-700 dark:text-gray-300">Split #{index + 1}</span>
                  {customSplits.length > 1 && (
                    <button
                      onClick={() => removeCustomSplit(index)}
                      className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-300"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
                <div className="space-y-2">
                  <div>
                    <label className="text-xs text-gray-500 dark:text-gray-400">From</label>
                    <input
                      type="number"
                      min="1"
                      max={pageCount}
                      value={split.from}
                      onChange={(e) => updateCustomSplit(index, 'from', e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded text-gray-800 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-gray-500 dark:text-gray-400">To</label>
                    <input
                      type="number"
                      min="1"
                      max={pageCount}
                      value={split.to}
                      onChange={(e) => updateCustomSplit(index, 'to', e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-slate-800 border border-gray-300 dark:border-slate-600 rounded text-gray-800 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Progress Bar */}
      {isSplitting && (
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-700 dark:text-gray-300 mb-2">
            <span>Splitting PDF...</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-2 bg-gray-300 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full gradient-bg rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Split Button */}
      <button
        onClick={handleSplit}
        disabled={!pageCount || isSplitting}
        className="w-full py-4 gradient-bg rounded-xl font-bold text-lg text-white hover:shadow-xl hover:shadow-[var(--gradient-from)]/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
      >
        {isSplitting ? (
          <div className="flex items-center justify-center gap-3">
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Splitting PDF...
          </div>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <span className="relative flex items-center justify-center gap-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
              Split PDF {pageCount ? `(${pageCount} pages)` : ''}
            </span>
          </>
        )}
      </button>
    </div>
  );
}