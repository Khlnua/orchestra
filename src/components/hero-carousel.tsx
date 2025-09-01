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
                          <div className="text-white space-y-6 text-center">
                <div className="space-y-4">
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gold">
                    {t('home.hero.nowPlaying')}
                  </h2>
                  <h1 className="text-3xl sm:text-4xl lg:text-6xl font-bold leading-tight">
                    {language === 'en' ? currentSlideData.titleEn : currentSlideData.titleMn}
                  </h1>
                  {/* <div className="flex items-center justify-center space-x-2">
                    <Star className="w-6 h-6 text-yellow-400 fill-current" />
                    <span className="text-xl font-semibold">{currentSlideData.rating} / 10</span>
                    <span className="text-white/60 text-lg">•</span>
                    <span className="text-white/60 text-lg">{currentSlideData.duration}</span>
                  </div> */}
                </div>
                
                <p className="text-lg sm:text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
                  {language === 'en' ? currentSlideData.subtitleEn : currentSlideData.subtitleMn}
                </p>
              
              <button
                onClick={handlePlayVideo}
                className="inline-flex items-center justify-center px-8 py-4 bg-burgundy hover:bg-burgundy/90 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
              >
                <Play className="w-6 h-6 mr-3" />
                {t('home.hero.watchOnYoutube')}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 z-20"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all duration-300 hover:scale-110 z-20"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-20">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                'w-3 h-3 rounded-full transition-all duration-300 hover:scale-125',
                index === currentSlide
                  ? 'bg-gold scale-125'
                  : 'bg-white/50 hover:bg-white/75'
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
