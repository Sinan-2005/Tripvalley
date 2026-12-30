import React from 'react';
import {
  Compass,
  Receipt,
  ShieldCheck,
  Headphones,
  PlaneTakeoff,
  Mountain,
  MessageCircle,
} from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

const iconMap = {
  'custom-planning': Compass,
  'affordable-solutions': Receipt,
  'trusted-assistance': ShieldCheck,
  'support-247': Headphones,
  'hassle-free': PlaneTakeoff,
  'memorable-experiences': Mountain,
};

export default function WhyChooseUs() {
  const byId = Object.fromEntries(siteConfig.features.map((f) => [f.id, f]));

  const natureFeature = byId['memorable-experiences'];
  const beforeYouLeave = [
    byId['custom-planning'],
    byId['affordable-solutions'],
    byId['trusted-assistance'],
  ].filter(Boolean);

  const whileYouTravel = [
    byId['support-247'],
    byId['hassle-free'],
  ].filter(Boolean);

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.whatsapp.defaultMessage
  )}`;

  const renderGroup = (heading, items) => (
    <div>
      <h3 className="font-heading text-[20px] font-semibold text-[#0B1A4A] mb-4">
        {heading}
      </h3>
      <div className="border-l-2 border-[#1F6B4F] pl-5 sm:pl-6 divide-y divide-[#0B1A4A]/10">
        {items.map((item) => {
          const IconComponent = iconMap[item.id] || Compass;
          const isSupport = item.id === 'support-247';

          return (
            <div key={item.id} className="py-4 first:pt-1 last:pb-1">
              <div className="flex items-start gap-3.5">
                <IconComponent
                  className="w-5 h-5 text-[#1F6B4F] shrink-0 mt-1"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-heading text-[20px] font-semibold text-[#0B1A4A] leading-snug mb-1">
                    {item.title}
                  </h4>
                  <p className="font-sans text-[16px] leading-[1.6] text-[#3D4659]">
                    {item.description}
                  </p>

                  {isSupport && (
                    <div className="mt-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1F6B4F] hover:bg-[#17523C] text-white font-sans font-semibold text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4" strokeWidth={1.75} />
                        <span>Chat on WhatsApp</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <section
      id="why-us"
      className="py-10 sm:py-16 bg-[#F4F7F8] text-[#3D4659] w-full border-t border-[#E1E7EA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <h2 className="font-heading md-section-title text-[#0B1A4A] mb-2">
            Why Travel With Trip Root?
          </h2>
          <p className="font-sans text-[16px] leading-[1.6] text-[#3D4659] max-w-2xl">
            Every journey we plan is guided by authenticity, personal care, and a calm, nature-first pace.
          </p>
        </div>

        {/* 5:7 Desktop Split, Stacked Photo First on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column (5/12): Tall Nature-First Experiences Photo Panel */}
          <div className="md:col-span-5">
            <div className="relative w-full aspect-[4/5] md:aspect-auto md:h-full md:min-h-[520px] rounded-[20px] overflow-hidden bg-[#0B1A4A]">
              <img
                src="/assets/images/destinations/munnar.jpg"
                alt="Munnar misty mountains and tea valleys – Nature-First Experiences"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1A4A]/90 via-[#0B1A4A]/30 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-7 text-white">
                <div className="inline-flex items-center gap-2 text-white mb-2">
                  <Mountain className="w-5 h-5 text-[#F4A62A]" strokeWidth={1.75} aria-hidden="true" />
                  <span className="font-heading text-[20px] font-semibold leading-snug">
                    {natureFeature?.title || 'Nature-First Experiences'}
                  </span>
                </div>
                <p className="font-sans text-[16px] leading-[1.6] text-white/95">
                  {natureFeature?.description}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (7/12): Plain Trail-Lined List (No Cards or Shadows) */}
          <div className="md:col-span-7 flex flex-col justify-center space-y-8">
            {renderGroup('Before you leave', beforeYouLeave)}
            {renderGroup('While you travel', whileYouTravel)}
          </div>
        </div>
      </div>
    </section>
  );
}
