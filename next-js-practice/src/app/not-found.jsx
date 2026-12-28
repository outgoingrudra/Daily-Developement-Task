"use client"

import React, { useState, useMemo } from 'react';
import {
  Search,
  Home,
  ArrowLeft,
  BookOpen,
  LifeBuoy,
  LayoutDashboard,
  Activity,
  Sun,
  Moon,
  Compass,
  ExternalLink,
  X,
  CheckCircle2,
  Sparkles,
  FileQuestion
} from 'lucide-react';

// Mock directory of pages for the dynamic search filter
const DIRECTORY_PAGES = [
  { id: 1, title: 'Dashboard Overview', category: 'App', path: '/dashboard', description: 'Monitor your analytics, metrics, and recent activity.' },
  { id: 2, title: 'Documentation', category: 'Resources', path: '/docs', description: 'Guides, API references, and integration tutorials.' },
  { id: 3, title: 'System Status', category: 'Support', path: '/status', description: 'Real-time uptime and incident reports for all services.' },
  { id: 4, title: 'Contact Support', category: 'Support', path: '/support', description: 'Get help from our engineering and customer success team.' },
  { id: 5, title: 'Account Settings', category: 'App', path: '/settings', description: 'Manage your profile, security, and notification preferences.' },
  { id: 6, title: 'Billing & Subscriptions', category: 'App', path: '/billing', description: 'View invoices, update payment methods, or change plans.' },
  { id: 7, title: 'Release Notes', category: 'Resources', path: '/changelog', description: 'See what is new and improved in our latest updates.' },
  { id: 8, title: 'Community Forum', category: 'Resources', path: '/community', description: 'Connect with other developers and share your projects.' },
];

// Quick link cards configuration
const QUICK_LINKS = [
  {
    title: 'Documentation',
    description: 'Learn how to integrate and build with our tools.',
    icon: BookOpen,
    href: '#docs',
    accent: 'text-indigo-500 dark:text-indigo-400',
    bgAccent: 'bg-indigo-500/10 dark:bg-indigo-400/10',
  },
  {
    title: 'Support Center',
    description: 'Browse FAQs or reach out to our team 24/7.',
    icon: LifeBuoy,
    href: '#support',
    accent: 'text-emerald-500 dark:text-emerald-400',
    bgAccent: 'bg-emerald-500/10 dark:bg-emerald-400/10',
  },
  {
    title: 'Dashboard',
    description: 'Jump right back into your active workspace.',
    icon: LayoutDashboard,
    href: '#dashboard',
    accent: 'text-violet-500 dark:text-violet-400',
    bgAccent: 'bg-violet-500/10 dark:bg-violet-400/10',
  },
  {
    title: 'System Status',
    description: 'Check live operational health and uptime.',
    icon: Activity,
    href: '#status',
    accent: 'text-amber-500 dark:text-amber-400',
    bgAccent: 'bg-amber-500/10 dark:bg-amber-400/10',
  },
];

export default function App() {
  // Default to dark mode for a sleek modern aesthetic
  const [isDark, setIsDark] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Show a non-intrusive toast notification instead of alert()
  const triggerToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  // Dynamically filter pages based on user search input
  const filteredResults = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    return DIRECTORY_PAGES.filter(
      (page) =>
        page.title.toLowerCase().includes(query) ||
        page.category.toLowerCase().includes(query) ||
        page.description.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  // Action button handlers
  const handleGoBack = () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      triggerToast('No previous page in history — redirecting simulated.');
    }
  };

  const handleGoHome = () => {
    triggerToast('Navigating back to Home...');
  };

  return (
    <div className={isDark ? 'dark' : ''}>
      {/* Custom inline keyframes for smooth floating animation & dot grid */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulseSlow 8s ease-in-out infinite;
        }
        .dot-grid-light {
          background-image: radial-gradient(#cbd5e1 1px, transparent 1px);
          background-size: 24px 24px;
        }
        .dot-grid-dark {
          background-image: radial-gradient(rgba(148, 163, 184, 0.15) 1px, transparent 1px);
          background-size: 24px 24px;
        }
      `}</style>

      <div
        className={`relative min-h-screen w-full overflow-x-hidden flex flex-col justify-between transition-colors duration-300 ${
          isDark
            ? 'bg-slate-950 text-slate-100 dot-grid-dark'
            : 'bg-slate-50 text-slate-900 dot-grid-light'
        }`}
      >
        {/* Ambient Glowing Background Gradients */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div
            className={`absolute -top-32 left-1/2 -translate-x-1/2 w-[36rem] sm:w-[54rem] h-[28rem] rounded-full blur-[120px] animate-pulse-slow ${
              isDark
                ? 'bg-gradient-to-tr from-indigo-600/30 via-violet-600/20 to-cyan-500/20'
                : 'bg-gradient-to-tr from-indigo-300/40 via-purple-200/40 to-sky-200/40'
            }`}
          />
          <div
            className={`absolute bottom-0 right-0 w-[24rem] h-[24rem] rounded-full blur-[100px] ${
              isDark ? 'bg-indigo-900/20' : 'bg-indigo-200/30'
            }`}
          />
        </div>

        {/* Top Header Bar */}
        <header className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between">
          <button
            onClick={handleGoHome}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Compass className="w-5 h-5" />
            </div>
            <span className="font-semibold tracking-tight text-lg">
              Wayfinder
            </span>
          </button>

          {/* Dark / Light Theme Toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle dark and light theme"
            className={`p-2.5 rounded-xl border transition-all duration-200 flex items-center gap-2 text-sm font-medium shadow-sm ${
              isDark
                ? 'bg-slate-900/80 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                : 'bg-white/90 border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            {isDark ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-indigo-600" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>
        </header>

        {/* Main Centered Content */}
        <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10 sm:py-16 w-full max-w-4xl mx-auto text-center">
          {/* Status Badge */}
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium border mb-6 backdrop-blur-md ${
              isDark
                ? 'bg-indigo-500/10 border-indigo-400/20 text-indigo-300'
                : 'bg-indigo-50 border-indigo-200 text-indigo-700'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Error Code: 404</span>
          </div>

          {/* Stylized Floating 404 Graphic Typography */}
          <div className="relative select-none animate-float mb-4">
            <h1 className="text-[6.5rem] sm:text-[9.5rem] md:text-[11rem] font-black leading-none tracking-tighter bg-clip-text text-transparent bg-gradient-to-br from-indigo-500 via-violet-500 to-cyan-400 drop-shadow-sm">
              404
            </h1>
            <div
              className={`absolute inset-x-0 -bottom-2 h-6 blur-xl rounded-full mx-auto w-2/3 ${
                isDark ? 'bg-indigo-500/25' : 'bg-indigo-400/20'
              }`}
            />
          </div>

          {/* Friendly & Witty Error Heading */}
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-3 sm:mb-4">
            Looks like you’ve wandered off the map
          </h2>

          {/* Clear Subtext */}
          <p
            className={`text-sm sm:text-base md:text-lg max-w-xl mx-auto mb-8 leading-relaxed ${
              isDark ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            The page you’re looking for might have been moved, renamed, deleted,
            or perhaps it never existed in the first place.
          </p>

          {/* Functional Dynamic Search Bar */}
          <div className="relative w-full max-w-lg mx-auto mb-8 text-left">
            <div
              className={`flex items-center rounded-2xl border px-4 py-3 backdrop-blur-md transition-all duration-200 shadow-lg ${
                isDark
                  ? 'bg-slate-900/90 border-slate-800 shadow-black/20'
                  : 'bg-white/95 border-slate-200 shadow-slate-200/60'
              } ${
                isSearchFocused
                  ? 'ring-2 ring-indigo-500/50 border-indigo-500'
                  : ''
              }`}
            >
              <Search
                className={`w-5 h-5 shrink-0 mr-3 ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 180)}
                placeholder="Search pages, docs, support, dashboard..."
                className={`w-full bg-transparent text-sm sm:text-base focus:outline-none ${
                  isDark
                    ? 'text-slate-100 placeholder:text-slate-500'
                    : 'text-slate-900 placeholder:text-slate-400'
                }`}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className={`p-1 rounded-lg transition-colors ${
                    isDark
                      ? 'text-slate-400 hover:text-white hover:bg-slate-800'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Dynamic Search Results Dropdown */}
            {searchQuery.trim().length > 0 && (
              <div
                className={`absolute left-0 right-0 mt-2 rounded-2xl border overflow-hidden shadow-2xl z-30 backdrop-blur-xl transition-all ${
                  isDark
                    ? 'bg-slate-900/95 border-slate-800'
                    : 'bg-white/95 border-slate-200'
                }`}
              >
                {filteredResults.length > 0 ? (
                  <ul className="divide-y divide-slate-200/10 max-h-72 overflow-y-auto">
                    {filteredResults.map((page) => (
                      <li key={page.id}>
                        <button
                          onClick={() =>
                            triggerToast(`Opening "${page.title}" (${page.path})`)
                          }
                          className={`w-full px-4 py-3 text-left flex items-center justify-between gap-3 transition-colors ${
                            isDark
                              ? 'hover:bg-slate-800/80'
                              : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm truncate">
                                {page.title}
                              </span>
                              <span
                                className={`text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                  isDark
                                    ? 'bg-indigo-500/20 text-indigo-300'
                                    : 'bg-indigo-100 text-indigo-700'
                                }`}
                              >
                                {page.category}
                              </span>
                            </div>
                            <p
                              className={`text-xs truncate mt-0.5 ${
                                isDark ? 'text-slate-400' : 'text-slate-500'
                              }`}
                            >
                              {page.description}
                            </p>
                          </div>
                          <ExternalLink
                            className={`w-4 h-4 shrink-0 ${
                              isDark ? 'text-slate-500' : 'text-slate-400'
                            }`}
                          />
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="px-4 py-6 text-center flex flex-col items-center">
                    <FileQuestion
                      className={`w-8 h-8 mb-2 ${
                        isDark ? 'text-slate-600' : 'text-slate-400'
                      }`}
                    />
                    <p className="text-sm font-medium">No matching pages found</p>
                    <p
                      className={`text-xs mt-1 ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      Try searching for &ldquo;Docs&rdquo;, &ldquo;Support&rdquo;, or &ldquo;Dashboard&rdquo;.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto mb-14">
            <button
              onClick={handleGoBack}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm sm:text-base border transition-all duration-200 hover:-translate-y-0.5 ${
                isDark
                  ? 'bg-slate-900/80 border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-600'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50 hover:border-slate-400 shadow-sm'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
            <button
              onClick={handleGoHome}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-medium text-sm sm:text-base bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/25 transition-all duration-200 hover:-translate-y-0.5"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </button>
          </div>

          {/* Helpful Quick Links Grid */}
          <div className="w-full">
            <p
              className={`text-xs font-semibold uppercase tracking-widest mb-5 ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              Or jump to a helpful destination
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
              {QUICK_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <button
                    key={link.title}
                    onClick={() => triggerToast(`Navigating to ${link.title}...`)}
                    className={`group p-4 rounded-2xl border backdrop-blur-md transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between ${
                      isDark
                        ? 'bg-slate-900/60 border-slate-800/80 hover:border-indigo-500/50 hover:bg-slate-900'
                        : 'bg-white/80 border-slate-200 hover:border-indigo-300 hover:bg-white shadow-sm hover:shadow-md'
                    }`}
                  >
                    <div>
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110 ${link.bgAccent}`}
                      >
                        <Icon className={`w-5 h-5 ${link.accent}`} />
                      </div>
                      <h3 className="font-semibold text-sm mb-1 flex items-center justify-between">
                        {link.title}
                        <ExternalLink
                          className={`w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0 ${
                            isDark ? 'text-slate-400' : 'text-slate-500'
                          }`}
                        />
                      </h3>
                      <p
                        className={`text-xs leading-relaxed ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}
                      >
                        {link.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </main>

        {/* Minimal Footer */}
        <footer
          className={`relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 text-center text-xs border-t ${
            isDark
              ? 'border-slate-800/60 text-slate-500'
              : 'border-slate-200/80 text-slate-500'
          }`}
        >
          <p>
            © {new Date().getFullYear()} Wayfinder Inc. If you believe this is a
            mistake, please contact support.
          </p>
        </footer>

        {/* Non-intrusive Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 text-white text-sm font-medium shadow-xl border border-slate-700/60 flex items-center gap-2 animate-fade-in">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}