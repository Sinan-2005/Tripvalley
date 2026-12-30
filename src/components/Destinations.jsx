import React, { useState, useEffect } from 'react';
import { MapPin, MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

function DestinationCard({ destination, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(destination)}
      className="group relative w-full aspect-[4/5] rounded-[20px] overflow-hidden bg-[#0F1B2D] border border-white/20 glass-card-hover active:scale-[0.98] transition-transform duration-150 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2994A]"
      aria-label={`View details for ${destination.name}, ${destination.region}`}
    >
      <img
        src={destination.image}
        alt={`${destination.name}, ${destination.region}`}
        className="absolute inset-0 w-full h-full object-cover md:group-hover:scale-105 transition-transform duration-700 ease-out"
        loading="lazy"
      />

      {/* Soft Navy Gradient for Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2D]/95 via-[#0F1B2D]/30 to-transparent" />

      {/* Name and Place Only */}
      <div className="relative z-10 h-full flex flex-col justify-end p-3.5 sm:p-5 text-[#F5F3EE]">
        <div className="flex items-center gap-1 text-sm sm:text-base text-[#F2994A] font-semibold mb-0.5">
          <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="leading-tight">{destination.region}</span>
        </div>
        <h3 className="font-heading text-lg sm:text-xl md:text-2xl text-[#F5F3EE] leading-snug break-words">
          {destination.name}
        </h3>
      </div>
    </button>
  );
}

export default function Destinations({ searchFilter }) {
  const filterTabs = ['All', 'Kerala', 'South India', 'North and East India', 'International'];
  const [activeFilter, setActiveFilter] = useState('All');
  const [queryFilter, setQueryFilter] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);

  useEffect(() => {
    if (searchFilter) {
      if (searchFilter.tripType && filterTabs.includes(searchFilter.tripType)) {
        setActiveFilter(searchFilter.tripType);
      } else {
        setActiveFilter('All');
      }
      if (typeof searchFilter.query === 'string') {
        setQueryFilter(searchFilter.query);
      }
      setShowAll(false);
    }
  }, [searchFilter]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedDestination) {
        setSelectedDestination(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedDestination]);

  useEffect(() => {
    if (selectedDestination) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedDestination]);

  const matchesFilter = (d) => {
    if (activeFilter === 'Kerala') {
      return d.region.toLowerCase().includes('kerala');
    }
    if (activeFilter === 'South India') {
      return d.category === 'South India';
    }
    if (activeFilter === 'North and East India') {
      return d.category === 'Other India';
    }
    if (activeFilter === 'International') {
      return d.category === 'International';
    }
    return true;
  };

  const matchesQuery = (d) => {
    if (!queryFilter) return true;
    const q = queryFilter.toLowerCase();
    return (
      d.name.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.category.toLowerCase().includes(q) ||
      d.tagline.toLowerCase().includes(q)
    );
  };

  const filteredDestinations = siteConfig.destinations.filter(
    (d) => matchesFilter(d) && matchesQuery(d)
  );

  const visibleDestinations = showAll ? filteredDestinations : filteredDestinations.slice(0, 8);
  const hasMore = filteredDestinations.length > 8;

  const handleTabClick = (tab) => {
    setActiveFilter(tab);
    setShowAll(false);
  };

  return (
    <section id="destinations" className="py-7 md:py-14 bg-transparent text-[#F5F3EE] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-6 md:mb-9">
          <SectionHeading
            title="Explore Destinations"
            subtitle="Select any destination to view trip details and connect with our planners on WhatsApp."
            className="mb-5"
          />

          {/* Horizontally Scrollable Single Row on Mobile, Wrapping on Desktop */}
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap items-center gap-2 pb-1">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabClick(tab)}
                className={`btn-shine px-4 py-2 rounded-xl text-sm sm:text-base font-medium transition-colors whitespace-nowrap shrink-0 ${
                  activeFilter === tab
                    ? 'bg-[#F2994A] text-[#0F1B2D] font-semibold'
                    : 'bg-white/10 backdrop-blur-md text-[#F5F3EE] border border-white/20 hover:bg-white/20'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Active Search Pill */}
        {queryFilter && (
          <div className="mb-6 flex items-center gap-3">
            <span className="text-base text-[#F5F3EE]">
              Showing results for <strong className="text-[#F2994A]">"{queryFilter}"</strong>
            </span>
            <button
              type="button"
              onClick={() => setQueryFilter('')}
              className="btn-shine inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/10 border border-white/20 text-sm font-medium text-[#F5F3EE] hover:bg-white/20 transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        )}

        {/* Destinations Grid: 2 columns on mobile, 4 on desktop, smooth filter fade */}
        {visibleDestinations.length > 0 ? (
          <div
            key={`${activeFilter}-${queryFilter}-${showAll}`}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-6 animate-filter-fade"
          >
            {visibleDestinations.map((dest, idx) => (
              <ScrollReveal key={dest.id} direction="bottom" delay={(idx % 4) * 80}>
                <DestinationCard destination={dest} onSelect={setSelectedDestination} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <p className="text-base text-[#F5F3EE]/85 py-8">
            No destinations matched your current filter.
          </p>
        )}

        {/* View All Destinations Button */}
        {hasMore && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="btn-shine inline-flex items-center justify-center px-7 py-3 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-[#F5F3EE] font-semibold text-base transition-colors"
            >
              {showAll
                ? 'Show fewer destinations'
                : `View all destinations (${filteredDestinations.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Frosted Glass Destination Details Modal */}
      {selectedDestination && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedDestination.name}
          onClick={() => setSelectedDestination(null)}
          className="fixed inset-0 z-[100] bg-[#0F1B2D]/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-surface max-w-lg w-full overflow-hidden"
          >
            <div className="relative h-64 sm:h-72 bg-[#0F1B2D]">
              <img
                src={selectedDestination.image}
                alt={`${selectedDestination.name}, ${selectedDestination.region}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedDestination(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-xl bg-[#0F1B2D]/80 hover:bg-[#0F1B2D] text-[#F5F3EE] flex items-center justify-center transition-colors border border-white/20"
                aria-label="Close destination details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-7">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#F2994A] mb-1.5">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{selectedDestination.region}</span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl text-[#F5F3EE] mb-3">
                {selectedDestination.name}
              </h3>

              <p className="text-base text-[#F5F3EE]/90 leading-relaxed mb-6">
                {selectedDestination.tagline}
              </p>

              <a
                href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                  siteConfig.whatsapp.destinationMessage(selectedDestination.name)
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F2994A] hover:bg-[#e38938] text-[#0F1B2D] font-semibold text-base transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Enquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
