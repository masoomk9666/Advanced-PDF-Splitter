'use client';

import { useTheme } from '../context/ThemeContext';

export default function HowToUse() {
  const { theme } = useTheme();

  const steps = [
    {
      number: 1,
      icon: '📁',
      title: 'Upload PDF',
      description: 'Drag & drop or click to upload your PDF file. Our tool supports all PDF formats.',
      color: theme === 'dark' ? 'from-blue-500 to-cyan-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    },
    {
      number: 2,
      icon: '⚙️',
      title: 'Choose Split Method',
      description: 'Select how you want to split: single pages, by range, or custom intervals.',
      color: theme === 'dark' ? 'from-purple-500 to-pink-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    },
    {
      number: 3,
      icon: '🔪',
      title: 'Split & Download',
      description: 'Click split to divide your PDF. Download individual files instantly.',
      color: theme === 'dark' ? 'from-green-500 to-emerald-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    }
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            How to Split PDFs in 3 Easy Steps
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Divide large PDF documents into smaller, manageable files with our free online tool
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-8 hover:transform hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-2xl text-white`}>
                  {step.icon}
                </div>
                <div className="text-4xl font-bold text-gray-400">0{step.number}</div>
              </div>
              
              <h3 className="text-2xl font-bold mb-3 text-gray-800 dark:text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[var(--gradient-from)] group-hover:to-[var(--gradient-to)] group-hover:bg-clip-text">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-8">
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3 text-gray-800 dark:text-white">
            <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            Tips for Best Results
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4 p-4 bg-white/50 dark:bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500 dark:text-green-400 flex-shrink-0">
                ✓
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-800 dark:text-white">Check Page Count</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Verify the total pages before splitting to plan your ranges accurately.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-white/50 dark:bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500 dark:text-blue-400 flex-shrink-0">
                📄
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-800 dark:text-white">Use Range Format</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">For complex splits, use "1-5,8,10-12" format to select specific pages.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-white/50 dark:bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-500 dark:text-purple-400 flex-shrink-0">
                🔒
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-800 dark:text-white">Privacy Guaranteed</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">All processing happens in your browser. Your PDF never leaves your device.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-white/50 dark:bg-slate-800/30 rounded-xl">
              <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-500 dark:text-orange-400 flex-shrink-0">
                ⚡
              </div>
              <div>
                <h4 className="font-semibold mb-1 text-gray-800 dark:text-white">Large Files Supported</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Split PDFs up to hundreds of MB without any limitations or delays.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}