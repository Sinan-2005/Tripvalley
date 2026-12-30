import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

export default function About() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section id="about" className="py-7 md:py-14 bg-transparent text-[#F5F3EE] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
          {/* Image Column */}
          <div className="lg:col-span-5 min-w-0">
            <ScrollReveal direction="bottom" delay={0}>
              <div className="glass-surface glass-card-hover p-2 sm:p-2.5 overflow-hidden">
                <div className="group rounded-[14px] overflow-hidden aspect-[4/3] lg:aspect-[4/4.3] bg-[#0F1B2D]">
                  <img
                    src={siteConfig.about.image}
                    onError={(e) => {
                      if (siteConfig.about.fallbackImage && e.currentTarget.src !== siteConfig.about.fallbackImage) {
                        e.currentTarget.src = siteConfig.about.fallbackImage;
                      }
                    }}
                    alt="Scenic nature journey with Trip Root"
                    className="w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Editorial Content Column */}
          <div className="lg:col-span-7 min-w-0">
            <ScrollReveal direction="bottom" delay={80}>
              <div className="glass-surface p-4 md:p-9 overflow-hidden">
                <SectionHeading title={siteConfig.about.title} className="mb-3" />

                <p className="text-[17px] text-[#F2994A] font-medium mb-4 leading-relaxed">
                  {siteConfig.about.lead}
                </p>

                {/* Mobile: first 2 paragraphs then Read more; Desktop: all paragraphs */}
                <div className="space-y-3.5 text-[#F5F3EE]/90 text-base leading-relaxed mb-5">
                  {siteConfig.about.paragraphs.map((p, idx) => {
                    const hideOnMobile = idx >= 2 && !expanded;
                    return (
                      <p key={idx} className={hideOnMobile ? 'hidden md:block' : 'block'}>
                        {p}
                      </p>
                    );
                  })}
                </div>

                {siteConfig.about.paragraphs.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setExpanded(!expanded)}
                    className="md:hidden text-sm font-semibold text-[#F2994A] hover:underline mb-5 inline-block"
                  >
                    {expanded ? 'Show less' : 'Read more'}
                  </button>
                )}

                {/* 2x2 Features Grid */}
                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 pt-4 border-t border-white/15">
                  {[
                    'Tailored Travel Blueprints',
                    'Direct On-Ground Support',
                    'Transparent Recommendations',
                    'Domestic & Global Reach',
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start sm:items-center gap-2 sm:gap-3 p-2.5 sm:p-3.5 rounded-xl bg-white/10 border border-white/15 min-w-0 overflow-hidden"
                    >
                      <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#F2994A] shrink-0 mt-0.5 sm:mt-0" />
                      <span className="text-[13px] sm:text-base font-medium text-[#F5F3EE] leading-snug break-words min-w-0 flex-1">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
