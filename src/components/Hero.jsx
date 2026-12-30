import React, { useState } from 'react';
import { Search, MapPin, MessageCircle, ArrowRight } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

export default function Hero({ onSearch }) {
  const [query, setQuery] = useState('');
  const [tripType, setTripType] = useState('All');

  const whatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
    query.trim()
      ? `Hello Trip Root! I would like to enquire about a ${tripType !== 'All' ? tripType.toLowerCase() + ' ' : ''}trip to ${query.trim()}.`
      : siteConfig.whatsapp.defaultMessage
  )}`;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch({ query: query.trim(), tripType });
    }
    const destEl = document.getElementById('destinations');
    if (destEl) {
      destEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[88vh] lg:min-h-[92vh] flex flex-col justify-center overflow-hidden pt-28 pb-24 sm:pt-32 sm:pb-28 w-full bg-[#011547]"
    >
      {/* Full-width Misty Mountain / Valley Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.hero.bgImage}
          onError={(e) => {
            if (e.currentTarget.src !== siteConfig.hero.fallbackBgImage) {
              e.currentTarget.src = siteConfig.hero.fallbackBgImage;
            }
          }}
          alt="Misty mountain valley landscape – Trip Root"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#011547]/95 via-[#011547]/75 to-[#011547]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#011547]/80 via-transparent to-[#011547]/40" />
      </div>

      {/* Left-Aligned Hero Content & Stacked Mobile / Row Desktop Search Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl text-left">
          <ScrollReveal direction="bottom" delay={60}>
            <h1 className="font-heading md-hero-title text-white mb-4 whitespace-pre-line">
              {siteConfig.hero.title}
            </h1>
          </ScrollReveal>

          <ScrollReveal direction="bottom" delay={120}>
            <p className="text-base sm:text-lg text-[#F4F7F8] max-w-2xl leading-relaxed mb-8">
              {siteConfig.hero.subtitle}
            </p>
          </ScrollReveal>

          {/* Simple Stacked Search Bar on Mobile, Inline on Desktop */}
          <ScrollReveal direction="bottom" delay={180}>
            <form
              onSubmit={handleSearchSubmit}
              className="bg-white rounded-xl p-2.5 shadow-card border border-[#E1E7EA] flex flex-col md:flex-row items-stretch md:items-center gap-2.5 mb-5"
              role="search"
              aria-label="Search destinations"
            >
              <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg bg-[#F4F7F8]">
                <MapPin className="w-4 h-4 text-[#1F6B55] shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Where to?"
                  className="w-full bg-transparent text-base text-[#1C2333] placeholder-[#1C2333]/60 focus:outline-none"
                  aria-label="Destination search"
                />
              </div>

              <div className="flex items-center px-3.5 py-2.5 rounded-lg bg-[#F4F7F8] md:w-52">
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="w-full bg-transparent text-base font-medium text-[#1C2333] focus:outline-none cursor-pointer"
                  aria-label="Trip category"
                >
                  <option value="All">All Destinations</option>
                  <option value="Kerala">Kerala</option>
                  <option value="South India">South India</option>
                  <option value="North and East India">North and East India</option>
                  <option value="International">International</option>
                </select>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#F4A62A] hover:bg-[#E0941C] text-[#011547] font-semibold text-base transition-colors whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span>Explore Trips</span>
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal direction="bottom" delay={240}>
            <div className="flex flex-wrap items-center gap-4 text-base">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1F6B55] hover:bg-[#195946] text-white font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Enquiry</span>
              </a>

              <a
                href="#destinations"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('destinations')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-white hover:text-[#F4A62A] font-medium transition-colors"
              >
                <span>Browse all destinations</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Subtle Mountain-Ridge SVG Divider Under Hero */}
      <div className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-12 sm:h-16 md:h-20 block"
          preserveAspectRatio="none"
        >
          <path
            d="M0 96L0 68L190 42L360 64L560 22L770 58L980 28L1180 62L1340 38L1440 54V96H0Z"
            fill="#F4F7F8"
          />
        </svg>
      </div>
    </section>
  );
}
