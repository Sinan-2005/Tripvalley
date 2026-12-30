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
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

const iconMap = {
  'custom-planning': Compass,
  'affordable-solutions': Receipt,
  'trusted-assistance': ShieldCheck,
  'support-247': Headphones,
  'hassle-free': PlaneTakeoff,
  'memorable-experiences': Mountain,
};

function BentoCard({ children, className = '' }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`bento-card group ${className}`}
    >
      {children}
    </div>
  );
}

export default function WhyChooseUs() {
  const byId = Object.fromEntries(siteConfig.features.map((f) => [f.id, f]));

  const natureFeature = byId['memorable-experiences'];
  const gridTiles = [
    { item: byId['custom-planning'], num: '01', tag: 'Before you leave', tagColor: 'text-[#F2994A]' },
    { item: byId['affordable-solutions'], num: '02', tag: 'Before you leave', tagColor: 'text-[#F2994A]' },
    { item: byId['trusted-assistance'], num: '03', tag: 'Before you leave', tagColor: 'text-[#F2994A]' },
    { item: byId['support-247'], num: '04', tag: 'While you travel', tagColor: 'text-[#8FD3B6]' },
  ].filter((t) => Boolean(t.item));

  const logisticsItem = byId['hassle-free'];

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    siteConfig.whatsapp.defaultMessage
  )}`;

  return (
    <section
      id="why-us"
      className="py-7 md:py-14 bg-transparent text-[#F5F3EE] w-full overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              Why Travel With <span className="whitespace-nowrap">Trip Root</span>?
            </>
          }
          subtitle="Every journey we plan is guided by authenticity, personal care, and a calm, nature-first pace."
          align="center"
          className="mb-8 md:mb-10"
        />

        {/* Bento Grid: 1 col mobile, 3 cols desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* Column 1, spanning 2 rows on desktop: Tall Tea Garden Photo Card */}
          <ScrollReveal direction="bottom" delay={0} className="lg:col-span-1 lg:row-span-2 h-full">
            <BentoCard className="h-[220px] lg:h-full lg:min-h-[420px]">
              <img
                src="/assets/images/destinations/munnar.jpg"
                alt="Munnar tea gardens – Nature-First Experiences"
                className="absolute inset-0 w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-1000 ease-out"
                loading="lazy"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(rgba(15, 27, 45, 0.15), rgba(15, 27, 45, 0.90))',
                }}
              />
              <div className="relative z-10 h-full p-5 md:p-7 flex flex-col justify-end text-[#F5F3EE]">
                <div className="flex items-center gap-2.5 mb-2">
                  <Mountain
                    className="w-5 h-5 text-[#F2994A] shrink-0 md:group-hover:-rotate-6 transition-transform duration-300"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-xl md:text-2xl text-[#F5F3EE]">
                    {natureFeature?.title || 'Nature-First Experiences'}
                  </h3>
                </div>
                <p className="text-sm sm:text-base text-[#F5F3EE]/90 leading-relaxed">
                  {natureFeature?.description}
                </p>
              </div>
            </BentoCard>
          </ScrollReveal>

          {/* Columns 2-3, 2x2 grid: 01 - 04 */}
          {gridTiles.map(({ item, num, tag, tagColor }, idx) => {
            const IconComponent = iconMap[item.id] || Compass;

            return (
              <ScrollReveal
                key={item.id}
                direction="bottom"
                delay={(idx + 1) * 80}
                className="h-full"
              >
                <BentoCard className="p-4 md:p-6 h-full flex flex-col justify-between">
                  {/* Top-Right Faded Number */}
                  <span
                    className="absolute top-4 right-5 font-heading text-3xl text-white/15 select-none pointer-events-none z-10"
                    aria-hidden="true"
                  >
                    {num}
                  </span>

                  <div className="relative z-10">
                    <span className={`inline-block text-sm font-medium ${tagColor} mb-2.5`}>
                      {tag}
                    </span>

                    <div className="flex items-center gap-3 mb-2.5 pr-10">
                      <div className="w-10 h-10 rounded-xl bg-[#2F5D50]/85 border border-white/15 text-[#F2994A] flex items-center justify-center shrink-0 md:group-hover:-rotate-6 transition-transform duration-300">
                        <IconComponent className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-lg md:text-xl text-[#F5F3EE] leading-snug">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-sm md:text-base text-[#F5F3EE]/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </BentoCard>
              </ScrollReveal>
            );
          })}

          {/* Full-width Bottom Card: 05 Seamless Logistics + Chat on WhatsApp */}
          {logisticsItem && (
            <ScrollReveal direction="bottom" delay={400} className="lg:col-span-3">
              <BentoCard className="p-4 md:p-7">
                {/* Top-Right Faded Number */}
                <span
                  className="absolute top-4 right-5 font-heading text-3xl text-white/15 select-none pointer-events-none z-10"
                  aria-hidden="true"
                >
                  05
                </span>

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5 pr-12 lg:pr-10">
                  <div className="max-w-2xl">
                    <span className="inline-block text-sm font-medium text-[#8FD3B6] mb-2">
                      While you travel
                    </span>

                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-xl bg-[#2F5D50]/85 border border-white/15 text-[#F2994A] flex items-center justify-center shrink-0 md:group-hover:-rotate-6 transition-transform duration-300">
                        <PlaneTakeoff className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                      </div>
                      <h3 className="font-heading text-lg md:text-xl text-[#F5F3EE]">
                        {logisticsItem.title}
                      </h3>
                    </div>

                    <p className="text-sm md:text-base text-[#F5F3EE]/85 leading-relaxed">
                      {logisticsItem.description}
                    </p>
                  </div>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine w-full lg:w-auto shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#F2994A] hover:bg-[#e38938] text-[#0F1B2D] font-semibold text-base whitespace-nowrap"
                  >
                    <MessageCircle className="w-5 h-5 shrink-0" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </BentoCard>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  );
}
