'use client';

import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <span className="text-xl font-bold text-gray-900">
                AI Face Swap
              </span>
            </div>
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#how-it-works"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              How it Works
            </a>
            <a
              href="#why-choose-us"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              Why Choose Us?
            </a>
            <a
              href="#ai-tools"
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              AI Tools
            </a>
          </nav>

          {/* Auth Buttons - Desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-600 hover:text-gray-900 transition-colors">
              Sign In
            </button>
            <button className="btn-primary">Try Free</button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <a
                href="#how-it-works"
                className="block px-3 py-2 text-gray-600 hover:text-gray-900"
              >
                How it Works
              </a>
              <a
                href="#why-choose-us"
                className="block px-3 py-2 text-gray-600 hover:text-gray-900"
              >
                Why Choose Us?
              </a>
              <a
                href="#ai-tools"
                className="block px-3 py-2 text-gray-600 hover:text-gray-900"
              >
                AI Tools
              </a>
              <div className="pt-4 space-y-2">
                <button className="block w-full text-left px-3 py-2 text-gray-600 hover:text-gray-900">
                  Sign In
                </button>
                <button className="block w-full btn-primary text-center">
                  Try Free
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
