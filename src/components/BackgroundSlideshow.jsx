import React, { useState, useEffect } from 'react';
import { MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function BackgroundSlideshow() {
  const slides = siteConfig.backgroundSlides || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedSlides, setFailedSlides] = useState({});
  const [hideBadgeNearFooter, setHideBadgeNearFooter] = useState(false);

  // Cycle every 6 seconds with smooth 1.5s CSS crossfade
  useEffect(() => {
    if (slides.length <= 1) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides.length]);

  // Preload the next image in sequence
  useEffect(() => {
    if (slides.length <= 1) return;
    const nextIdx = (activeIndex + 1) % slides.length;
    const nextSlide = slides[nextIdx];
    if (nextSlide?.image) {
      const img = new Image();
      img.src = nextSlide.image;
    }
  }, [activeIndex, slides]);

  // Hide photo badge when footer is on screen
  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideBadgeNearFooter(entry.isIntersecting);
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const handleImageError = (id) => {
    setFailedSlides((prev) => ({ ...prev, [id]: true }));
  };

  if (slides.length === 0) return null;

  const activeSlide = slides[activeIndex];

  return (
    <>
      {/* Full-Screen Fixed Background Slideshow (100lvh so mobile address bar doesn't jump) */}
      <div
        className="fixed top-0 left-0 right-0 h-[100lvh] z-0 pointer-events-none overflow-hidden bg-[#0F1B2D]"
        aria-hidden="true"
      >
        {slides.map((slide, index) => {
          const isActive = index === activeIndex;
          const src = failedSlides[slide.id] ? slide.fallback : slide.image;

          return (
            <div
              key={slide.id}
              className="absolute inset-0 transition-opacity duration-[1500ms] ease-in-out"
              style={{
                opacity: isActive ? 1 : 0,
                zIndex: isActive ? 1 : 0,
              }}
            >
              <img
                key={isActive ? `${slide.id}-active` : slide.id}
                src={src}
                alt={slide.place}
                onError={() => handleImageError(slide.id)}
                className={`w-full h-full object-cover object-center ${
                  isActive ? 'animate-ken-burns' : ''
                }`}
              />
            </div>
          );
        })}

        {/* Dark Overlay Over Every Slideshow Photo for Readability */}
        <div
          className="absolute inset-0 z-10"
          style={{
            background: 'linear-gradient(rgba(15, 27, 45, 0.65), rgba(15, 27, 45, 0.75))',
          }}
        />
      </div>

      {/* Photo Badge: Desktop only, 24px from left, fully inside screen, hidden on footer */}
      {!hideBadgeNearFooter && (
        <div
          className="hidden md:flex fixed bottom-6 left-6 max-w-[calc(100%-48px)] z-40 items-center gap-3 px-4 py-2 rounded-full bg-[#0F1B2D]/80 backdrop-blur-md border border-white/20 text-[#F5F3EE] shadow-sm"
          aria-live="polite"
        >
          <div className="flex items-center gap-1.5 text-sm font-medium">
            <MapPin className="w-4 h-4 text-[#F2994A] shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{activeSlide.place}</span>
          </div>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="Background destination slides">
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${slide.place}`}
                  aria-selected={isCurrent}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? 'w-5 bg-[#F2994A]'
                      : 'w-2 bg-white/45 hover:bg-white/75'
                  }`}
                />
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
