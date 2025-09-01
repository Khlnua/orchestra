'use client';

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer className="bg-card text-theme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" suppressHydrationWarning>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-burgundy rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">МО</span>
              </div>
              <span className="text-xl font-bold text-theme">
                {language === 'en' ? 'Mongolian Orchestra' : 'Монгол Оркестр'}
              </span>
            </div>
            <p className="text-theme/70 mb-6">
              {t('footer.description')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-theme">{t('footer.quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                                  <Link href="/" className="text-theme/70 hover:text-gold transition-colors duration-200">
                  {t('navigation.home')}
                </Link>
              </li>
              <li>
                                  <Link href="/music-instruments" className="text-theme/70 hover:text-gold transition-colors duration-200">
                  {t('navigation.instruments')}
                </Link>
              </li>
              <li>
                                  <Link href="/concerts" className="text-theme/70 hover:text-gold transition-colors duration-200">
                  {t('navigation.concerts')}
                </Link>
              </li>
              <li>
                                  <Link href="/about" className="text-theme/70 hover:text-gold transition-colors duration-200">
                  {t('navigation.about')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-theme">{t('footer.contact')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-theme/70">
                <MapPin className="w-5 h-5 mr-3 text-gold" />
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex items-center text-theme/70">
                <Phone className="w-5 h-5 mr-3 text-gold" />
                <span>{t('footer.phone')}</span>
              </li>
              <li className="flex items-center text-theme/70">
                <Mail className="w-5 h-5 mr-3 text-gold" />
                <span>{t('footer.email')}</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-theme">{t('footer.socialMedia')}</h3>
            <div className="flex space-x-4">
                              <a
                  href="#"
                  className="text-theme/70 hover:text-gold transition-colors duration-200"
                  aria-label="Facebook"
                >
                  <Facebook className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-theme/70 hover:text-gold transition-colors duration-200"
                  aria-label="Twitter"
                >
                  <Twitter className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-theme/70 hover:text-gold transition-colors duration-200"
                  aria-label="Instagram"
                >
                  <Instagram className="w-6 h-6" />
                </a>
                <a
                  href="#"
                  className="text-theme/70 hover:text-gold transition-colors duration-200"
                  aria-label="YouTube"
                >
                  <Youtube className="w-6 h-6" />
                </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-card mt-8 pt-8 text-center">
          <p className="text-theme/70">
            {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
