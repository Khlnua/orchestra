'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/language-context';
import { Globe, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export default function Header() {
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
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-gold/20 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 bg-gold rounded-full flex items-center justify-center group-hover:bg-gold-light transition-colors duration-300">
              <span className="text-black font-bold text-lg classic-heading">МО</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-gold classic-heading group-hover:text-gold-light transition-colors duration-300">
                Mongolian Orchestra
              </span>
              <span className="text-sm text-gold-light/80 classic-text">
                National Heritage
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-10">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-white hover:text-gold transition-colors duration-300 classic-text text-lg relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300"></span>
              </Link>
            ))}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Language Switch */}
            <button
              onClick={toggleLanguage}
              className="p-3 text-white hover:text-gold transition-colors duration-300 flex items-center space-x-2 border border-gold/30 hover:border-gold rounded-lg group"
              title={t('common.languageSwitch')}
            >
              <Globe className="w-5 h-5 group-hover:scale-110 transition-transform duration-300" />
              <span className="text-sm font-medium classic-text">{language.toUpperCase()}</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-3 text-white hover:text-gold transition-colors duration-300 border border-gold/30 hover:border-gold rounded-lg"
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
            <div className="px-4 pt-4 pb-6 space-y-3 bg-black border-t border-gold/20">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="block px-4 py-3 text-white hover:text-gold transition-colors duration-300 classic-text text-lg border-l-2 border-transparent hover:border-gold"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-gold/20">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center space-x-3 text-white hover:text-gold transition-colors duration-300 px-4 py-3 classic-text"
                >
                  <Globe className="w-5 h-5" />
                  <span>{t('common.languageSwitch')} ({language.toUpperCase()})</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
