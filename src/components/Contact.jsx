import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, PhoneCall } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

export default function Contact() {
  const [selectedTopic, setSelectedTopic] = useState('general');

  const topics = [
    {
      id: 'general',
      label: 'General Travel Inquiry',
      text: 'Hello Trip Root! I would like to inquire about planning my next travel journey.',
    },
    {
      id: 'domestic',
      label: 'Domestic Trips (Kashmir, Kerala, Manali)',
      text: 'Hello Trip Root! I would like to plan a domestic holiday in India.',
    },
    {
      id: 'international',
      label: 'International Trips (Dubai, Bali, Maldives)',
      text: 'Hello Trip Root! I would like to plan an international vacation.',
    },
    {
      id: 'custom',
      label: 'Custom Family / Group Itinerary',
      text: 'Hello Trip Root! I would like to plan a custom group/family travel itinerary.',
    },
  ];

  const currentTopic = topics.find((t) => t.id === selectedTopic) || topics[0];
  const dynamicWhatsappUrl = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent(currentTopic.text)}`;

  return (
    <section id="contact" className="py-10 sm:py-16 bg-white text-[#1C2333] w-full border-t border-[#E1E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="font-heading md-section-title text-[#011547] mb-3">
            Let's Plan Your Next Journey
          </h2>
          <p className="text-base sm:text-lg text-[#1C2333] leading-relaxed">
            Reach out directly via WhatsApp, phone, or email. We are here to make your travel seamless and memorable.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Compact Combined Contact & Helplines Card */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-[#F4F7F8] border border-[#E1E7EA] shadow-minimal h-full flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <h3 className="font-heading text-xl text-[#011547]">Direct Contact</h3>

                <a
                  href={`tel:${siteConfig.brand.phoneRaw}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[#E1E7EA] hover:border-[#1F6B55] transition-colors"
                >
                  <Phone className="w-5 h-5 text-[#1F6B55] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-sm font-semibold text-[#011547] block">
                      {siteConfig.brand.phone}
                    </span>
                    <span className="text-sm text-[#1C2333]">
                      Mon - Sat (9 AM - 8 PM IST)
                    </span>
                  </div>
                </a>

                <a
                  href={`mailto:${siteConfig.brand.email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[#E1E7EA] hover:border-[#1F6B55] transition-colors"
                >
                  <Mail className="w-5 h-5 text-[#1F6B55] shrink-0 mt-0.5" />
                  <span className="text-base font-medium text-[#011547] break-all">
                    {siteConfig.brand.email}
                  </span>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-[#E1E7EA]">
                  <MapPin className="w-5 h-5 text-[#1F6B55] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm sm:text-base text-[#1C2333] leading-relaxed">
                      {siteConfig.brand.address}
                    </p>
                    <a
                      href={siteConfig.socialLinks.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6B55] hover:underline mt-1.5"
                    >
                      <InstagramIcon className="w-4 h-4" />
                      <span>Follow on Instagram</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Integrated Customer Helplines */}
              <div className="pt-5 border-t border-[#E1E7EA]">
                <h4 className="font-heading text-lg text-[#011547] mb-3">
                  Support Helplines
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {siteConfig.supportNumbers.map((sup) => (
                    <a
                      key={sup.id}
                      href={`tel:${sup.raw}`}
                      className="p-3 rounded-xl bg-white border border-[#E1E7EA] hover:border-[#1F6B55] transition-colors flex items-center justify-between gap-2"
                    >
                      <span className="text-sm font-semibold text-[#011547]">{sup.number}</span>
                      <Phone className="w-4 h-4 text-[#1F6B55] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Topic Selector */}
          <div className="lg:col-span-7">
            <ScrollReveal direction="right" delay={80} className="h-full">
              <div className="p-6 sm:p-8 rounded-2xl bg-[#F4F7F8] border border-[#E1E7EA] shadow-card h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-2xl text-[#011547] mb-2">
                    How Can We Help You Today?
                  </h3>
                  <p className="text-base text-[#1C2333] mb-6 leading-relaxed">
                    Select your travel interest below and connect with our team on WhatsApp.
                  </p>

                  <div className="space-y-2.5 mb-6">
                    {topics.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTopic(t.id)}
                        className={`w-full text-left p-3.5 rounded-xl border text-base transition-colors flex items-center justify-between gap-3 ${
                          selectedTopic === t.id
                            ? 'bg-[#011547] border-[#011547] text-white font-semibold'
                            : 'bg-white border-[#E1E7EA] text-[#1C2333] hover:border-[#1F6B55]'
                        }`}
                      >
                        <span className="min-w-0 flex-1">{t.label}</span>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            selectedTopic === t.id ? 'border-[#F4A62A] bg-[#F4A62A]' : 'border-[#1C2333]/40'
                          }`}
                        >
                          {selectedTopic === t.id && <span className="w-1.5 h-1.5 rounded-full bg-[#011547]" />}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-white border border-[#E1E7EA] text-sm sm:text-base text-[#1C2333] mb-6">
                    <span className="text-sm text-[#011547] block mb-1 font-semibold">
                      Prefilled WhatsApp Message:
                    </span>
                    <p className="italic text-[#1C2333]">"{currentTopic.text}"</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={dynamicWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#F4A62A] hover:bg-[#E0941C] text-[#011547] font-semibold text-base transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${siteConfig.brand.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#1F6B55] hover:bg-[#195946] text-white font-semibold text-base transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Call Us</span>
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
