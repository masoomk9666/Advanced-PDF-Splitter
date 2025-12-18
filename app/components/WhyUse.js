'use client';

import { useTheme } from '../context/ThemeContext';

export default function WhyUse() {
  const { theme } = useTheme();

  const features = [
    {
      icon: '🚀',
      title: 'Lightning Fast',
      description: 'Split PDFs in seconds with our optimized processing engine.',
      gradient: theme === 'dark' ? 'from-blue-500 to-cyan-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    },
    {
      icon: '🔒',
      title: '100% Secure',
      description: 'Files are processed locally in your browser. No server uploads.',
      gradient: theme === 'dark' ? 'from-green-500 to-emerald-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    },
    {
      icon: '💯',
      title: 'Completely Free',
      description: 'No hidden fees, no watermarks, no subscriptions. Free forever.',
      gradient: theme === 'dark' ? 'from-purple-500 to-pink-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    },
    {
      icon: '🎨',
      title: 'Advanced Options',
      description: 'Multiple split modes, custom ranges, and flexible output naming.',
      gradient: theme === 'dark' ? 'from-orange-500 to-yellow-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    },
    {
      icon: '📱',
      title: 'Mobile Friendly',
      description: 'Works perfectly on smartphones, tablets, and desktop computers.',
      gradient: theme === 'dark' ? 'from-red-500 to-pink-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    },
    {
      icon: '⚡',
      title: 'No Limits',
      description: 'Unlimited splitting, no file size restrictions, no usage caps.',
      gradient: theme === 'dark' ? 'from-indigo-500 to-blue-500' : 'from-[var(--gradient-from)] to-[var(--gradient-to)]'
    }
  ];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white/50 to-transparent dark:from-slate-900/50 dark:to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Why Choose Our PDF Splitter?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            The most powerful, free online tool for all your PDF splitting needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="glass-card rounded-2xl p-6 hover:transform hover:-translate-y-2 transition-all duration-300 group"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-2xl text-white mb-4 group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800 dark:text-white">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">
                Perfect For All Users
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Whether you're a student extracting chapters, a professional dividing reports, 
                or anyone needing to organize PDFs, our splitter provides everything you need.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-blue-500 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Students & Academics</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-purple-500 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Business Professionals</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-green-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-green-500 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Researchers & Writers</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                    <svg className="w-4 h-4 text-orange-500 dark:text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700 dark:text-gray-300">Legal & Medical Fields</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--gradient-from)]/10 to-[var(--gradient-to)]/10 rounded-2xl blur-xl"></div>
              <div className="relative glass-card p-6 rounded-2xl">
                <div className="text-center">
                  <div className="text-6xl mb-4">📊</div>
                  <h4 className="text-2xl font-bold mb-2 text-gray-800 dark:text-white">Trusted by Thousands</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Join our community of satisfied users</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg">
                      <div className="text-2xl font-bold text-[var(--accent)]">30K+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Monthly Users</div>
                    </div>
                    <div className="text-center p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg">
                      <div className="text-2xl font-bold text-[var(--accent)]">1M+</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">PDFs Split</div>
                    </div>
                    <div className="text-center p-3 bg-white/50 dark:bg-slate-800/50 rounded-lg">
                      <div className="text-2xl font-bold text-[var(--accent)]">100%</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Secure</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}