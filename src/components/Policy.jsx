import React from 'react';
import { HelpCircle, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import ScrollReveal from './ScrollReveal';
import SectionHeading from './SectionHeading';

export default function Policy() {
  const { policy, whatsapp } = siteConfig;

  return (
    <section id="policy" className="py-7 md:py-14 bg-transparent text-[#F5F3EE] w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={policy.title}
          subtitle={policy.subtitle}
          align="center"
          className="mb-7 md:mb-10"
        />

        <div className="max-w-3xl mx-auto">
          <ScrollReveal direction="bottom" delay={80}>
            <div className="glass-surface p-4 md:p-9">
              <ul className="space-y-4 text-base text-[#F5F3EE] leading-relaxed">
                {policy.points.map((pt, idx) => {
                  let content = pt.text;
                  if (pt.highlight && pt.text.includes(pt.highlight)) {
                    const parts = pt.text.split(pt.highlight);
                    content = (
                      <>
                        {parts[0]}
                        <span className="text-[#F2994A] font-semibold underline decoration-[#F2994A] decoration-2 underline-offset-4">
                          {pt.highlight}
                        </span>
                        {parts[1]}
                      </>
                    );
                  }

                  return (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="mt-2.5 w-2 h-2 rounded-full bg-[#F2994A] shrink-0" />
                      <span className="flex-1">{content}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 pt-5 border-t border-white/15">
                <p className="text-sm sm:text-base text-[#F5F3EE]/85 italic">
                  {policy.disclaimer}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-base">
                <div className="flex items-center gap-2 text-[#F5F3EE] font-medium">
                  <HelpCircle className="w-4 h-4 text-[#F2994A] shrink-0" />
                  <span>Questions regarding policies or dates?</span>
                </div>

                <a
                  href={`https://wa.me/${whatsapp.number}?text=${encodeURIComponent(
                    "Hello Trip Root! I have a question regarding your cancellation and refund policy."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2F5D50] hover:bg-[#254b40] text-[#F5F3EE] font-semibold text-sm border border-white/15"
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
