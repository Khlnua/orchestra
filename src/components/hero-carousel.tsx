'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Star, X } from 'lucide-react';
import { heroSlides } from '@/data/hero';
import { useLanguage } from '@/contexts/language-context';
import { cn } from '@/lib/utils';

export default function HeroCarousel() {
  const { t, language } = useLanguage();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const handlePlayVideo = () => {
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setIsVideoModalOpen(false);
  };

  const currentSlideData = heroSlides[currentSlide];

  // Extract YouTube video ID from URL
  const getYouTubeVideoId = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = getYouTubeVideoId(currentSlideData.youtubeUrl);

    return (
    <>
      <section className="relative min-h-screen bg-black" suppressHydrationWarning>
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <div
          className="w-full h-full bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${currentSlideData.image})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-transparent" />
        </div>
      </div>

        {/* Content Container */}
        <div className="relative z-10 flex items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-4xl mx-auto">
            {/* Movie Details - Centered */}
            <div className="text-white space-y-8 text-center">
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 border border-gold/50 bg-gold/10 rounded-full">
                  <h2 className="text-lg sm:text-xl text-gold classic-text font-medium">
                    {t('home.hero.nowPlaying')}
                  </h2>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight classic-heading">
                  {language === 'en' ? currentSlideData.titleEn : currentSlideData.titleMn}
                </h1>
              </div>
              
              <p className="text-xl sm:text-2xl text-gold-light/90 leading-relaxed max-w-4xl mx-auto classic-text">
                {language === 'en' ? currentSlideData.subtitleEn : currentSlideData.subtitleMn}
              </p>
            
              <button
                onClick={handlePlayVideo}
                className="inline-flex items-center justify-center px-10 py-5 bg-gold hover:bg-gold-light text-black font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-2xl classic-text text-lg border-2 border-gold-dark hover:border-gold"
              >
                <Play className="w-7 h-7 mr-4" />
                {t('home.hero.watchOnYoutube')}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 bg-gold/20 hover:bg-gold/40 text-gold p-4 rounded-full transition-all duration-300 hover:scale-110 z-20 border border-gold/30 hover:border-gold"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 bg-gold/20 hover:bg-gold/40 text-gold p-4 rounded-full transition-all duration-300 hover:scale-110 z-20 border border-gold/30 hover:border-gold"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-4 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                'w-4 h-4 rounded-full transition-all duration-300 hover:scale-125 border-2',
                index === currentSlide
                  ? 'bg-gold border-gold scale-125'
                  : 'bg-transparent border-gold/50 hover:border-gold hover:bg-gold/20'
              )}
            />
          ))}
        </div>
      </section>

      {/* Video Modal */}
      {isVideoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={closeVideoModal}
          />
          
          {/* Modal Content */}
          <div className="relative w-full max-w-4xl mx-auto">
            {/* Close Button */}
            <button
              onClick={closeVideoModal}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors duration-200 z-10"
            >
              <X className="w-8 h-8" />
            </button>
            
            {/* Video Player */}
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden shadow-2xl">
              {videoId ? (
                <iframe
                  src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
                  title={currentSlideData.titleEn}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  <p>Video not available</p>
                </div>
              )}
            </div>
            
            {/* Video Info */}
            <div className="mt-4 text-white">
              <h3 className="text-xl font-bold mb-2">
                {language === 'en' ? currentSlideData.titleEn : currentSlideData.titleMn}
              </h3>
              <p className="text-white/80">
                {language === 'en' ? currentSlideData.subtitleEn : currentSlideData.subtitleMn}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
