import React from 'react';
import { HelpCircle, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';

export default function Policy() {
  const { policy, whatsapp } = siteConfig;

  return (
    <section id="policy" className="py-10 sm:py-16 bg-[#F4F7F8] text-[#1C2333] w-full border-t border-[#E1E7EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-9">
          <h2 className="font-heading md-section-title text-[#011547] mb-3">
            {policy.title}
          </h2>
          <p className="text-base sm:text-lg text-[#1C2333] leading-relaxed">{policy.subtitle}</p>
        </div>

        <div className="max-w-3xl mx-auto">
          <ScrollReveal direction="bottom" delay={80}>
            <div className="p-6 sm:p-9 rounded-2xl bg-white border border-[#E1E7EA] shadow-minimal">
              <ul className="space-y-4 text-base text-[#1C2333] leading-relaxed">
                {policy.points.map((pt, idx) => {
                  let content = pt.text;
                  if (pt.highlight && pt.text.includes(pt.highlight)) {
                    const parts = pt.text.split(pt.highlight);
                    content = (
                      <>
                        {parts[0]}
                        <span className="text-[#011547] font-semibold underline decoration-[#1F6B55] decoration-2 underline-offset-4">
                          {pt.highlight}
                        </span>
                        {parts[1]}
                      </>
                    );
                  }

                  return (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2.5 w-2 h-2 rounded-full bg-[#1F6B55] shrink-0" />
                      <span className="flex-1">{content}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-5 border-t border-[#E1E7EA]">
                <p className="text-sm sm:text-base text-[#1C2333] italic">
                  {policy.disclaimer}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E1E7EA] flex flex-col sm:flex-row items-center justify-between gap-4 text-base">
                <div className="flex items-center gap-2 text-[#1C2333] font-medium">
                  <HelpCircle className="w-4 h-4 text-[#1F6B55] shrink-0" />
                  <span>Questions regarding policies or dates?</span>
                </div>

                <a
                  href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
                    "Hello Trip Root! I have a question regarding your cancellation and refund policy."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1F6B55] hover:bg-[#195946] text-white font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Ask via WhatsApp</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
