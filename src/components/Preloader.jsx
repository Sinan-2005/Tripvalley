import React, { useEffect, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 25;
      });
    }, 80);

    const fadeTimer = setTimeout(() => setFading(true), 420);
    const hideTimer = setTimeout(() => setVisible(false), 700);

    return () => {
      clearInterval(timer);
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-[#011547] flex flex-col items-center justify-center px-6 transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      <div className="flex flex-col items-center text-center max-w-xs w-full">
        <div className="w-56 sm:w-64 h-20 overflow-hidden flex items-center justify-center mb-4">
          <img
            src={siteConfig.brand.logo}
            alt={`${siteConfig.brand.name} – ${siteConfig.brand.tagline}`}
            className="w-full h-full object-cover object-center scale-110 mix-blend-lighten"
          />
        </div>

        <div className="w-40 h-1 rounded-full bg-white/15 overflow-hidden">
          <div
            className="h-full bg-[#F4A62A] rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
