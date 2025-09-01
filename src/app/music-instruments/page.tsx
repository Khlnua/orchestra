'use client';

import Link from 'next/link';
import { instruments } from '@/data/instruments';
import { useLanguage } from '@/contexts/language-context';

export default function InstrumentsPage() {
  const { t, language } = useLanguage();

  return (
    <div className="py-16 bg-theme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-theme mb-4">
            {t('instruments.title')}
          </h1>
                      <p className="text-xl text-theme/70 max-w-3xl mx-auto">
            {t('instruments.description')}
          </p>
        </div>

        {/* Instruments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instruments.map((instrument) => (
            <Link
              key={instrument.id}
              href={`/music-instruments/${instrument.slug}`}
              className="group bg-card border-card rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="relative h-64">
                <img
                  src={instrument.image}
                  alt={instrument.nameEn}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-bold text-white mb-2">
                    {language === 'en' ? instrument.nameEn : instrument.nameMn}
                  </h3>
                  <p className="text-white/90 text-sm">
                    {language === 'en' ? instrument.nameMn : instrument.nameEn}
                  </p>
                </div>
              </div>
              <div className="p-6">
                                <h3 className="text-xl font-bold text-theme mb-2 group-hover:text-burgundy transition-colors duration-200">
                  {language === 'en' ? instrument.nameEn : instrument.nameMn}
                </h3>
                <p className="text-theme/70 mb-4">
                  {language === 'en' ? instrument.descriptionEn : instrument.descriptionMn}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-theme/50 capitalize">
                    {t(`instruments.category.${instrument.category.toLowerCase()}`)}
                  </span>
                  <span className="text-burgundy font-semibold">
                    {t('instruments.learnMore')} →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
