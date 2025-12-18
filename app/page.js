'use client';

import { useState, useEffect } from 'react';
import Header from './components/Header';
import UploadSection from './components/UploadSection';
import FileInfo from './components/FileInfo';
import SettingsPanel from './components/SettingsPanel';
import ThemeToggle from './components/ThemeToggle';
import LoadingOverlay from './components/LoadingOverlay';
import HowToUse from './components/HowToUse';
import WhyUse from './components/WhyUse';
import Footer from './components/Footer';
import { PDFSplitter } from './utils/pdfSplitter';

export default function Home() {
  const [pdfFile, setPdfFile] = useState(null);
  const [pageCount, setPageCount] = useState(0);
  const [isSplitting, setIsSplitting] = useState(false);
  const [splitProgress, setSplitProgress] = useState(0);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileSelected = async (file) => {
    try {
      setError('');
      setSuccess('');
      
      // Validate file
      if (!file.type.includes('pdf') && !file.name.toLowerCase().endsWith('.pdf')) {
        setError('Please upload a valid PDF file');
        setTimeout(() => setError(''), 3000);
        return;
      }
      
      setPdfFile(file);
      
      // Get page count
      const count = await PDFSplitter.getPageCount(file);
      setPageCount(count);
      
      setSuccess(`PDF loaded successfully: ${count} pages found`);
      setTimeout(() => setSuccess(''), 3000);
      
    } catch (err) {
      console.error('Error loading PDF:', err);
      setError('Failed to read PDF. The file may be corrupted or password protected.');
      setPdfFile(null);
      setPageCount(0);
      setTimeout(() => setError(''), 3000);
    }
  };

  const handleClearFile = () => {
    setPdfFile(null);
    setPageCount(0);
    setSuccess('');
  };

  const handleSplit = async (settings) => {
    if (!pdfFile || !pageCount) {
      setError('Please upload a PDF file first');
      setTimeout(() => setError(''), 3000);
      return;
    }

    setIsSplitting(true);
    setSplitProgress(0);
    setError('');
    setSuccess('');

    try {
      console.log('Starting split with settings:', settings);
      
      await PDFSplitter.splitPDF(pdfFile, settings, (progress) => {
        console.log('Split progress:', progress);
        setSplitProgress(progress);
      });
      
      const splitCount = settings.splitRanges.length;
      setSuccess(`PDF successfully split into ${splitCount} file${splitCount !== 1 ? 's' : ''}!`);
      setTimeout(() => setSuccess(''), 5000);
      
    } catch (err) {
      console.error('Detailed Split Error:', {
        message: err.message,
        stack: err.stack,
        name: err.name
      });
      
      // More specific error messages
      if (err.message.includes('corrupted') || err.message.includes('invalid')) {
        setError('The PDF file may be corrupted. Please try with a different file.');
      } else if (err.message.includes('encrypted')) {
        setError('Cannot split encrypted PDFs. Please remove password protection first.');
      } else if (err.message.includes('memory')) {
        setError('File too large. Try with a smaller PDF.');
      } else {
        setError('Failed to split PDF. Please try again.');
      }
      
      setTimeout(() => setError(''), 5000);
    } finally {
      setIsSplitting(false);
      setSplitProgress(0);
    }
  };

  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  return (
    <div className="min-h-screen transition-colors duration-300">
      {/* Theme Toggle */}
      <ThemeToggle />
      
      {/* Toast Notifications */}
      {error && (
        <div className="fixed top-20 right-4 z-50 bg-red-500/90 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in flex items-center gap-3">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {success && (
        <div className="fixed top-20 right-4 z-50 bg-green-500/90 text-white px-6 py-3 rounded-lg shadow-lg animate-slide-in flex items-center gap-3">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          <span>{success}</span>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <Header />
        
        <div className="max-w-6xl mx-auto">
          <UploadSection onFileSelected={handleFileSelected} />
          <FileInfo 
            file={pdfFile} 
            pageCount={pageCount}
            onClear={handleClearFile}
          />
          <SettingsPanel 
            pageCount={pageCount}
            onSplit={handleSplit}
            isSplitting={isSplitting}
            progress={splitProgress}
          />
        </div>
      </div>

      <HowToUse />
      <WhyUse />
      <Footer />
      <LoadingOverlay isVisible={isSplitting} />
    </div>
  );
}