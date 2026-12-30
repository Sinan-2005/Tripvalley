import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function FloatingWhatsApp() {
  const [hideButton, setHideButton] = useState(false);

  useEffect(() => {
    const footer = document.querySelector('footer');
    const whyUs = document.getElementById('why-us');
    const targets = [footer, whyUs].filter(Boolean);
    if (targets.length === 0) return;

    const visibleMap = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target, entry.isIntersecting);
        });
        const anyVisible = Array.from(visibleMap.values()).some(Boolean);
        setHideButton(anyVisible);
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.whatsapp.defaultMessage
  )}`;

  if (hideButton) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 max-w-[calc(100%-48px)]">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-shine w-[52px] h-[52px] rounded-full md:w-auto md:h-auto md:px-4 md:py-3 md:rounded-xl bg-[#F2994A] hover:bg-[#e38938] text-[#0F1B2D] font-semibold text-base shadow-lg flex items-center justify-center gap-2"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 md:w-5 md:h-5 shrink-0" />
        <span className="hidden md:inline">WhatsApp</span>
      </a>
    </div>
  );
}
