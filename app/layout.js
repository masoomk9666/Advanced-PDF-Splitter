'use client';

import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from './context/ThemeContext'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Advanced PDF Splitter | Split PDF Documents Online</title>
        <meta name="description" content="Split PDF document into smaller files easily. Use our free Advanced PDF Splitter Online tool now – secure, fast, and easy to use on any device." />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css" />
        
        {/* Script to prevent flash of wrong theme */}
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function() {
              try {
                var theme = localStorage.getItem('theme');
                if (!theme) {
                  theme = 'dark'; // Default to dark
                  localStorage.setItem('theme', 'dark');
                }
                document.documentElement.classList.add(theme);
              } catch (e) {
                console.log('Theme initialization error:', e);
              }
            })();
          `}
        </Script>
      </head>
      <body className={inter.className}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}