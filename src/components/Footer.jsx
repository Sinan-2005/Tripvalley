import React from 'react';
import { Phone, Mail, MapPin, MessageCircle, ArrowUp } from 'lucide-react';
import { InstagramIcon, FacebookIcon, LinkedinIcon } from './BrandIcons';
import { siteConfig } from '../data/siteConfig';

export default function Footer() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const elem = document.querySelector(id);
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#011547] text-[#F4F7F8] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          {/* Brand Column with Unaltered Logo */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              onClick={(e) => scrollToSection(e, '#home')}
              className="inline-block focus:outline-none mb-3"
              aria-label="Trip Root – Rooted in Nature"
            >
              <div className="w-44 sm:w-52 h-14 overflow-hidden flex items-center justify-center">
                <img
                  src={siteConfig.brand.logo}
                  alt="Trip Root – Rooted in Nature"
                  className="w-full h-full object-cover object-center scale-110 mix-blend-lighten"
                />
              </div>
            </a>

            <p className="text-sm sm:text-base text-[#F4F7F8]/90 leading-relaxed max-w-sm mb-4">
              Trip Root is a calm, nature-focused travel agency dedicated to crafting memorable domestic and international journeys.
            </p>

            <div className="flex items-center gap-2.5">
              <a
                href={siteConfig.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1F6B55] text-white flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1F6B55] text-white flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1F6B55] text-white flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={siteConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1F6B55] text-white flex items-center justify-center transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-heading text-lg text-white mb-3.5">Quick Links</h4>
            <ul className="space-y-2 text-sm sm:text-base text-[#F4F7F8]/90">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Destinations', href: '#destinations' },
                { label: 'Why Choose Us', href: '#why-us' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'Booking Policy', href: '#policy' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className="hover:text-[#F4A62A] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-5">
            <h4 className="font-heading text-lg text-white mb-3.5">Get in Touch</h4>
            <ul className="space-y-3 text-sm sm:text-base text-[#F4F7F8]/90">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#F4A62A] shrink-0 mt-1" />
                <a href={`tel:${siteConfig.brand.phoneRaw}`} className="hover:text-[#F4A62A] transition-colors">
                  {siteConfig.brand.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#F4A62A] shrink-0 mt-1" />
                <a href={`mailto:${siteConfig.brand.email}`} className="hover:text-[#F4A62A] transition-colors break-all">
                  {siteConfig.brand.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F4A62A] shrink-0 mt-1" />
                <span>{siteConfig.brand.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-[#C5CBDA]">
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. {siteConfig.brand.tagline}.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
