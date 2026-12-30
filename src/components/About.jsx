import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

export default function About() {
  return (
    <section id="about" className="py-10 sm:py-16 bg-[#F4F7F8] text-[#1C2333] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5">
            <ScrollReveal direction="left" delay={60}>
              <div className="rounded-2xl overflow-hidden shadow-card border border-[#E1E7EA] aspect-[4/4.4] bg-[#011547]">
                <img
                  src={siteConfig.about.image}
                  onError={(e) => {
                    if (siteConfig.about.fallbackImage && e.currentTarget.src !== siteConfig.about.fallbackImage) {
                      e.currentTarget.src = siteConfig.about.fallbackImage;
                    }
                  }}
                  alt="Scenic nature journey with Trip Root"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* Editorial Content Column */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="right" delay={100}>
              <h2 className="font-heading md-section-title text-[#011547] mb-4">
                {siteConfig.about.title}
              </h2>

              <p className="text-base sm:text-lg text-[#1C2333] font-medium mb-4 leading-relaxed font-sans">
                {siteConfig.about.lead}
              </p>

              <div className="space-y-4 text-[#1C2333] text-base sm:text-[17px] leading-relaxed mb-8 font-sans">
                {siteConfig.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-6 border-t border-[#E1E7EA]">
                {[
                  'Tailored Travel Blueprints',
                  'Direct On-Ground Support',
                  'Transparent Recommendations',
                  'Domestic & Global Reach',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 p-4 rounded-xl bg-white border border-[#E1E7EA] shadow-minimal"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#1F6B55] shrink-0" />
                    <span className="text-base font-medium text-[#1C2333]">{item}</span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
