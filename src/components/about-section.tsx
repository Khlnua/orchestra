'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { aboutImages } from '@/data/about-images';
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';

export default function AboutSection() {
  const { t } = useLanguage();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % aboutImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % aboutImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + aboutImages.length) % aboutImages.length);
  };

  const {push} = useRouter();

  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" suppressHydrationWarning>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl font-bold text-gold mb-8 classic-heading">
              {t('home.about.title')}
            </h2>
            <p className="text-xl text-gold-light/90 mb-10 leading-relaxed classic-text">
              {t('home.about.description')}
            </p>
            <button onClick={() => push('/about')} className="inline-flex items-center justify-center px-10 py-4 bg-gold hover:bg-gold-light text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg classic-text text-lg border-2 border-gold-dark hover:border-gold">
              {t('home.about.readMore')}
            </button>
          </div>

          {/* Image Carousel */}
          <div className="relative">
            <div className="relative h-80 rounded-lg overflow-hidden">
              {aboutImages.map((image, index) => (
                <div
                  key={image.id}
                  className={cn(
                    'absolute inset-0 transition-opacity duration-1000 ease-in-out',
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  )}
                >
                  <img
                    src={image.image}
                    alt={image.altEn}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
              ))}
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prevImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {aboutImages.slice(0, 10).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={cn(
                    'w-2 h-2 rounded-full transition-colors duration-200',
                    index === currentImageIndex
                      ? 'bg-white'
                      : 'bg-white/50 hover:bg-white/75'
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
