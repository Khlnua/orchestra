'use client';

import Link from 'next/link';
import { instruments } from '@/data/instruments';
import { useLanguage } from '@/contexts/language-context';
import { ArrowRight } from 'lucide-react';

export default function InstrumentsPreview() {
  const { t, language } = useLanguage();

  // Show first 3 instruments as a preview
  const previewInstruments = instruments.slice(0, 3);

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gold mb-6 classic-heading">
            {t('home.instruments.title')}
          </h2>
          <p className="text-xl text-gold-light/90 max-w-4xl mx-auto classic-text leading-relaxed">
            {t('home.instruments.description')}
          </p>
        </div>

        {/* Instruments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {previewInstruments.map((instrument) => (
            <div
              key={instrument.id}
              className="group bg-card border border-gold/20 rounded-lg shadow-2xl overflow-hidden hover:shadow-gold/20 transition-all duration-300 transform hover:-translate-y-2 hover:border-gold/40"
            >
              <div className="relative h-48">
                <img
                  src={instrument.image}
                  alt={language === 'en' ? instrument.nameEn : instrument.nameMn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-bold text-white mb-1">
                    {language === 'en' ? instrument.nameEn : instrument.nameMn}
                  </h3>
                  <p className="text-white/90 text-sm">
                    {language === 'en' ? instrument.nameMn : instrument.nameEn}
                  </p>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-theme mb-2 group-hover:text-burgundy transition-colors duration-200">
                  {language === 'en' ? instrument.nameEn : instrument.nameMn}
                </h3>
                <p className="text-theme/70 mb-4 text-sm">
                  {language === 'en' ? instrument.descriptionEn : instrument.descriptionMn}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-theme/50 capitalize">
                    {t(`instruments.category.${instrument.category.toLowerCase()}`)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/music-instruments"
            className="inline-flex items-center px-8 py-4 bg-burgundy hover:bg-burgundy/90 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            {t('home.instruments.viewAll')}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
}
