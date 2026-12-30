import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

export default function Gallery() {
  const [activeImageIndex, setActiveImageIndex] = useState(null);
  const images = siteConfig.gallery;

  const openLightbox = (index) => {
    setActiveImageIndex(index);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setActiveImageIndex(null);
    document.body.style.overflow = '';
  };

  const nextImage = (e) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e) => {
    e?.stopPropagation();
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (activeImageIndex === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [activeImageIndex]);

  return (
    <section id="gallery" className="py-10 sm:py-16 bg-white text-[#1C2333] w-full border-t border-[#E1E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-heading md-section-title text-[#011547] mb-3">
            Travel Gallery
          </h2>
          <p className="text-base sm:text-lg text-[#1C2333] leading-relaxed">
            A glimpse into the misty valleys, tranquil retreats, and scenic horizons waiting to be explored.
          </p>
        </div>

        {/* 1 card per row on mobile, multi-column on larger screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[240px] sm:auto-rows-[220px]">
          {images.map((item, index) => (
            <ScrollReveal
              key={item.id}
              direction="zoom"
              delay={(index % 4) * 50}
              className={`h-full ${item.span || 'col-span-1'}`}
            >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative rounded-xl overflow-hidden cursor-pointer border border-[#E1E7EA] bg-[#011547] shadow-minimal hover:shadow-card transition-shadow duration-300 w-full h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6B55]"
              >
                <img
                  src={item.image}
                  alt={`${item.title} - ${item.location}`}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#011547]/85 via-[#011547]/20 to-transparent opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 text-white">
                  <div className="flex items-center gap-1.5 text-sm text-[#F4A62A] mb-0.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-heading text-base sm:text-lg text-white truncate">
                      {item.title}
                    </h4>
                    <Maximize2 className="w-4 h-4 text-white/90 shrink-0" />
                  </div>
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[activeImageIndex].title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] bg-[#011547]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Close gallery preview"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={prevImage}
            className="absolute left-4 sm:left-6 w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full flex flex-col items-center">
            <img
              src={images[activeImageIndex].image}
              alt={images[activeImageIndex].title}
              className="max-h-[75vh] w-auto rounded-xl object-contain shadow-xl border border-white/15"
            />
            <div className="mt-4 text-center">
              <p className="text-sm text-[#F4A62A] font-semibold">
                {images[activeImageIndex].location}
              </p>
              <h3 className="font-heading text-xl text-white mt-1">
                {images[activeImageIndex].title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={nextImage}
            className="absolute right-4 sm:right-6 w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
