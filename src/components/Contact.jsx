import React, { useState } from 'react';
import { Phone, MessageCircle, Mail, MapPin, PhoneCall } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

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
    <section id="contact" className="pt-7 pb-16 md:py-14 bg-transparent text-[#F5F3EE] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Let's Plan Your Next Journey"
          subtitle="Reach out directly via WhatsApp, phone, or email. We are here to make your travel seamless and memorable."
          align="center"
          className="mb-8 md:mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Compact Combined Contact & Helplines Glass Card */}
          <div className="lg:col-span-5 min-w-0">
            <ScrollReveal direction="bottom" delay={0} className="h-full">
              <div className="glass-surface p-4 md:p-7 h-full flex flex-col justify-between space-y-6">
                <div className="space-y-3.5">
                  <h3 className="font-heading text-xl text-[#F5F3EE]">Direct Contact</h3>

                  <a
                    href={`tel:${siteConfig.brand.phoneRaw}`}
                    className="flex items-start gap-3 p-3.5 rounded-xl bg-white/10 border border-white/15 hover:border-[#F2994A]/50 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#F2994A] shrink-0 mt-0.5" />
                    <div>
                      <span className="text-sm font-semibold text-[#F5F3EE] block">
                        {siteConfig.brand.phone}
                      </span>
                      <span className="text-sm text-[#F5F3EE]/85">
                        Mon - Sat (9 AM - 8 PM IST)
                      </span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${siteConfig.brand.email}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-white/10 border border-white/15 hover:border-[#F2994A]/50 transition-colors overflow-hidden"
                  >
                    <Mail className="w-5 h-5 text-[#F2994A] shrink-0" />
                    <span className="text-[14px] sm:text-base font-medium text-[#F5F3EE] whitespace-nowrap overflow-x-auto no-scrollbar">
                      {siteConfig.brand.email}
                    </span>
                  </a>

                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/10 border border-white/15">
                    <MapPin className="w-5 h-5 text-[#F2994A] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm sm:text-base text-[#F5F3EE]/90 leading-relaxed">
                        {siteConfig.brand.address}
                      </p>
                      <a
                        href={siteConfig.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F2994A] hover:underline mt-1.5"
                      >
                        <InstagramIcon className="w-4 h-4" />
                        <span>Follow on Instagram</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Integrated Customer Helplines */}
                <div className="pt-5 border-t border-white/15">
                  <h4 className="font-heading text-lg text-[#F5F3EE] mb-3">
                    Support Helplines
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {siteConfig.supportNumbers.map((sup) => (
                      <a
                        key={sup.id}
                        href={`tel:${sup.raw}`}
                        className="p-3 rounded-xl bg-white/10 border border-white/15 hover:border-[#F2994A]/50 transition-colors flex items-center justify-between gap-2"
                      >
                        <span className="text-sm font-semibold text-[#F5F3EE] whitespace-nowrap">{sup.number}</span>
                        <Phone className="w-4 h-4 text-[#F2994A] shrink-0" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Interactive WhatsApp Topic Selector Glass Card */}
          <div className="lg:col-span-7 min-w-0">
            <ScrollReveal direction="bottom" delay={80} className="h-full">
              <div className="glass-surface p-4 md:p-8 h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-2xl text-[#F5F3EE] mb-2">
                    How Can We Help You Today?
                  </h3>
                  <p className="text-base text-[#F5F3EE]/85 mb-6 leading-relaxed">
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
                            ? 'bg-white/20 border-[#F2994A] text-[#F5F3EE] font-semibold'
                            : 'bg-white/10 border-white/15 text-[#F5F3EE]/90 hover:bg-white/15'
                        }`}
                      >
                        <span className="min-w-0 flex-1">{t.label}</span>
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            selectedTopic === t.id ? 'border-[#F2994A] bg-[#F2994A]' : 'border-white/40'
                          }`}
                        >
                          {selectedTopic === t.id && <span className="w-1.5 h-1.5 rounded-full bg-[#0F1B2D]" />}
                        </span>
                      </button>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-white/10 border border-white/15 text-sm sm:text-base text-[#F5F3EE]/90 mb-6">
                    <span className="text-sm text-[#F2994A] block mb-1 font-semibold">
                      Prefilled WhatsApp Message:
                    </span>
                    <p className="italic text-[#F5F3EE]">"{currentTopic.text}"</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={dynamicWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-shine flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#F2994A] hover:bg-[#e38938] text-[#0F1B2D] font-semibold text-base"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat on WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${siteConfig.brand.phoneRaw}`}
                    className="btn-shine inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#2F5D50] hover:bg-[#254b40] text-[#F5F3EE] font-semibold text-base border border-white/15"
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
