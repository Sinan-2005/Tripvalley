import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function FloatingWhatsApp() {
  const [hideNearFooter, setHideNearFooter] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setHideNearFooter(entry.isIntersecting);
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.whatsapp.defaultMessage
  )}`;

  if (hideNearFooter) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-xl bg-[#1F6B55] hover:bg-[#195946] text-white font-semibold text-sm sm:text-base shadow-card transition-colors"
        aria-label="WhatsApp Enquiry"
      >
        <MessageCircle className="w-5 h-5" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
