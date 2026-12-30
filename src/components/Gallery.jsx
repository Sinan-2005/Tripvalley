import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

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
    <section id="gallery" className="py-7 md:py-14 bg-transparent text-[#F5F3EE] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Travel Gallery"
          subtitle="A glimpse into the misty valleys, tranquil retreats, and scenic horizons waiting to be explored."
          align="center"
          className="mb-8 md:mb-10"
        />

        {/* 2 columns on mobile (aspect 4/5), bento grid on md+ */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:auto-rows-[220px]">
          {images.map((item, index) => {
            const desktopSpan =
              item.id === 1
                ? 'md:col-span-2 md:row-span-2'
                : item.id === 6
                ? 'md:col-span-2'
                : '';

            return (
              <ScrollReveal
                key={item.id}
                direction="bottom"
                delay={(index % 4) * 80}
                className={`h-full min-w-0 ${desktopSpan}`}
              >
              <button
                type="button"
                onClick={() => openLightbox(index)}
                className="group relative rounded-[20px] overflow-hidden cursor-pointer border border-white/20 bg-[#0F1B2D] glass-card-hover active:scale-[0.98] transition-transform duration-150 w-full aspect-[4/5] md:aspect-auto md:h-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2994A]"
              >
                <img
                  src={item.image}
                  alt={`${item.title} - ${item.location}`}
                  className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2D]/90 via-[#0F1B2D]/25 to-transparent opacity-95 md:opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3.5 sm:p-4 text-[#F5F3EE]">
                  <div className="flex items-center gap-1 text-sm text-[#F2994A] mb-0.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{item.location}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-heading text-sm sm:text-base md:text-lg text-[#F5F3EE] leading-snug break-words">
                      {item.title}
                    </h4>
                    <Maximize2 className="w-4 h-4 text-[#F5F3EE]/90 shrink-0 hidden sm:block" />
                  </div>
                </div>
              </button>
            </ScrollReveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={images[activeImageIndex].title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] bg-[#0F1B2D]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-[#F5F3EE] border border-white/20 flex items-center justify-center transition-colors z-10"
            aria-label="Close gallery preview"
          >
            <X className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={prevImage}
            className="absolute left-4 sm:left-6 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-[#F5F3EE] border border-white/20 flex items-center justify-center transition-colors z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div onClick={(e) => e.stopPropagation()} className="max-w-4xl w-full flex flex-col items-center">
            <img
              src={images[activeImageIndex].image}
              alt={images[activeImageIndex].title}
              className="max-h-[75vh] w-auto rounded-[20px] object-contain shadow-xl border border-white/20"
            />
            <div className="mt-4 text-center">
              <p className="text-sm text-[#F2994A] font-semibold">
                {images[activeImageIndex].location}
              </p>
              <h3 className="font-heading text-xl text-[#F5F3EE] mt-1">
                {images[activeImageIndex].title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={nextImage}
            className="absolute right-4 sm:right-6 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-[#F5F3EE] border border-white/20 flex items-center justify-center transition-colors z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </section>
  );
}
