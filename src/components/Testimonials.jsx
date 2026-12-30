import React from 'react';
import { Star, Info } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-[#F4F7F8] text-[#1C2333] w-full border-t border-[#E1E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#1F6B55] mb-2">
            Traveler Stories
          </span>
          <h2 className="font-heading md-section-title text-[#011547] mb-3">
            Traveler Reviews
          </h2>

          <div className="inline-flex items-center gap-2 mt-2 px-4 py-1.5 rounded-lg bg-white border border-[#E1E7EA] text-xs text-[#556070] shadow-minimal">
            <Info className="w-3.5 h-3.5 text-[#1F6B55] shrink-0" />
            <span>
              <strong className="text-[#1C2333]">Placeholder Notice:</strong> Replace with verified client reviews.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.testimonials.map((item, idx) => (
            <ScrollReveal key={item.id} direction="bottom" delay={idx * 70} className="h-full">
              <div className="p-6 rounded-2xl bg-white border border-[#E1E7EA] shadow-minimal flex flex-col justify-between h-full">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-1 text-[#F4A62A]">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#F4A62A]" />
                      ))}
                    </div>

                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-[#F4F7F8] text-[#1F6B55] border border-[#E1E7EA]">
                      {item.tag}
                    </span>
                  </div>

                  <p className="text-sm text-[#1C2333] italic leading-relaxed mb-6">
                    "{item.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E1E7EA] flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-xs shrink-0 ${item.avatarColor}`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-sans font-semibold text-[#011547] text-sm truncate">
                      {item.name}
                    </h4>
                    <p className="text-xs text-[#556070] truncate">{item.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
