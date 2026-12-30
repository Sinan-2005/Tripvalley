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

  // No forced line break — words wrap naturally with text-wrap: balance
  const heroWords = siteConfig.hero.title.replace(/\n/g, ' ').split(' ');

  return (
    <section
      id="home"
      className="relative min-h-[auto] md:min-h-[90vh] flex flex-col justify-center overflow-hidden pt-24 pb-8 md:pt-28 md:pb-10 w-full bg-transparent"
    >
      {/* Calm Drifting Mist Clouds & Falling Leaves (desktop only) */}
      <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        <div
          className="absolute top-[18%] -left-[10%] w-[520px] h-[180px] rounded-full bg-white/15 blur-3xl animate-mist-drift"
          style={{ animationDelay: '0s' }}
        />
        <div
          className="absolute bottom-[22%] right-[-5%] w-[460px] h-[160px] rounded-full bg-[#2F5D50]/25 blur-3xl animate-mist-drift"
          style={{ animationDelay: '8s' }}
        />

        {[
          { left: '14%', delay: '0s', duration: '15s' },
          { left: '42%', delay: '5s', duration: '18s' },
          { left: '72%', delay: '9s', duration: '16s' },
          { left: '86%', delay: '3s', duration: '19s' },
        ].map((leaf, i) => (
          <svg
            key={i}
            viewBox="0 0 24 24"
            fill="none"
            className="absolute top-0 w-4 h-4 text-[#F5F3EE]/40 animate-leaf-fall"
            style={{
              left: leaf.left,
              animationDelay: leaf.delay,
              animationDuration: leaf.duration,
            }}
          >
            <path
              d="M17 3C11 3 5 8 5 15c0 2.5 1.5 4.5 4 5 7 0 12-6 12-12 0-2.5-1.5-5-4-5Z"
              fill="currentColor"
            />
          </svg>
        ))}
      </div>

      {/* Left-Aligned Hero Content & Glass Search Bar */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl text-left">
          {/* Word-by-Word Fade & Rise Heading */}
          <h1 className="font-heading md-hero-title text-[#F5F3EE] mb-3.5 md:mb-4">
            {heroWords.map((word, idx) => (
              <span
                key={idx}
                className="inline-block animate-word-rise mr-[0.26em]"
                style={{ animationDelay: `${idx * 80}ms` }}
              >
                {word}
              </span>
            ))}
          </h1>

          <ScrollReveal direction="bottom" delay={240}>
            <p className="text-base sm:text-lg text-[#F5F3EE]/90 max-w-2xl leading-relaxed mb-6 md:mb-8">
              {siteConfig.hero.subtitle}
            </p>
          </ScrollReveal>

          {/* Frosted Glass Trip Search Bar */}
          <ScrollReveal direction="bottom" delay={320}>
            <form
              onSubmit={handleSearchSubmit}
              className="glass-surface p-2.5 flex flex-col md:flex-row items-stretch md:items-center gap-2.5 mb-5"
              role="search"
              aria-label="Search destinations"
            >
              <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15">
                <MapPin className="w-4 h-4 text-[#F2994A] shrink-0" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Where to?"
                  className="w-full bg-transparent text-base text-[#F5F3EE] placeholder-[#F5F3EE]/70 focus:outline-none"
                  aria-label="Destination search"
                />
              </div>

              <div className="flex items-center px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/15 md:w-52">
                <select
                  value={tripType}
                  onChange={(e) => setTripType(e.target.value)}
                  className="w-full bg-transparent text-base font-medium text-[#F5F3EE] focus:outline-none cursor-pointer [&>option]:bg-[#0F1B2D] [&>option]:text-[#F5F3EE]"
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
                className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#F2994A] hover:bg-[#e38938] text-[#0F1B2D] font-semibold text-base whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span>Explore Trips</span>
              </button>
            </form>
          </ScrollReveal>

          <ScrollReveal direction="bottom" delay={400}>
            <div className="flex flex-wrap items-center gap-4 text-base">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2F5D50] hover:bg-[#254b40] text-[#F5F3EE] font-medium border border-white/15"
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
                className="inline-flex items-center gap-1.5 text-[#F5F3EE] hover:text-[#F2994A] font-medium transition-colors"
              >
                <span>Browse all destinations</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
