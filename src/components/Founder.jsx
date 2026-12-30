import React, { useState } from 'react';
import { Quote, Award, MessageCircle, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

function LeaderCard({ leader }) {
  const [imgSrc, setImgSrc] = useState(leader.image);

  const handleImageError = () => {
    if (imgSrc !== leader.fallbackImage) {
      setImgSrc(leader.fallbackImage);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-[#E1E7EA] p-5 sm:p-6 flex flex-col justify-between shadow-card hover:shadow-card-hover transition-all duration-300 h-full">
      <div>
        <div className="relative aspect-[4/4.2] rounded-xl overflow-hidden bg-[#011547] mb-5">
          <img
            src={imgSrc}
            alt={`${leader.name} - ${leader.title}`}
            onError={handleImageError}
            className={`w-full h-full object-cover ${leader.imagePosition || 'object-top'}`}
            loading="lazy"
          />
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#011547]/90 text-white text-sm font-semibold">
            <Award className="w-4 h-4 text-[#F4A62A]" />
            <span>{leader.roleBadge}</span>
          </span>
        </div>

        <span className="text-sm font-semibold text-[#1F6B55] block mb-1">
          {leader.company}
        </span>
        <h3 className="font-heading text-xl sm:text-2xl text-[#011547]">
          {leader.name}
        </h3>
        <p className="text-base text-[#1C2333] font-medium mb-4">
          {leader.title}
        </p>

        <div className="p-4 rounded-xl bg-[#F4F7F8] border border-[#E1E7EA] mb-4">
          <div className="flex items-start gap-2.5">
            <Quote className="w-4 h-4 text-[#1F6B55] shrink-0 rotate-180 mt-1" />
            <p className="italic text-[#1C2333] text-base leading-relaxed">
              "{leader.quote}"
            </p>
          </div>
        </div>

        <p className="text-base text-[#1C2333] leading-relaxed">
          {leader.bio}
        </p>
      </div>

      {leader.social?.whatsapp && (
        <div className="mt-5 pt-4 border-t border-[#E1E7EA] flex items-center justify-between">
          <span className="text-sm text-[#1C2333] font-medium">Direct Connect</span>
          <a
            href={leader.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#1F6B55] hover:bg-[#195946] text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      )}
    </div>
  );
}

export default function Founder() {
  const founders = siteConfig.founders || [];

  return (
    <section id="founder" className="py-16 sm:py-24 bg-white text-[#1C2333] w-full border-t border-[#E1E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="font-heading md-section-title text-[#011547] mb-3">
            Meet Our Team
          </h2>
          <p className="text-base sm:text-lg text-[#1C2333] leading-relaxed">
            Guided by a passion for authentic exploration and calm, dependable travel planning.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {founders.map((leader, idx) => (
            <ScrollReveal key={leader.id} direction="bottom" delay={idx * 70} className="h-full">
              <LeaderCard leader={leader} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
