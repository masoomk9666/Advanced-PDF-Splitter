'use client';

import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer className="glass-card rounded-t-2xl mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <span className="text-xl font-bold text-gray-800 dark:text-white">Engineer Saad Tools</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Free online tools for all your needs. Fast, secure, and 100% free.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">Home</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">How to Use</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">FAQ</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Tools</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">PDF Splitter</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">PDF Merger</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">PDF Compressor</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">PDF Converter</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-[var(--accent)] transition-colors">Disclaimer</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-300 dark:border-slate-700 pt-8 text-center">
          <p className="text-gray-500 dark:text-gray-500">
            © {new Date().getFullYear()} TCU Tools. All rights reserved. 
            This tool processes files locally in your browser for maximum privacy.
          </p>
        </div>
      </div>
    </footer>
  );
}