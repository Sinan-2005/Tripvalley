import React from 'react';
import { Compass, Coins, Headphones, ShieldCheck, Sparkles, PlaneTakeoff, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

const iconMap = {
  Compass,
  Coins,
  Headphones,
  ShieldCheck,
  Sparkles,
  PlaneTakeoff,
};

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-10 sm:py-16 bg-[#F4F7F8] text-[#1C2333] w-full border-t border-[#E1E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-heading md-section-title text-[#011547] mb-3">
            Why Travel With Trip Root?
          </h2>
          <p className="text-base sm:text-lg text-[#1C2333] leading-relaxed">
            Every journey we plan is guided by authenticity, personal care, and a calm, nature-first pace.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.features.map((feature, idx) => {
            const IconComponent = iconMap[feature.iconName] || Sparkles;
            return (
              <ScrollReveal key={feature.id} direction="bottom" delay={(idx % 3) * 60} className="h-full">
                <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#E1E7EA] shadow-minimal hover:shadow-card transition-shadow duration-300 flex flex-col justify-between h-full">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#1F6B55]/10 text-[#1F6B55] flex items-center justify-center mb-5">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-xl text-[#011547] mb-2.5">
                      {feature.title}
                    </h3>
                    <p className="text-base text-[#1C2333] leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        {/* Nature-Focused Consultation Banner */}
        <ScrollReveal direction="bottom" delay={140}>
          <div className="mt-12 rounded-2xl bg-[#1F6B55] text-white p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-card">
            <div className="text-center md:text-left">
              <h4 className="font-heading text-xl sm:text-2xl text-white mb-2">
                Have a custom itinerary or specific dates in mind?
              </h4>
              <p className="text-base text-white/95 max-w-xl">
                Talk directly with our travel planners for personalized route recommendations across India and abroad.
              </p>
            </div>

            <a
              href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                "Hello Trip Root! I would like to consult with your travel planners."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F4A62A] hover:bg-[#E0941C] text-[#011547] font-semibold text-base transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Book a Consultation</span>
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
