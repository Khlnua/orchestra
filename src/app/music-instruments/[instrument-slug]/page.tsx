'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import { instruments } from '@/data/instruments';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { use } from 'react';

interface InstrumentPageProps {
  params: Promise<{
    'instrument-slug': string;
  }>;
}

export default function InstrumentPage({ params }: InstrumentPageProps) {
  const { t, language } = useLanguage();
  const resolvedParams = use(params);
  const instrument = instruments.find(instr => instr.slug === resolvedParams['instrument-slug']);

  if (!instrument) {
    notFound();
  }

  // Get related instruments (excluding current one)
  const relatedInstruments = instruments
    .filter(instr => instr.id !== instrument.id)
    .slice(0, 4);

  return (
    <div className="py-16 bg-theme">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/music-instruments"
          className="inline-flex items-center text-burgundy hover:text-burgundy/80 mb-8 transition-colors duration-200"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t('instruments.backToInstruments')}
        </Link>

        {/* Instrument Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image */}
          <div className="relative">
            <img
              src={instrument.image}
              alt={instrument.nameEn}
              className="w-full h-96 lg:h-[500px] object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Content */}
          <div>
            <h1 className="text-4xl font-bold text-theme mb-4">
              {language === 'en' ? instrument.nameEn : instrument.nameMn}
            </h1>
            <h2 className="text-2xl text-theme/70 mb-6">
              {language === 'en' ? instrument.nameMn : instrument.nameEn}
            </h2>
            <p className="text-lg text-theme/70 mb-8 leading-relaxed">
              {language === 'en' ? instrument.descriptionEn : instrument.descriptionMn}
            </p>
            <div className="flex items-center space-x-4">
              <span className="px-4 py-2 bg-burgundy text-white rounded-full text-sm font-semibold capitalize">
                {t(`instruments.category.${instrument.category.toLowerCase()}`)}
              </span>
            </div>
          </div>
        </div>

        {/* Instrument Details */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Overview */}
          {/* <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-theme mb-4">
              {t('instruments.overview')}
            </h3>
            <p className="text-theme/70 leading-relaxed">
              {language === 'en' ? instrument.overviewEn : instrument.overviewMn}
            </p>
          </div> */}

          {/* Unique Features */}
          {/* <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-theme mb-4">
              {t('instruments.uniqueFeatures')}
            </h3>
            <p className="text-theme/70 leading-relaxed">
              {language === 'en' ? instrument.uniqueFeaturesEn : instrument.uniqueFeaturesMn}
            </p>
          </div> */}

          {/* Origin & History */}
          {/* <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-theme mb-4">
              {t('instruments.originHistory')}
            </h3>
            <p className="text-theme/70 leading-relaxed">
              {language === 'en' ? instrument.originHistoryEn : instrument.originHistoryMn}
            </p>
          </div> */}
        </div>

        {/* Related Instruments */}
        <div className="border-t border-card pt-16">
          <h3 className="text-3xl font-bold text-theme mb-8 text-center">
            {t('instruments.relatedInstruments')}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedInstruments.map((relatedInstrument) => (
              <Link
                key={relatedInstrument.id}
                href={`/music-instruments/${relatedInstrument.slug}`}
                className="group bg-card border-card rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-48">
                  <img
                    src={relatedInstrument.image}
                    alt={relatedInstrument.nameEn}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4 text-center">
                  <h4 className="text-lg font-bold text-theme mb-1 group-hover:text-burgundy transition-colors duration-200">
                    {language === 'en' ? relatedInstrument.nameEn : relatedInstrument.nameMn}
                  </h4>
                  <p className="text-sm text-theme/70">
                    {language === 'en' ? relatedInstrument.nameMn : relatedInstrument.nameEn}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
