import React, { useState, useEffect } from 'react';
import { MapPin, MessageCircle, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

function DestinationCard({ destination, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(destination)}
      className="group relative w-full aspect-[3/4] rounded-2xl overflow-hidden bg-[#011547] shadow-card hover:shadow-card-hover transition-all duration-300 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F4A62A]"
      aria-label={`View details for ${destination.name}, ${destination.region}`}
    >
      <img
        src={destination.image}
        alt={`${destination.name}, ${destination.region}`}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        loading="lazy"
      />

      {/* Soft Navy Gradient for Readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#011547]/90 via-[#011547]/25 to-transparent" />

      {/* Name and Place Only */}
      <div className="relative z-10 h-full flex flex-col justify-end p-5 text-white">
        <div className="flex items-center gap-1.5 text-base text-[#F4A62A] font-semibold mb-1">
          <MapPin className="w-4 h-4 shrink-0" />
          <span>{destination.region}</span>
        </div>
        <h3 className="font-heading text-2xl text-white leading-snug">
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
    <section id="destinations" className="py-10 sm:py-16 bg-[#F4F7F8] text-[#1C2333] w-full border-t border-[#E1E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-7 sm:mb-9">
          <h2 className="font-heading md-section-title text-[#011547] mb-3">
            Explore Destinations
          </h2>
          <p className="text-base sm:text-lg text-[#1C2333] max-w-2xl leading-relaxed mb-6">
            Select any destination to view trip details and connect with our planners on WhatsApp.
          </p>

          {/* Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => handleTabClick(tab)}
                className={`px-4 py-2 rounded-lg text-sm sm:text-base font-medium transition-colors whitespace-nowrap ${
                  activeFilter === tab
                    ? 'bg-[#011547] text-white'
                    : 'bg-white text-[#1C2333] border border-[#E1E7EA] hover:border-[#1F6B55]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Active Search Pill */}
        {queryFilter && (
          <div className="mb-8 flex items-center gap-3">
            <span className="text-base text-[#1C2333]">
              Showing results for <strong className="text-[#011547]">"{queryFilter}"</strong>
            </span>
            <button
              type="button"
              onClick={() => setQueryFilter('')}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white border border-[#E1E7EA] text-sm font-medium text-[#1F6B55] hover:bg-[#1F6B55] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
              <span>Clear</span>
            </button>
          </div>
        )}

        {/* Destinations Grid: 1 card per row on mobile */}
        {visibleDestinations.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleDestinations.map((dest, idx) => (
              <ScrollReveal key={dest.id} direction="bottom" delay={(idx % 4) * 40}>
                <DestinationCard destination={dest} onSelect={setSelectedDestination} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <p className="text-base text-[#1C2333] py-8">
            No destinations matched your current filter.
          </p>
        )}

        {/* View All Destinations Button */}
        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              className="inline-flex items-center justify-center px-7 py-3 rounded-lg bg-[#011547] hover:bg-[#1F6B55] text-white font-semibold text-base transition-colors"
            >
              {showAll
                ? 'Show fewer destinations'
                : `View all destinations (${filteredDestinations.length})`}
            </button>
          </div>
        )}
      </div>

      {/* Destination Details Modal */}
      {selectedDestination && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedDestination.name}
          onClick={() => setSelectedDestination(null)}
          className="fixed inset-0 z-[100] bg-[#011547]/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-xl border border-[#E1E7EA]"
          >
            <div className="relative h-64 sm:h-72 bg-[#011547]">
              <img
                src={selectedDestination.image}
                alt={`${selectedDestination.name}, ${selectedDestination.region}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedDestination(null)}
                className="absolute top-3 right-3 w-10 h-10 rounded-lg bg-[#011547]/85 hover:bg-[#011547] text-white flex items-center justify-center transition-colors"
                aria-label="Close destination details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1F6B55] mb-1.5">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{selectedDestination.region}</span>
              </div>

              <h3 className="font-heading text-2xl sm:text-3xl text-[#011547] mb-3">
                {selectedDestination.name}
              </h3>

              <p className="text-base text-[#1C2333] leading-relaxed mb-6">
                {selectedDestination.tagline}
              </p>

              <a
                href={`https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(
                  siteConfig.whatsapp.destinationMessage(selectedDestination.name)
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F4A62A] hover:bg-[#E0941C] text-[#011547] font-semibold text-base transition-colors"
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
