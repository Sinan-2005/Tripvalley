import React, { useEffect, useState } from 'react';
import Preloader from './components/Preloader';
import BackgroundSlideshow from './components/BackgroundSlideshow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Destinations from './components/Destinations';
import WhyChooseUs from './components/WhyChooseUs';
import Gallery from './components/Gallery';
import Policy from './components/Policy';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [searchFilter, setSearchFilter] = useState({ query: '', tripType: 'All' });

  useEffect(() => {
    const handleScroll = () => {
      const bar = document.getElementById('bar');
      if (!bar) return;
      const max = document.body.scrollHeight - window.innerHeight;
      const progress = max > 0 ? (window.scrollY / max) * 100 : 0;
      bar.style.width = `${progress}%`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-[#F5F3EE] flex flex-col font-sans selection:bg-[#F2994A] selection:text-[#0F1B2D] w-full">
      <div id="bar" aria-hidden="true" />
      <Preloader />
      <BackgroundSlideshow />
      <Navbar />

      <main className="flex-grow relative z-10 w-full max-w-full overflow-x-hidden bg-transparent">
        <Hero onSearch={setSearchFilter} />
        <About />
        <Destinations searchFilter={searchFilter} />
        <WhyChooseUs />
        <Gallery />
        <Policy />
        <Contact />
      </main>

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
