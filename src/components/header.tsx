'use client';

import Link from 'next/link';
import { useTheme } from '@/contexts/theme-context';
import { useLanguage } from '@/contexts/language-context';
import { Moon, Sun, Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: t('navigation.home'), href: '/' },
    { name: t('navigation.instruments'), href: '/music-instruments' },
    { name: t('navigation.concerts'), href: '/concerts' },
    { name: t('navigation.about'), href: '/about' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'mn' : 'en');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-burgundy rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">МО</span>
            </div>
            <span className="text-xl font-bold text-theme">
              Mongolian Orchestra
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-theme hover:text-burgundy transition-colors duration-200"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switch */}
            <button
              onClick={toggleLanguage}
              className="p-2 text-theme hover:text-burgundy transition-colors duration-200 flex items-center space-x-1"
              title={t('common.languageSwitch')}
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm font-medium">{language.toUpperCase()}</span>
            </button>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-theme hover:text-burgundy transition-colors duration-200"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-theme hover:text-burgundy transition-colors duration-200"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-card border-t border-card">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-theme hover:text-burgundy transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex items-center justify-between px-3 py-2">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center space-x-2 text-theme hover:text-burgundy transition-colors duration-200"
                >
                  <Globe className="w-5 h-5" />
                  <span>{t('common.languageSwitch')} ({language.toUpperCase()})</span>
                </button>
                <button
                  onClick={toggleTheme}
                  className="flex items-center space-x-2 text-theme hover:text-burgundy transition-colors duration-200"
                >
                  {theme === 'light' ? (
                    <>
                      <Moon className="w-5 h-5" />
                      <span>{t('common.darkMode')}</span>
                    </>
                  ) : (
                    <>
                      <Sun className="w-5 h-5" />
                      <span>{t('common.lightMode')}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
